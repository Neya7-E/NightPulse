// Données réelles : météo et qualité de l'air (Open-Meteo, gratuit, sans clé)
// Elles alimentent les capteurs CivNode Environnement en mode normal ;
// les autres scénarios restent simulés pour montrer leurs effets.

import { settings, saveSettings } from './settings.js';

const REFRESH_MS = 10 * 60 * 1000;

export const liveWeather = {
    ok: false,
    temperature: null,
    humidity: null,
    airQuality: null,
    city: "",
    updatedAt: null,
    error: ""
};

let timer = null;

// Qualité de l'air du site : 100 = excellent, < 70 = pollution.
// Indice européen (EAQI) : 0-20 bon, 40-60 moyen, 60-80 mauvais.
function toAirQuality(eaqi) {
    if (typeof eaqi !== "number") return null;
    return Math.max(0, Math.min(100, Math.round(100 - eaqi / 2)));
}

async function fetchJson(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error("HTTP " + response.status);
    return response.json();
}

export async function refreshLiveWeather() {

    const city = settings.liveCity;

    if (!settings.liveData || !city) {
        liveWeather.ok = false;
        return;
    }

    const where =
        `latitude=${city.lat}&longitude=${city.lon}`;

    try {
        const [weather, air] = await Promise.all([
            fetchJson(
                "https://api.open-meteo.com/v1/forecast?" + where +
                "&current=temperature_2m,relative_humidity_2m"
            ),
            fetchJson(
                "https://air-quality-api.open-meteo.com/v1/air-quality?" + where +
                "&current=european_aqi"
            ).catch(() => null)
        ]);

        liveWeather.temperature = weather.current.temperature_2m;
        liveWeather.humidity = weather.current.relative_humidity_2m;
        liveWeather.airQuality = toAirQuality(air?.current?.european_aqi);
        liveWeather.city = city.name;
        liveWeather.updatedAt = Date.now();
        liveWeather.ok = true;
        liveWeather.error = "";

    } catch (error) {
        liveWeather.ok = false;
        liveWeather.error = "Données réelles indisponibles";
    }

    document.dispatchEvent(new Event("civora-live-weather"));
}

export function startLiveWeather() {
    clearInterval(timer);
    refreshLiveWeather();
    timer = setInterval(refreshLiveWeather, REFRESH_MS);
}

// Recherche d'une ville (géocodage Open-Meteo)
export async function findCity(name) {
    const data = await fetchJson(
        "https://geocoding-api.open-meteo.com/v1/search?count=1&language=fr&name=" +
        encodeURIComponent(name)
    );
    const place = data.results?.[0];
    if (!place) return null;
    return {
        name: place.country ? `${place.name}, ${place.country}` : place.name,
        lat: Math.round(place.latitude * 1000) / 1000,
        lon: Math.round(place.longitude * 1000) / 1000
    };
}

export function minutesAgo(timestamp) {
    const minutes = Math.round((Date.now() - timestamp) / 60000);
    return minutes < 1 ? "à l'instant" : `il y a ${minutes} min`;
}

// Paramètres : état et choix de la ville

const statusText = document.getElementById("live-city-status");
const cityForm = document.getElementById("live-city-form");
const cityInput = document.getElementById("live-city-input");

function renderStatus() {
    if (!statusText) return;
    if (!settings.liveData) {
        statusText.textContent = "Désactivé : toutes les mesures sont simulées.";
    } else if (liveWeather.ok) {
        statusText.textContent =
            `${liveWeather.city} · ${Math.round(liveWeather.temperature)} °C · ` +
            `humidité ${liveWeather.humidity} % · mis à jour ${minutesAgo(liveWeather.updatedAt)}`;
    } else if (liveWeather.error) {
        statusText.textContent = liveWeather.error + " pour " + (settings.liveCity?.name || "?") + ".";
    } else {
        statusText.textContent = "Connexion à " + (settings.liveCity?.name || "?") + "…";
    }
}

document.addEventListener("civora-live-weather", renderStatus);

let lastLiveFlag = settings.liveData;
document.addEventListener("nightpulse-settings-change", () => {
    if (settings.liveData !== lastLiveFlag) {
        lastLiveFlag = settings.liveData;
        if (!settings.liveData) liveWeather.ok = false;
        refreshLiveWeather();
    }
    renderStatus();
});

cityForm?.addEventListener("submit", async event => {
    event.preventDefault();
    const name = cityInput.value.trim();
    if (!name) return;
    statusText.textContent = "Recherche de « " + name + " »…";
    try {
        const place = await findCity(name);
        if (!place) {
            statusText.textContent = "Ville introuvable : « " + name + " ».";
            return;
        }
        settings.liveCity = place;
        cityInput.value = "";
        saveSettings();
        liveWeather.ok = false;
        renderStatus();
        refreshLiveWeather();
    } catch {
        statusText.textContent = "Recherche impossible pour le moment.";
    }
});

renderStatus();

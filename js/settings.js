// Paramètres de NightPulse

const isPhone = window.matchMedia(
    "(max-width: 768px), (pointer: coarse)"
).matches;

const defaultSettings = {
    quality: isPhone ? "low" : "medium",
    fps: false,
    alertToasts: true,
    alertSound: false,
    liveData: true,
    liveCity: { name: "Paris, France", lat: 48.857, lon: 2.352 }
};

let savedSettings = {};

try {
    savedSettings = JSON.parse(
        localStorage.getItem("nightpulse-settings")
    ) || {};
} catch {
    savedSettings = {};
}

export const settings = {
    ...defaultSettings,
    ...savedSettings
};

const quality = document.getElementById("setting-quality");
const fps = document.getElementById("setting-fps");
const message = document.getElementById("settings-message");

const qualityButtons = document.querySelectorAll(
    ".quality-selector button"
);

quality.value = settings.quality;
fps.checked = settings.fps;

// Actualisation des boutons

function updateQualityButtons() {

    qualityButtons.forEach(button => {

        const active =
            button.dataset.quality === quality.value;

        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", active);

    });

}

// Enregistrement des préférences

export function saveSettings() {

    localStorage.setItem(
        "nightpulse-settings",
        JSON.stringify(settings)
    );

    updateQualityButtons();

    document.dispatchEvent(
        new Event("nightpulse-settings-change")
    );

    message.textContent = "✓ Préférences enregistrées.";

}

// Qualité graphique

quality.addEventListener("change", () => {

    settings.quality = quality.value;
    saveSettings();

});

qualityButtons.forEach(button => {

    button.addEventListener("click", () => {

        quality.value = button.dataset.quality;

        quality.dispatchEvent(new Event("change"));

    });

});

// Affichage du compteur FPS

fps.addEventListener("change", () => {

    settings.fps = fps.checked;
    saveSettings();

});

// Alertes et données réelles

const toggles = {
    alertToasts: document.getElementById("setting-alert-toasts"),
    alertSound: document.getElementById("setting-alert-sound"),
    liveData: document.getElementById("setting-live-data")
};

Object.entries(toggles).forEach(([key, input]) => {
    if (!input) return;
    input.checked = !!settings[key];
    input.addEventListener("change", () => {
        settings[key] = input.checked;
        saveSettings();
    });
});

// Réinitialisation de la simulation

document.getElementById("reset-simulation")
    .addEventListener("click", () => {

        document.getElementById("scenario-normal").click();

        message.textContent = "✓ Scénario réinitialisé.";

    });

// Réinitialisation des paramètres

document.getElementById("reset-settings")
    .addEventListener("click", () => {

        Object.assign(settings, defaultSettings);

        quality.value = settings.quality;
        fps.checked = settings.fps;
        Object.entries(toggles).forEach(([key, input]) => {
            if (input) input.checked = !!settings[key];
        });

        saveSettings();

    });

updateQualityButtons();
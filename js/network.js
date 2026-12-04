import { devices } from './devices.js';
import { cityState } from './pulsecore.js';
const labels = {

    temperature: ["Température", "°C"],
    humidity: ["Humidité", "%"],
    airQuality: ["Qualité de l'air", "/100"],

    vehicleCount: ["Véhicules", ""],
    trafficDensity: ["Trafic", "%"],
    averageSpeed: ["Vitesse", "km/h"],

    consumption: ["Consommation", "kW"],
    efficiency: ["Efficacité", "%"],
    streetlights: ["Lampadaires", ""],

    smoke: ["Fumée", ""],
    riskLevel: ["Risque", "/100"],

    waterLeak: ["Fuite d'eau", ""],
    vibration: ["Vibration", ""],
    waterPressure: ["Pression", "bar"],

    waterTemp: ["Température de l'eau", "°C"],
    swell: ["Houle", "m"],
    surfers: ["Surfeurs à l'eau", ""],
    ecoli: ["E. coli", "UFC/100 mL"],
    enterococci: ["Entérocoques", "UFC/100 mL"],
    hydrocarbons: ["Hydrocarbures", ""]

};

export function updateNetwork() {

    const online = devices.filter(
        device => device.status === "online"
    );

    const averageBattery = devices.length
        ? Math.round(
            devices.reduce(
                (sum, device) => sum + device.battery, 0
            ) / devices.length
        )
        : 0;

    document.getElementById("network-total")
        .textContent = devices.length;

    document.getElementById("network-online")
        .textContent = online.length;

    document.getElementById("network-offline")
        .textContent = devices.length - online.length;

    document.getElementById("network-battery")
        .textContent = averageBattery + "%";

    const search = document
        .getElementById("network-search")
        .value.trim().toLowerCase();

    const alertIds = new Set(
        cityState.alerts.map(alert => alert.deviceId)
    );

    const matchesChip = (device, chip) =>
        chip === "all" ||
        (chip === "alert" && alertIds.has(device.id)) ||
        (chip === "offline" && device.status !== "online") ||
        device.type === chip;

    const matchesSearch = device =>
        !search ||
        (device.name + " " + device.id + " " + device.location)
            .toLowerCase().includes(search);

    // Compteurs sur chaque filtre (selon la recherche en cours)
    document.querySelectorAll("#network-type-chips button")
        .forEach(button => {
            const count = devices.filter(device =>
                matchesSearch(device) &&
                matchesChip(device, button.dataset.type)
            ).length;
            button.querySelector("b").textContent = count;
            button.classList.toggle("empty", count === 0);
        });

    const filtered = devices.filter(device =>
        matchesSearch(device) && matchesChip(device, activeChip)
    );

    document.getElementById("network-result").textContent =
        filtered.length === devices.length
            ? `${devices.length} capteurs`
            : `${filtered.length} capteur${filtered.length > 1 ? "s" : ""} sur ${devices.length}`;

    const grid = document.getElementById("network-grid");

    if (!filtered.length) {

        grid.innerHTML =
            '<p class="network-empty">Aucun capteur ne correspond à cette recherche.</p>';

        return;
    }

    grid.innerHTML = filtered.map(device => {

        const color = "#" +
            device.color.toString(16).padStart(6, "0");

        const batteryColor =
            device.battery < 20 ? "#f87171" :
            device.battery < 50 ? "#fbbf24" :
            "#34d399";

        const connected = device.status === "online";
        const alerts = cityState.alerts.filter(
    alert => alert.deviceId === device.id
);

const alertClass = alerts.some(
    alert => alert.severity === "critical"
)
    ? "critical-alert"
    : alerts.length
        ? "warning-alert"
        : "";
        const measurements = Object.entries(device.data)
            .map(([key, value]) => {

                const [label, unit] =
                    labels[key] || [key, ""];

                const displayValue =
                    typeof value === "boolean"
                        ? (value ? "Oui" : "Non")
                        : `${value} ${unit}`;

                return `
                    <div class="network-measurement">
                        <p>${label}</p>
                        <strong>${displayValue}</strong>
                    </div>
                `;

            }).join("");

        return `

                <article class="network-device ${alertClass}"
                     style="--device-color:${color}">

                <div class="network-device-header">

                    <span class="network-id">
                        ${device.id}
                    </span>

                    <span class="network-device-status"
                          style="color:${connected
                              ? "#34d399" : "#f87171"}">

                        ● ${connected
                            ? "En ligne" : "Hors ligne"}

                    </span>

                </div>

                <h3>${device.name}</h3>

                <p class="network-location">
                    ${device.location}
                </p>

                <div class="network-device-info">
                    <span>${device.connection}</span>
                    <span>${device.battery}%</span>
                </div>

                <div class="battery-track">
                    <div class="battery-fill"
                         style="width:${device.battery}%;
                                background:${batteryColor}">
                    </div>
                </div>

                ${alerts.length ? `
    <div class="network-alert-message">
        ⚠ ${alerts.map(
            alert => alert.message
        ).join(" • ")}
    </div>
` : ""}
                <div class="network-measurements">
                    ${measurements}
                </div>
                <button class="threshold-btn"
                    data-device="${device.id}">
                    Simuler un dépassement
                </button>
            </article>

        `;

    }).join("");

}

let activeChip = "all";

document.getElementById("network-search")
    .addEventListener("input", updateNetwork);

document.querySelectorAll("#network-type-chips button")
    .forEach(button => button.addEventListener("click", () => {
        activeChip = button.dataset.type;
        document.querySelectorAll("#network-type-chips button")
            .forEach(b => b.setAttribute("aria-pressed", String(b === button)));
        updateNetwork();
    }));

// Raccourci clavier « / » pour chercher un capteur
document.addEventListener("keydown", event => {
    const search = document.getElementById("network-search");
    if (event.key === "/" && search.offsetParent &&
        !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
        event.preventDefault();
        search.focus();
    }
});

document.getElementById("network-grid")
    .addEventListener("click", event => {

        const button = event.target.closest(".threshold-btn");

        if (!button) return;

        document.dispatchEvent(
            new CustomEvent("simulate-threshold", {
                detail: {
                    deviceId: button.dataset.device
                }
            })
        );

    });
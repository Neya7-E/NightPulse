import { devices } from './devices.js';
import { cityState } from './pulsecore.js';
const labels = {

    temperature: ["Température", "°C"],
    humidity: ["Humidité", "%"],
    airQuality: ["Qualité de l'air", "/100"],

    vehicleCount: ["Véhicules", ""],
    trafficDensity: ["Trafic", "%"],
    averageSpeed: ["Vitesse", "km/h"],

    consumption: ["Consommation", ""],
    efficiency: ["Efficacité", "%"],
    streetlights: ["Lampadaires", ""],

    smoke: ["Fumée", ""],
    riskLevel: ["Risque", "/100"],

    waterLeak: ["Fuite d'eau", ""],
    vibration: ["Vibration", ""],
    waterPressure: ["Pression", "bar"]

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
        .value.toLowerCase();

    const filter = document
        .getElementById("network-filter").value;

    const status = document
        .getElementById("network-status").value;

    const filtered = devices.filter(device => {

        const matchesSearch = (
            device.name + " " +
            device.id + " " +
            device.location
        ).toLowerCase().includes(search);

        const matchesType =
            filter === "all" ||
            device.type === filter;

        const matchesStatus =
            status === "all" ||
            device.status === status;

        return matchesSearch &&
               matchesType &&
               matchesStatus;

    });

    const grid = document.getElementById("network-grid");

    if (!filtered.length) {

        grid.innerHTML =
            "<p>Aucun capteur trouvé.</p>";

        return;
    }

    grid.innerHTML = filtered.map(device => {

        const color = "#" +
            device.color.toString(16).padStart(6, "0");

        const batteryColor =
<<<<<<< HEAD
            device.battery < 20 ? "#f87171" :
            device.battery < 50 ? "#fbbf24" :
            "#34d399";
=======
            device.battery < 20 ? "#F87171" :
            device.battery < 50 ? "#FBBF24" :
            "#34D399";
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6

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
<<<<<<< HEAD
                              ? "#34d399" : "#f87171"}">
=======
                              ? "#34D399" : "#F87171"}">
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6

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
                

            </article>

        `;

    }).join("");

}

document.getElementById("network-search")
    .addEventListener("input", updateNetwork);

document.getElementById("network-filter")
    .addEventListener("change", updateNetwork);

document.getElementById("network-status")
    .addEventListener("change", updateNetwork);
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
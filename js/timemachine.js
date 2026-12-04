import { chartColors, t, tone } from './chartTheme.js';
import { cityHistory, restoredSession, clearSavedHistory } from './history.js';

// Bandeau « session restaurée »
const restoredBox = document.getElementById("history-restored");

if (restoredBox && restoredSession.count) {
    const since = new Date(restoredSession.since);
    const today = new Date().toDateString() === since.toDateString();
    const when = (today ? "aujourd'hui " : "hier ") +
        since.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
    document.getElementById("history-restored-text").textContent =
        `Session restaurée : ${restoredSession.count} instantanés depuis ${when}.`;
    restoredBox.hidden = false;
}

document.getElementById("history-clear")?.addEventListener("click", () => {
    clearSavedHistory();
    cityHistory.splice(0, cityHistory.length - 1);
    restoredBox.hidden = true;
    liveMode = true;
    selectedSnapshot = null;
    updateTimeMachine();
});

let liveMode = true;
let selectedSnapshot = null;
let historyChart = null;

const slider = document.getElementById("history-slider");

const scenarioNames = {
    normal: "Mode normal",
    traffic: "Embouteillage",
    pollution: "Pollution atmosphérique",
    blackout: "Panne électrique",
    rain: "Pluie intense",
    leak: "Fuite d'eau",
    eco: "Mode écologique"
};

// Formatage de l'heure

function formatTime(timestamp) {
    return new Date(timestamp)
        .toLocaleTimeString("fr-FR");
}

// Affichage d'un instantané

function displaySnapshot(snapshot) {

    if (!snapshot) return;

    document.getElementById("history-time")
        .textContent = formatTime(snapshot.timestamp);

    document.getElementById("history-scenario")
        .textContent = scenarioNames[snapshot.scenario];

    document.getElementById("history-health")
        .textContent = snapshot.health + "%";

    document.getElementById("history-energy")
        .textContent = snapshot.energy;

    document.getElementById("history-air")
        .textContent = snapshot.airQuality + "/100";

    document.getElementById("history-traffic")
        .textContent = snapshot.traffic + "%";

    document.getElementById("history-sensors")
        .textContent = snapshot.activeSensors;

    document.getElementById("history-alert-count")
        .textContent = snapshot.alerts.length;

    const mode = document.getElementById("history-mode");

    mode.textContent = liveMode
        ? "● Temps réel"
        : "◉ Mode historique";

    mode.style.color = liveMode
        ? "#34d399"
        : "#9cfacd";
}

// Sélection d'un instant

function selectSnapshot(index) {

    index = Math.max(
        0,
        Math.min(index, cityHistory.length - 1)
    );

    selectedSnapshot = cityHistory[index];

    liveMode = false;

    updateTimeMachine();
}

// Navigation temporelle

slider.addEventListener("input", () => {

    selectSnapshot(Number(slider.value));

});

document.getElementById("history-prev")
    .addEventListener("click", () => {

        selectSnapshot(Number(slider.value) - 1);

    });

document.getElementById("history-next")
    .addEventListener("click", () => {

        selectSnapshot(Number(slider.value) + 1);

    });

document.getElementById("history-live")
    .addEventListener("click", () => {

        liveMode = true;
        selectedSnapshot = null;

        updateTimeMachine();

    });

// Actualisation de la machine temporelle

export function updateTimeMachine() {

    if (!cityHistory.length) return;

    slider.max = cityHistory.length - 1;

    if (liveMode) {

        selectedSnapshot = cityHistory.at(-1);

    } else if (!cityHistory.includes(selectedSnapshot)) {

        selectedSnapshot = cityHistory[0];

    }

    slider.value = cityHistory.indexOf(selectedSnapshot);

    document.getElementById("history-start")
        .textContent = formatTime(cityHistory[0].timestamp);

    document.getElementById("history-end")
        .textContent = formatTime(cityHistory.at(-1).timestamp);

    document.getElementById("history-count")
        .textContent =
            cityHistory.length + " instantané(s) enregistré(s)";

    document.getElementById("history-prev").disabled =
        Number(slider.value) === 0;

    document.getElementById("history-next").disabled =
        Number(slider.value) === cityHistory.length - 1;

    displaySnapshot(selectedSnapshot);

    updateHistoryChart();
}
function updateHistoryChart() {

    const canvas = document.getElementById("history-chart");

    if (!canvas || !window.Chart) return;

    if (!historyChart) {

        historyChart = new window.Chart(canvas, {

            type: "line",

            data: {
                labels: [],
                datasets: [
                    {
                        label: t("Santé urbaine"),
                        data: [],
                        baseColor: "#9cfacd",
                        borderColor: tone("#9cfacd"),
                        tension: 0.4,
                        pointRadius: 2
                    },
                    {
                        label: t("Qualité de l'air"),
                        data: [],
                        baseColor: "#34d399",
                        borderColor: tone("#34d399"),
                        tension: 0.4,
                        pointRadius: 2
                    },
                    {
                        label: t("Trafic"),
                        data: [],
                        baseColor: "#29ff98",
                        borderColor: tone("#29ff98"),
                        tension: 0.4,
                        pointRadius: 2
                    }
                ]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false,

                plugins: {
                    legend: {
                        labels: {
                            color: chartColors().text
                        }
                    }
                },

                scales: {
                    y: {
                        min: 0,
                        max: 100,
                        ticks: {
                            color: chartColors().muted
                        },
                        grid: {
                            color: chartColors().grid
                        }
                    },
                    x: {
                        ticks: {
                            color: chartColors().muted,
                            maxTicksLimit: 8
                        },
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    historyChart.data.labels = cityHistory.map(
        snapshot => formatTime(snapshot.timestamp)
    );

    historyChart.data.datasets[0].data = cityHistory.map(
        snapshot => snapshot.health
    );

    historyChart.data.datasets[1].data = cityHistory.map(
        snapshot => snapshot.airQuality
    );

    historyChart.data.datasets[2].data = cityHistory.map(
        snapshot => snapshot.traffic
    );

    historyChart.update("none");
}
export function getHistoricalSnapshot() {

    return liveMode ? null : selectedSnapshot;

}
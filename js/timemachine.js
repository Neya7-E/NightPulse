import { cityHistory } from './history.js';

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
<<<<<<< HEAD
        ? "#34d399"
        : "#9cfacd";
=======
        ? "#34D399"
        : "#A78BFA";
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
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
                        label: "Santé urbaine",
                        data: [],
<<<<<<< HEAD
                        borderColor: "#9cfacd",
=======
                        borderColor: "#A78BFA",
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
                        tension: 0.4,
                        pointRadius: 2
                    },
                    {
                        label: "Qualité de l'air",
                        data: [],
<<<<<<< HEAD
                        borderColor: "#34d399",
=======
                        borderColor: "#34D399",
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
                        tension: 0.4,
                        pointRadius: 2
                    },
                    {
                        label: "Trafic",
                        data: [],
<<<<<<< HEAD
                        borderColor: "#29ff98",
=======
                        borderColor: "#00D9FF",
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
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
<<<<<<< HEAD
                            color: "#dce6f2"
=======
                            color: "#DCE6F2"
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
                        }
                    }
                },

                scales: {
                    y: {
                        min: 0,
                        max: 100,
                        ticks: {
<<<<<<< HEAD
                            color: "#a2ada8"
                        },
                        grid: {
                            color: "#2d4239"
=======
                            color: "#8294AD"
                        },
                        grid: {
                            color: "#20384D"
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
                        }
                    },
                    x: {
                        ticks: {
<<<<<<< HEAD
                            color: "#a2ada8",
=======
                            color: "#8294AD",
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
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
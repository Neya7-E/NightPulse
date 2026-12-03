import { cityState } from './pulsecore.js';

let urbanChart = null;

export function updateAnalytics() {

    const metrics = [
        {
            label: "Qualité de l'air",
            value: cityState.airQuality,
            unit: "/100",
<<<<<<< HEAD
            color: "#34d399"
=======
            color: "#34D399"
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
        },
        {
            label: "Densité du trafic",
            value: cityState.traffic,
            unit: "%",
<<<<<<< HEAD
            color: "#29ff98"
=======
            color: "#00D9FF"
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
        },
        {
            label: "Efficacité énergétique",
            value: cityState.efficiency,
            unit: "%",
<<<<<<< HEAD
            color: "#fbbf24"
=======
            color: "#FBBF24"
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
        },
        {
            label: "Humidité",
            value: cityState.humidity,
            unit: "%",
<<<<<<< HEAD
            color: "#9cfacd"
=======
            color: "#A78BFA"
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
        }
    ];

    const grid = document.getElementById(
        "analytics-grid"
    );

    if (!grid) return;

    grid.innerHTML = metrics.map(metric => `
        <article class="analytics-card">

            <p>${metric.label}</p>

            <h3 style="color:${metric.color}">
                ${metric.value}${metric.unit}
            </h3>

            <div class="analytics-track">
                <div class="analytics-fill"
                    style="
                        width:${metric.value}%;
                        background:${metric.color};
                    ">
                </div>
            </div>

        </article>
    `).join("");

    updateChart();
}

function updateChart() {

    const canvas = document.getElementById(
        "urban-chart"
    );

    if (!canvas || !window.Chart) return;

    if (!urbanChart) {

        urbanChart = new window.Chart(canvas, {

            type: "line",

            data: {
                labels: [],
                datasets: [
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
                    },
                    {
                        label: "Efficacité",
                        data: [],
<<<<<<< HEAD
                        borderColor: "#fbbf24",
=======
                        borderColor: "#FBBF24",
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
                            maxTicksLimit: 6
                        },
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    const time = new Date().toLocaleTimeString(
        "fr-FR"
    );

    urbanChart.data.labels.push(time);

    urbanChart.data.datasets[0].data.push(
        cityState.airQuality
    );

    urbanChart.data.datasets[1].data.push(
        cityState.traffic
    );

    urbanChart.data.datasets[2].data.push(
        cityState.efficiency
    );

    // Conservation des 20 dernières mesures

    if (urbanChart.data.labels.length > 20) {

        urbanChart.data.labels.shift();

        urbanChart.data.datasets.forEach(dataset => {
            dataset.data.shift();
        });
    }

    urbanChart.update("none");
}
import { chartColors, t, tone } from './chartTheme.js';
import { cityState } from './pulsecore.js';

let urbanChart = null;

export function updateAnalytics() {

    const metrics = [
        {
            label: t("Qualité de l'air"),
            value: cityState.airQuality,
            unit: "/100",
            color: "#34d399"
        },
        {
            label: t("Densité du trafic"),
            value: cityState.traffic,
            unit: "%",
            color: "#29ff98"
        },
        {
            label: t("Efficacité énergétique"),
            value: cityState.efficiency,
            unit: "%",
            color: "#fbbf24"
        },
        {
            label: t("Humidité"),
            value: cityState.humidity,
            unit: "%",
            color: "#9cfacd"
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
                    },
                    {
                        label: t("Efficacité"),
                        data: [],
                        baseColor: "#fbbf24",
                        borderColor: tone("#fbbf24"),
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
// Couleurs des graphiques selon le thème (sombre / clair)

export function chartColors() {
    return document.documentElement.dataset.theme === "light"
        ? { text: "#26352e", muted: "#5b6e66", grid: "#e2ece7" }
        : { text: "#dce6f2", muted: "#a2ada8", grid: "#2d4239" };
}

// Teintes plus soutenues des courbes sur fond clair
const LIGHT_TONES = {
    "#34d399": "#0f8a5f",
    "#29ff98": "#14b37d",
    "#9cfacd": "#0b6e4b",
    "#fbbf24": "#d97706"
};

export function tone(color) {
    return document.documentElement.dataset.theme === "light"
        ? (LIGHT_TONES[color] || color)
        : color;
}

// Libellés traduits (les graphiques sont dessinés, pas en HTML)
export const t = text => (window.civoraT ? window.civoraT(text) : text);

document.addEventListener("civora-theme-change", () => {
    if (!window.Chart) return;
    const colors = chartColors();
    Object.values(window.Chart.instances).forEach(chart => {
        const options = chart.options;
        if (options.plugins?.legend?.labels) {
            options.plugins.legend.labels.color = colors.text;
        }
        chart.data.datasets.forEach(dataset => {
            dataset.baseColor ??= dataset.borderColor;
            dataset.borderColor = tone(dataset.baseColor);
            dataset.pointBackgroundColor = dataset.borderColor;
        });
        Object.values(options.scales || {}).forEach(scale => {
            if (scale.ticks) scale.ticks.color = colors.muted;
            if (scale.grid) scale.grid.color = colors.grid;
        });
        chart.update("none");
    });
});

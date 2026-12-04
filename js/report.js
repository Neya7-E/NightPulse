// Rapport PDF : une page A4 imprimable (« Enregistrer au format PDF »)

import { cityState } from './pulsecore.js';
import { devices } from './devices.js';
import { scenarioState } from './scenarios.js';
import { cityHistory } from './history.js';
import { liveWeather } from './livedata.js';

const scenarioNames = {
    normal: "Mode normal",
    traffic: "Embouteillage",
    pollution: "Pollution atmosphérique",
    blackout: "Panne électrique",
    rain: "Pluie intense",
    leak: "Fuite d'eau",
    eco: "Mode écologique"
};

const typeNames = {
    environment: "Environnement",
    mobility: "Mobilité",
    energy: "Énergie",
    security: "Sécurité",
    safety: "Sécurité",
    infrastructure: "Infrastructure",
    coastal: "Littoral"
};

const locale = () => (document.documentElement.lang === "en" ? "en-GB" : "fr-FR");

function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

function healthChart() {
    const points = cityHistory.slice(-60);
    const box = el("div", "rp-chart");
    if (points.length < 2) {
        box.append(el("p", "rp-muted", "Pas encore assez d'historique."));
        return box;
    }
    const W = 640, H = 150, pad = 24;
    const x = i => pad + i * (W - pad * 2) / (points.length - 1);
    const y = v => H - pad - (v / 100) * (H - pad * 2);
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    [0, 50, 100].forEach(v => {
        const line = document.createElementNS(ns, "line");
        line.setAttribute("x1", pad); line.setAttribute("x2", W - pad);
        line.setAttribute("y1", y(v)); line.setAttribute("y2", y(v));
        line.setAttribute("stroke", "#d9e3de");
        svg.append(line);
        const label = document.createElementNS(ns, "text");
        label.setAttribute("x", 0); label.setAttribute("y", y(v) + 4);
        label.setAttribute("font-size", "10"); label.setAttribute("fill", "#667");
        label.textContent = v;
        svg.append(label);
    });
    const series = [["health", "#14895f"], ["airQuality", "#7fb3d5"]];
    series.forEach(([key, color]) => {
        const path = document.createElementNS(ns, "polyline");
        path.setAttribute("points",
            points.map((p, i) => `${x(i).toFixed(1)},${y(Math.max(0, Math.min(100, p[key] ?? 0))).toFixed(1)}`).join(" "));
        path.setAttribute("fill", "none");
        path.setAttribute("stroke", color);
        path.setAttribute("stroke-width", key === "health" ? 2.5 : 1.5);
        svg.append(path);
    });
    box.append(svg);
    const legend = el("p", "rp-muted", "");
    legend.innerHTML = '<b style="color:#14895f">━</b> Santé urbaine &nbsp; <b style="color:#7fb3d5">━</b> Qualité de l\'air · ' +
        points.length + " derniers instantanés";
    box.append(legend);
    return box;
}

function buildReport() {
    const now = new Date();
    const root = el("div", "rp");

    const head = el("header", "rp-head");
    const logo = el("img");
    logo.src = "civora-logo-light.svg";
    logo.alt = "Civora";
    const meta = el("div", "rp-meta");
    meta.append(
        el("strong", "", "Rapport d'état de la ville"),
        el("span", "", now.toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long", year: "numeric" }) +
            " · " + now.toLocaleTimeString(locale(), { hour: "2-digit", minute: "2-digit" }))
    );
    head.append(logo, meta);
    root.append(head);

    const status = cityState.status === "normal" ? "Normal" :
        cityState.status === "warning" ? "Vigilance" : "Critique";
    root.append(el("p", "rp-lead",
        `Scénario : ${scenarioNames[scenarioState.active] || scenarioState.active} · État général : ${status}` +
        (liveWeather.ok ? ` · Données météo réelles : ${liveWeather.city}` : "")));

    const kpis = el("div", "rp-kpis");
    [
        ["Santé urbaine", cityState.health + " %"],
        ["Capteurs actifs", cityState.activeSensors + " / " + devices.length],
        ["Énergie", Math.round(cityState.energy / 250 * 100) + " %"],
        ["Qualité de l'air", cityState.airQuality + " / 100"],
        ["Température", cityState.temperature + " °C"],
        ["Alertes", String(cityState.alerts.length)]
    ].forEach(([label, value]) => {
        const k = el("div", "rp-kpi");
        k.append(el("span", "", label), el("b", "", value));
        kpis.append(k);
    });
    root.append(kpis);

    root.append(el("h3", "", "Évolution récente"), healthChart());

    root.append(el("h3", "", "Alertes en cours"));
    if (cityState.alerts.length === 0) {
        root.append(el("p", "rp-muted", "Aucune alerte : tous les capteurs sont dans les normes."));
    } else {
        const table = el("table", "rp-table");
        const tr = el("tr");
        ["Gravité", "Capteur", "Lieu", "Message"].forEach(h => tr.append(el("th", "", h)));
        table.append(tr);
        [...cityState.alerts]
            .sort((a, b) => (a.severity === "critical" ? -1 : 1) - (b.severity === "critical" ? -1 : 1))
            .forEach(alert => {
                const row = el("tr", alert.severity === "critical" ? "crit" : "");
                row.append(
                    el("td", "", alert.severity === "critical" ? "Critique" : "Attention"),
                    el("td", "", alert.deviceId),
                    el("td", "", alert.location),
                    el("td", "", alert.message)
                );
                table.append(row);
            });
        root.append(table);
    }

    root.append(el("h3", "", "Réseau CivNode"));
    const counts = {};
    devices.forEach(d => {
        counts[d.type] ??= { total: 0, online: 0 };
        counts[d.type].total++;
        if (d.status === "online") counts[d.type].online++;
    });
    const table = el("table", "rp-table");
    const tr = el("tr");
    ["Famille", "En ligne", "Total"].forEach(h => tr.append(el("th", "", h)));
    table.append(tr);
    Object.entries(counts).forEach(([type, c]) => {
        const row = el("tr");
        row.append(el("td", "", typeNames[type] || type), el("td", "", String(c.online)), el("td", "", String(c.total)));
        table.append(row);
    });
    root.append(table);

    root.append(el("p", "rp-foot",
        "Civora — La ville qui pense · mydil.duckdns.org · " +
        (liveWeather.ok ? "Météo réelle (Open-Meteo), autres mesures simulées." : "Données simulées.")));
    return root;
}

export function exportReport() {
    let holder = document.getElementById("print-report");
    if (!holder) {
        holder = el("div");
        holder.id = "print-report";
        document.body.append(holder);
    }
    holder.replaceChildren(buildReport());

    const title = document.title;
    const day = new Date();
    document.title = (document.documentElement.lang === "en" ? "Civora report " : "Rapport Civora ") + `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, "0")}-${String(day.getDate()).padStart(2, "0")}`;

    const img = holder.querySelector("img");
    const print = () => {
        window.print();
        setTimeout(() => { document.title = title; }, 500);
    };
    if (img && !img.complete) {
        img.onload = print;
        img.onerror = print;
    } else {
        print();
    }
}

document.querySelectorAll("[data-export-report]").forEach(button =>
    button.addEventListener("click", exportReport)
);

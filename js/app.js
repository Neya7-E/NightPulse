// Navigation NightPulse
console.log("NightPulse Navigation OK");
const navigationButtons = document.querySelectorAll(
    ".navigation button[data-page]"
);

const pageSections = {

    dashboard: [
        ".topbar",
        ".metrics-grid",
        "#simulator-panel",
        "#city-view"
    ],

    city: [
        "#city-view"
    ],

    network: [
        "#network-panel"
    ],

    simulator: [
        "#simulator-panel",
        "#city-view"
    ],

    analytics: [
        "#analytics-panel"
    ],

    guardian: [
        "#guardian-panel"
    ],

    history: [
        "#history-panel",
        "#city-view"
    ],

    settings: [
        "#settings-panel"
    ]

};
const pageEyebrows = {
    dashboard: "CENTRE DE CONTRÔLE",
    city: "JUMEAU NUMÉRIQUE",
    network: "RÉSEAU",
    simulator: "SIMULATEUR",
    analytics: "ANALYSE",
    guardian: "SÉCURITÉ",
    history: "MACHINE TEMPORELLE",
    settings: "PARAMÈTRES"
};

const pageInfo = {

    dashboard: {
        title: "Bienvenue dans le futur.",
        description: "Une ville intelligente, un avenir connecté."
    },

    city: {
        title: "Jumeau numérique",
        description: "Explorez votre ville en trois dimensions."
    },

    network: {
        title: "Réseau CivNode",
        description: "Supervisez vos objets connectés."
    },

    simulator: {
        title: "Simulateur urbain",
        description: "Anticipez les réactions de votre ville."
    },

    analytics: {
        title: "Analyse intelligente",
        description: "Transformez les données en décisions."
    },

    guardian: {
        title: "Centre de sécurité",
        description: "Détectez les incidents et protégez votre ville."
    },

    history: {
        title: "Machine temporelle",
        description: "Explorez le passé pour comprendre le présent."
    },

    settings: {
        title: "Paramètres",
        description: "Personnalisez votre expérience Civora."
    }

};

const allSections = [
    ...new Set(
        Object.values(pageSections).flat()
    )
];

// Adresse propre de chaque page (ex. mydil.duckdns.org/reseau)
const pagePaths = {
    dashboard: "/",
    city: "/jumeau-numerique",
    network: "/reseau",
    simulator: "/simulateur",
    analytics: "/analyse",
    guardian: "/securite",
    history: "/historique",
    settings: "/parametres"
};

function pageFromLocation() {
    const path = location.pathname.replace(/\/+$/, "") || "/";
    const fromPath = Object.keys(pagePaths).find(key => pagePaths[key] === path);
    const fromHash = location.hash.slice(1);
    return fromPath || (pageSections[fromHash] ? fromHash : "dashboard");
}

function openNightPulsePage(page, { push = true } = {}) {

    if (!pageSections[page]) return;

    // Adresse et titre de l'onglet
    if (push && location.protocol.startsWith("http") && location.pathname !== pagePaths[page]) {
        history.pushState({ page }, "", pagePaths[page] + location.search);
    }
    const tr = window.civoraT || (text => text);
    document.title = page === "dashboard"
        ? tr("Civora | La ville qui pense")
        : `${tr(pageInfo[page].title)} | Civora`;

    // Masquer les sections

    allSections.forEach(selector => {

        document.querySelector(selector)
            ?.classList.add("page-hidden");

    });

    // Afficher la page sélectionnée

    pageSections[page].forEach(selector => {

        document.querySelector(selector)
            ?.classList.remove("page-hidden");

    });

    // Actualiser le bouton actif

    navigationButtons.forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.page === page
        );

    });
    // Actualisation de l'en-tête

document.querySelector(".topbar")
    .classList.remove("page-hidden");

document.querySelector(".header-text h2")
    .textContent = pageInfo[page].title;

document.querySelector(".header-text p:last-child")
    .textContent = pageInfo[page].description;

document.querySelector(".eyebrow")
    .textContent = "CIVORA / " +
        (pageEyebrows[page] || page.toUpperCase());

// Retour au temps réel hors historique

if (page !== "history") {

    document.getElementById("history-live")?.click();

}

    window.scrollTo(0, 0);
}

// Événements de navigation

navigationButtons.forEach(button => {

    button.addEventListener("click", () => {

        openNightPulsePage(button.dataset.page);

    });

});

// Page initiale (selon l'adresse) et boutons Précédent / Suivant du navigateur

window.openNightPulsePage = openNightPulsePage;
openNightPulsePage(pageFromLocation(), { push: false });
window.addEventListener("popstate", () =>
    openNightPulsePage(pageFromLocation(), { push: false })
);

// Menu latéral sur téléphone
const menuToggle = document.querySelector(".menu-toggle");
const navBackdrop = document.querySelector(".nav-backdrop");

function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    if (menuToggle) {
        menuToggle.setAttribute("aria-expanded", String(open));
        menuToggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    }
}

if (menuToggle) {
    menuToggle.addEventListener("click", () =>
        setMenu(!document.body.classList.contains("menu-open"))
    );
}
if (navBackdrop) {
    navBackdrop.addEventListener("click", () => setMenu(false));
}
navigationButtons.forEach((button) =>
    button.addEventListener("click", () => {
        if (document.body.classList.contains("menu-open")) {
            setMenu(false);
            window.scrollTo({ top: 0 });
        }
    })
);
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
});

// Application installable (PWA) : service worker « réseau d'abord »
if ("serviceWorker" in navigator && location.protocol === "https:") {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("/sw.js").catch(() => {});
    });
}

// Thème, comme sur un téléphone :
// « Automatique » suit l'heure (clair 7 h – 19 h, sombre la nuit).
// Le bouton de l'en-tête passe en boucle : Automatique → Clair → Sombre.
const THEME_KEY = "civora-theme";
const THEME_ORDER = ["auto", "light", "dark"];
const DAY_START = 7;
const DAY_END = 19;
const themeToggle = document.querySelector(".theme-toggle");
const themeAuto = document.getElementById("setting-theme-auto");
const themeCards = document.querySelectorAll("[data-theme-choice]");

function getThemePref() {
    try {
        const value = localStorage.getItem(THEME_KEY);
        return ["auto", "light", "dark"].includes(value) ? value : "auto";
    } catch { return "auto"; }
}

function isDaytime(date = new Date()) {
    const hour = date.getHours();
    return hour >= DAY_START && hour < DAY_END;
}

const resolveTheme = pref =>
    pref === "auto" ? (isDaytime() ? "light" : "dark") : pref;

const tr = text => (window.civoraT ? window.civoraT(text) : text);

function syncThemeUI() {
    const pref = getThemePref();
    const shown = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (themeToggle) {
        themeToggle.dataset.pref = pref;
        themeToggle.classList.toggle("is-auto", pref === "auto");
        const label = pref === "auto"
            ? "Thème : automatique (selon l'heure)"
            : (shown === "light" ? "Thème : clair" : "Thème : sombre");
        themeToggle.setAttribute("aria-label", tr(label));
        themeToggle.title = tr(label);
    }
    if (themeAuto) themeAuto.checked = pref === "auto";
    themeCards.forEach(card => {
        card.setAttribute("aria-checked", String(card.dataset.themeChoice === shown));
    });
    document.querySelector('meta[name="theme-color"]')
        ?.setAttribute("content", shown === "light" ? "#f3f7f5" : "#0c1310");
}

function applyTheme(animate = true) {
    const root = document.documentElement;
    const wantLight = resolveTheme(getThemePref()) === "light";
    if (wantLight !== (root.dataset.theme === "light")) {
        if (animate) root.classList.add("theme-anim");
        if (wantLight) root.dataset.theme = "light";
        else delete root.dataset.theme;
        document.dispatchEvent(new Event("civora-theme-change"));
        setTimeout(() => root.classList.remove("theme-anim"), 400);
    }
    syncThemeUI();
}

function setThemePref(pref) {
    try { localStorage.setItem(THEME_KEY, pref); } catch { /* rien */ }
    applyTheme(true);
}

// Bouton de l'en-tête : trois choix en boucle (Automatique → Clair → Sombre)
themeToggle?.addEventListener("click", () => {
    const next = THEME_ORDER[(THEME_ORDER.indexOf(getThemePref()) + 1) % THEME_ORDER.length];
    setThemePref(next);
});

// Paramètres : cartes Clair / Sombre
themeCards.forEach(card =>
    card.addEventListener("click", () => setThemePref(card.dataset.themeChoice))
);

// Paramètres : interrupteur Automatique
themeAuto?.addEventListener("change", () => {
    if (themeAuto.checked) {
        setThemePref("auto");
    } else {
        // On garde le thème affiché, comme sur un téléphone
        setThemePref(document.documentElement.dataset.theme === "light" ? "light" : "dark");
    }
});

// En mode automatique, le site passe au jour ou à la nuit tout seul
setInterval(() => applyTheme(true), 60 * 1000);
document.addEventListener("visibilitychange", () => {
    if (!document.hidden) applyTheme(true);
});

applyTheme(false);

// Langue FR / EN (le changement recharge la page ; la mémoire est conservée)
document.querySelectorAll(".lang-switch button").forEach(button => {
    const current = document.documentElement.lang === "en" ? "en" : "fr";
    button.setAttribute("aria-pressed", String(button.dataset.lang === current));
    button.addEventListener("click", () => {
        if (button.dataset.lang === current) return;
        try { localStorage.setItem("civora-lang", button.dataset.lang); } catch { /* rien */ }
        location.reload();
    });
});

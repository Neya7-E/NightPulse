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

function openNightPulsePage(page) {

    if (!pageSections[page]) return;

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

// Page initiale

openNightPulsePage("dashboard");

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

// Thème clair / sombre
const themeToggle = document.querySelector(".theme-toggle");

function syncThemeButton() {
    const light = document.documentElement.dataset.theme === "light";
    const label = light ? "Activer le thème sombre" : "Activer le thème clair";
    themeToggle.setAttribute("aria-label", window.civoraT ? window.civoraT(label) : label);
    themeToggle.setAttribute("aria-pressed", String(light));
    document.querySelector('meta[name="theme-color"]')
        ?.setAttribute("content", light ? "#f3f7f5" : "#0c1310");
}

if (themeToggle) {
    syncThemeButton();
    themeToggle.addEventListener("click", () => {
        const root = document.documentElement;
        root.classList.add("theme-anim");
        const light = root.dataset.theme !== "light";
        if (light) root.dataset.theme = "light";
        else delete root.dataset.theme;
        try { localStorage.setItem("civora-theme", light ? "light" : "dark"); } catch { /* rien */ }
        syncThemeButton();
        document.dispatchEvent(new Event("civora-theme-change"));
        setTimeout(() => root.classList.remove("theme-anim"), 400);
    });
}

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

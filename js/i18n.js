// Civora — traduction anglaise.
// Le site est écrit en français ; quand l'anglais est choisi, ce script traduit
// la page au chargement puis tout texte ajouté ou modifié ensuite (alertes,
// fiches capteurs, rapport…), grâce à un dictionnaire et quelques règles.
(() => {
    const EN = {
        // CivNode Océan (sujet Surfrider)
        "CivNode Océan": "CivNode Ocean",
        "Littoral": "Coastal",
        "Spot de la Digue": "Seawall Spot",
        "Plage Centrale": "Central Beach",
        "Pointe des Phares": "Lighthouse Point",
        "Anse Sud": "South Cove",
        "Température de l'eau": "Water temperature",
        "Houle": "Swell",
        "Surfeurs à l'eau": "Surfers in the water",
        "Entérocoques": "Enterococci",
        "Hydrocarbures": "Hydrocarbons",
        "Pollution bactériologique": "Bacterial pollution",
        "Pollution chimique": "Chemical pollution",
        "Houle dangereuse": "Dangerous swell",
        "Baignade et surf déconseillés : drapeau rouge, alerte aux surfeurs et données envoyées à Surfrider.": "Swimming and surfing not advised: red flag, surfers alerted and data sent to Surfrider.",
        "Interdire l'accès à l'eau, prévenir la mairie et transmettre le relevé à Surfrider.": "Close access to the water, notify the town hall and send the reading to Surfrider.",
        "Réserver le spot aux surfeurs confirmés et prévenir les sauveteurs.": "Keep the spot for experienced surfers and warn the lifeguards.",
        "PROTOTYPE VIRTUEL / BOUÉE OCÉAN": "VIRTUAL PROTOTYPE / OCEAN BUOY",
        "Une bouée. Un spot. Une eau surveillée toute l'année.": "One buoy. One spot. Water monitored all year round.",
        "CivNode Océan est une bouée connectée ancrée sur les spots de surf. Elle mesure en continu la pollution bactériologique (E. coli, entérocoques) et chimique (hydrocarbures) de l'eau, la houle, sa température et le nombre de surfeurs à l'eau.": "CivNode Ocean is a connected buoy anchored at surf spots. It continuously measures bacterial (E. coli, enterococci) and chemical (hydrocarbons) water pollution, swell, water temperature and the number of surfers in the water.",
        "Au-delà de E. coli 500 ou entérocoques 200 UFC/100 mL, Civora déclare la baignade déconseillée, alerte les surfeurs et remonte les données pour Surfrider : une surveillance des eaux toute l'année, pas seulement l'été.": "Above E. coli 500 or enterococci 200 CFU/100 mL, Civora flags swimming as not advised, alerts surfers and reports the data to Surfrider: water monitoring all year round, not just in summer.",
        "Qualité de l'eau": "Water quality",
        "Toute l'année": "All year round",
        "Mesures": "Measurements",
        "Spots surveillés": "Monitored spots",
        // Navigation et marque
        "La ville qui pense": "The city that thinks",
        "Civora | La ville qui pense": "Civora | The city that thinks",
        "Civora — La ville qui pense": "Civora — The city that thinks",
        "ESPACE DE COMMANDE": "COMMAND CENTER",
        "Centre de contrôle": "Control center",
        "Jumeau numérique": "Digital twin",
        "Réseau CivNode": "CivNode network",
        "Simulateur urbain": "Urban simulator",
        "Analyse intelligente": "Smart analytics",
        "Sécurité et alertes": "Security & alerts",
        "Machine temporelle": "Time machine",
        "Paramètres": "Settings",
        "Environnement simulé": "Simulated environment",
        "Ouvrir le menu": "Open menu",
        "Fermer le menu": "Close menu",
        "Langue": "Language",
        "Activer le thème clair": "Switch to light theme",
        "Activer le thème sombre": "Switch to dark theme",
        "Thème : automatique (selon l'heure)": "Theme: automatic (time of day)",
        "Thème : clair": "Theme: light",
        "Thème : sombre": "Theme: dark",
        "Thème": "Theme",
        "Automatique : clair le jour (7 h – 19 h), sombre la nuit.": "Automatic: light by day (7 am – 7 pm), dark at night.",
        "Automatique (selon l'heure)": "Automatic (time of day)",
        "Clair": "Light",
        "Sombre": "Dark",
        "Apparence": "Appearance",
        "Choisissez un thème clair ou sombre.": "Choose a light or dark theme.",
        "Automatique": "Automatic",
        "Clair le jour (7 h – 19 h), sombre la nuit.": "Light by day (7 am – 7 pm), dark at night.",
        "Thème automatique": "Automatic theme",

        // En-têtes de pages
        "CENTRE DE CONTRÔLE": "CONTROL CENTER",
        "CENTRE DE COMMANDE": "COMMAND CENTER",
        "JUMEAU NUMÉRIQUE": "DIGITAL TWIN",
        "RÉSEAU": "NETWORK",
        "SIMULATEUR": "SIMULATOR",
        "ANALYSE": "ANALYTICS",
        "SÉCURITÉ": "SECURITY",
        "MACHINE TEMPORELLE": "TIME MACHINE",
        "PARAMÈTRES": "SETTINGS",
        "Bienvenue dans le futur.": "Welcome to the future.",
        "Une ville intelligente, un avenir connecté.": "A smart city, a connected future.",
        "Explorez votre ville en trois dimensions.": "Explore your city in three dimensions.",
        "Supervisez vos objets connectés.": "Monitor your connected devices.",
        "Anticipez les réactions de votre ville.": "Anticipate how your city reacts.",
        "Transformez les données en décisions.": "Turn data into decisions.",
        "Centre de sécurité": "Security center",
        "Détectez les incidents et protégez votre ville.": "Detect incidents and protect your city.",
        "Explorez le passé pour comprendre le présent.": "Explore the past to understand the present.",
        "Personnalisez votre expérience Civora.": "Customize your Civora experience.",
        "Simulation active": "Simulation running",

        // Indicateurs
        "Santé urbaine": "City health",
        "Indice de performance": "Performance index",
        "Capteurs actifs": "Active sensors",
        "Réseau PulseNode": "CivNode network",
        "Énergie": "Energy",
        "Consommation urbaine": "City consumption",
        "Alertes": "Alerts",
        "Événements détectés": "Detected events",

        // Simulateur et ville
        "Explorez les réactions de votre ville.": "See how your city reacts.",
        "SIMULATION": "SIMULATION",
        "Mode normal": "Normal mode",
        "Embouteillage": "Traffic jam",
        "Pollution atmosphérique": "Air pollution",
        "Panne électrique": "Power outage",
        "Pluie intense": "Heavy rain",
        "Fuite d'eau": "Water leak",
        "Mode écologique": "Eco mode",
        "La ville vivante": "The living city",
        "Explorez la ville de demain.": "Explore the city of tomorrow.",
        "Flux de données simulées": "Simulated data stream",
        "Rotation · Zoom · Sélection des capteurs": "Rotate · Zoom · Select sensors",
        "La ville 3D n'a pas pu se charger. Vérifiez votre connexion puis rechargez la page.": "The 3D city could not load. Check your connection, then reload the page.",
        "Votre appareil ne prend pas en charge la 3D (WebGL). Les autres pages restent disponibles.": "Your device does not support 3D (WebGL). The other pages are still available.",

        // Panneau capteur
        "Données simulées": "Simulated data",
        "Donnée simulée": "Simulated value",
        "● En ligne": "● Online",
        "● Hors ligne": "● Offline",
        "En ligne": "Online",
        "Hors ligne": "Offline",
        "Fermer": "Close",
        "Température": "Temperature",
        "Humidité": "Humidity",
        "Qualité de l'air": "Air quality",
        "Véhicules": "Vehicles",
        "Densité du trafic": "Traffic density",
        "Vitesse moyenne": "Average speed",
        "Vitesse": "Speed",
        "Trafic": "Traffic",
        "Consommation": "Consumption",
        "Efficacité": "Efficiency",
        "Efficacité énergétique": "Energy efficiency",
        "Lampadaires": "Streetlights",
        "Fumée": "Smoke",
        "Niveau de risque": "Risk level",
        "Risque": "Risk",
        "Vibration": "Vibration",
        "Pression d'eau": "Water pressure",
        "Pression": "Pressure",
        "Détectée": "Detected",
        "Non détectée": "Not detected",
        "Oui": "Yes",
        "Non": "No",
        "Donnée réelle": "Live data",
        "● Donnée réelle": "● Live data",
        "à l'instant": "just now",

        // Capteurs et lieux
        "CivNode Environnement": "CivNode Environment",
        "CivNode Mobilité": "CivNode Mobility",
        "CivNode Énergie": "CivNode Energy",
        "CivNode Sécurité": "CivNode Safety",
        "CivNode Infrastructure": "CivNode Infrastructure",
        "Parc Nord": "North Park",
        "Parc Sud": "South Park",
        "Carrefour Central": "Central Junction",
        "Quartier Est": "East District",
        "Quartier Ouest": "West District",

        // Analyse
        "Comprendre la ville en temps réel.": "Understand the city in real time.",
        "Exporter le rapport (PDF)": "Export report (PDF)",
        "Évolution urbaine": "Urban trends",
        "Historique des dernières mesures": "Latest measurements",

        // Sécurité
        "Civora Guardian": "Civora Guardian",
        "Surveillance intelligente de la ville.": "Smart city monitoring.",
        "SYSTÈME GUARDIAN": "GUARDIAN SYSTEM",
        "Alertes actives": "Active alerts",
        "Alertes critiques": "Critical alerts",
        "Avertissements": "Warnings",
        "Centre des alertes": "Alert center",
        "Surveillance active": "Active monitoring",
        "Action recommandée": "Recommended action",
        "✓ Aucun incident détecté": "✓ No incident detected",
        "Tous les systèmes sont opérationnels.": "All systems are operational.",
        "● Système stable": "● System stable",
        "● Surveillance renforcée": "● Heightened monitoring",
        "● Incident critique détecté": "● Critical incident detected",
        "Capteur hors ligne": "Sensor offline",
        "Batterie faible": "Low battery",
        "Humidité très élevée": "Very high humidity",
        "Congestion du trafic": "Traffic congestion",
        "Surconsommation énergétique": "Energy overconsumption",
        "Risque détecté": "Risk detected",
        "Fuite d'eau détectée": "Water leak detected",
        "Pression d'eau insuffisante": "Low water pressure",
        "Renforcer la surveillance de la qualité de l'air.": "Step up air-quality monitoring.",
        "Surveiller les zones exposées aux inondations.": "Watch flood-prone areas.",
        "Étudier une adaptation des feux de circulation.": "Consider adjusting the traffic lights.",
        "Faire vérifier le réseau électrique.": "Have the power grid inspected.",
        "Identifier les équipements énergivores.": "Identify energy-hungry equipment.",
        "Prévenir le service de sécurité compétent.": "Notify the relevant safety service.",
        "Faire inspecter le réseau hydraulique.": "Have the water network inspected.",
        "Vérifier la pression du réseau hydraulique.": "Check the water network pressure.",
        "Vérifier la connexion du capteur.": "Check the sensor connection.",
        "Planifier la recharge du capteur.": "Schedule a sensor recharge.",
        "Vérifier les données du capteur.": "Check the sensor data.",
        "Voir le capteur": "View sensor",

        // Machine temporelle
        "Explorez la mémoire de votre ville.": "Explore your city's memory.",
        "MÉMOIRE": "MEMORY",
        "INSTANT SÉLECTIONNÉ": "SELECTED MOMENT",
        "● Temps réel": "● Live",
        "◉ Mode historique": "◉ History mode",
        "Temps réel": "Live",
        "Passé": "Past",
        "Présent": "Present",
        "◀ Précédent": "◀ Previous",
        "Suivant ▶": "Next ▶",
        "Retour au présent": "Back to the present",
        "Archives de simulation": "Simulation archive",
        "Analyse des données historiques.": "Historical data analysis.",
        "Évolution de la ville": "City trends",
        "Alertes détectées": "Detected alerts",
        "Consommation énergétique": "Energy consumption",
        "0 instantané enregistré": "0 snapshots recorded",
        "Effacer la mémoire": "Clear memory",

        // Réseau
        "Supervision des objets connectés.": "Connected device monitoring.",
        "RÉSEAU IoT": "IoT NETWORK",
        "CIVORA TECHNOLOGIES": "CIVORA TECHNOLOGIES",
        "Un objet. Une ville. Des milliers de données.": "One device. One city. Thousands of data points.",
        "CivNode X1 est une station connectée modulaire conçue pour observer les phénomènes urbains, détecter les anomalies et faciliter la prise de décision.": "CivNode X1 is a modular connected station designed to observe urban phenomena, detect anomalies and support decision-making.",
        "Installé dans les espaces publics, il transmet ses mesures à son jumeau numérique Civora.": "Installed in public spaces, it sends its measurements to its Civora digital twin.",
        "Modulaire": "Modular",
        "Énergie solaire": "Solar power",
        "Modules": "Modules",
        "Protocoles": "Protocols",
        "Surveillance": "Monitoring",
        "Concept expérimental — données simulées.": "Experimental concept — simulated data.",
        "PROTOTYPE VIRTUEL / X1": "VIRTUAL PROTOTYPE / X1",
        "Capteurs enregistrés": "Registered sensors",
        "Capteurs en ligne": "Sensors online",
        "Capteurs hors ligne": "Sensors offline",
        "Batterie moyenne": "Average battery",
        "Rechercher : nom, CN-014, lieu…": "Search: name, CN-014, place…",
        "Rechercher un capteur": "Search for a sensor",
        "Famille de capteurs": "Sensor family",
        "Tous": "All",
        "Environnement": "Environment",
        "Mobilité": "Mobility",
        "Sécurité": "Safety",
        "Infrastructure": "Infrastructure",
        "En alerte": "In alert",
        "Simuler un dépassement": "Simulate a threshold breach",
        "Aucun capteur ne correspond à cette recherche.": "No sensor matches this search.",

        // Paramètres
        "Paramètres du système": "System settings",
        "CONFIGURATION": "CONFIGURATION",
        "Affichage et performances": "Display & performance",
        "Qualité graphique": "Graphics quality",
        "Résolution du jumeau numérique.": "Digital twin resolution.",
        "Économique": "Battery saver",
        "Équilibrée": "Balanced",
        "Haute qualité": "High quality",
        "Alertes et données réelles": "Alerts & live data",
        "Notifications d'alerte": "Alert notifications",
        "Afficher les alertes critiques à l'écran.": "Show critical alerts on screen.",
        "Son des alertes": "Alert sound",
        "Un court signal sonore avec chaque alerte critique.": "A short beep with each critical alert.",
        "Météo réelle": "Live weather",
        "Température, humidité et qualité de l'air réelles en mode normal.": "Real temperature, humidity and air quality in normal mode.",
        "Ville des données réelles": "City for live data",
        "Rechercher une ville": "Search for a city",
        "Changer": "Change",
        "Chargement…": "Loading…",
        "Désactivé : toutes les mesures sont simulées.": "Off: all measurements are simulated.",
        "Recherche impossible pour le moment.": "Search unavailable right now.",
        "Données réelles indisponibles": "Live data unavailable",
        "Gestion de la simulation": "Simulation",
        "Réinitialiser le scénario": "Reset scenario",
        "Revenir au mode normal.": "Go back to normal mode.",
        "Réinitialiser": "Reset",
        "Préférences par défaut": "Default preferences",
        "Restaurer la configuration initiale.": "Restore the initial configuration.",
        "Restaurer": "Restore",
        "✓ Préférences enregistrées.": "✓ Preferences saved.",
        "✓ Scénario réinitialisé.": "✓ Scenario reset.",
        "À propos de Civora": "About Civora",
        "CivNode X1 — Jumeau numérique": "CivNode X1 — Digital twin",
        "Mode : Simulation virtuelle": "Mode: virtual simulation",

        // Rapport PDF
        "Rapport d'état de la ville": "City status report",
        "Évolution récente": "Recent trends",
        "Alertes en cours": "Current alerts",
        "Aucune alerte : tous les capteurs sont dans les normes.": "No alerts: all sensors are within normal range.",
        "Pas encore assez d'historique.": "Not enough history yet.",
        "Gravité": "Severity",
        "Capteur": "Sensor",
        "Lieu": "Place",
        "Message": "Message",
        "Critique": "Critical",
        "Attention": "Warning",
        "Famille": "Family",
        "Total": "Total",
        "Normal": "Normal",
        "Vigilance": "Caution",
        "Données simulées.": "Simulated data.",
        "Météo réelle (Open-Meteo), autres mesures simulées.": "Live weather (Open-Meteo), other measurements simulated.",
        "Capteurs": "Sensors"
    };

    const RULES = [
        [/^CIVORA \/ (.+)$/, m => "CIVORA / " + tr(m[1])],
        [/^Construction de la ville… (\d+) %$/, m => `Building the city… ${m[1]}%`],
        [/^Batterie : (.+)$/, m => "Battery: " + m[1]],
        [/^Connexion : (.+)$/, m => "Connection: " + m[1]],
        [/^Secteur (\d+)$/, m => "Sector " + m[1]],
        [/^([\d.]+) UFC\/100 mL$/, m => `${m[1]} CFU/100 mL`],
        [/^(\d+) instantané\(s\) enregistré\(s\)$/, m => `${m[1]} snapshot(s) recorded`],
        [/^(\d+) derniers instantanés$/, m => `last ${m[1]} snapshots`],
        [/^Session restaurée : (\d+) instantanés depuis (aujourd'hui|hier) (.+)\.$/,
            m => `Session restored: ${m[1]} snapshots since ${m[2] === "hier" ? "yesterday" : "today"} ${m[3]}.`],
        [/^(\d+) capteurs$/, m => `${m[1]} sensors`],
        [/^(\d+) capteurs? sur (\d+)$/, m => `${m[1]} of ${m[2]} sensors`],
        [/^Alerte critique : (.+)$/, m => "Critical alert: " + tr(m[1]).toLowerCase()],
        [/^⚠ (.+)$/, m => "⚠ " + tr(m[1])],
        [/^il y a (\d+) min$/, m => `${m[1]} min ago`],
        [/^mis à jour (.+)$/, m => "updated " + tr(m[1])],
        [/^humidité (\d+) %$/, m => `humidity ${m[1]}%`],
        [/^Connexion à (.+)…$/, m => `Connecting to ${m[1]}…`],
        [/^Recherche de « (.+) »…$/, m => `Searching for “${m[1]}”…`],
        [/^Ville introuvable : « (.+) »\.$/, m => `City not found: “${m[1]}”.`],
        [/^Données réelles indisponibles pour (.+)\.$/, m => `Live data unavailable for ${m[1]}.`],
        [/^Scénario : (.+)$/, m => "Scenario: " + tr(m[1])],
        [/^État général : (.+)$/, m => "Overall status: " + tr(m[1])],
        [/^Données météo réelles : (.+)$/, m => "Live weather: " + m[1]]
    ];

    const lower = new Map(Object.entries(EN).map(([k, v]) => [k.toLowerCase(), v]));

    function tr(text) {
        if (EN[text] !== undefined) return EN[text];
        const low = lower.get(text.toLowerCase());
        if (low !== undefined) return low.toLowerCase();
        for (const [re, fn] of RULES) {
            const m = text.match(re);
            if (m) return fn(m);
        }
        for (const sep of [" · ", " • "]) {
            if (text.includes(sep)) {
                const parts = text.split(sep);
                const out = parts.map(tr);
                if (out.some((p, i) => p !== parts[i])) return out.join(sep);
            }
        }
        return text;
    }

    window.civoraT = text => (document.documentElement.lang === "en" ? tr(text) : text);

    if (document.documentElement.lang !== "en") return;

    const ATTRS = ["placeholder", "aria-label", "title", "alt"];

    function translateText(node) {
        const raw = node.nodeValue;
        const key = raw.replace(/\s+/g, " ").trim();
        if (!key || !/[A-Za-zÀ-ÿ]/.test(key)) return;
        const out = tr(key);
        if (out !== key) {
            const lead = raw.match(/^\s*/)[0];
            const tail = raw.match(/\s*$/)[0];
            node.nodeValue = lead + out + tail;
        }
    }

    function translateAttrs(el) {
        for (const a of ATTRS) {
            const v = el.getAttribute && el.getAttribute(a);
            if (v) {
                const out = tr(v.trim());
                if (out !== v.trim()) el.setAttribute(a, out);
            }
        }
    }

    function walk(root) {
        if (root.nodeType === 3) { translateText(root); return; }
        if (root.nodeType !== 1 || /^(SCRIPT|STYLE)$/.test(root.tagName)) return;
        translateAttrs(root);
        const it = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
            acceptNode: n => (n.nodeType === 1 && /^(SCRIPT|STYLE)$/.test(n.tagName))
                ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        });
        let n;
        while ((n = it.nextNode())) {
            if (n.nodeType === 3) translateText(n); else translateAttrs(n);
        }
    }

    document.title = tr(document.title);
    walk(document.body);

    new MutationObserver(records => {
        for (const r of records) {
            if (r.type === "characterData") translateText(r.target);
            else if (r.type === "attributes") translateAttrs(r.target);
            else r.addedNodes.forEach(walk);
        }
    }).observe(document.body, {
        subtree: true, childList: true, characterData: true,
        attributes: true, attributeFilter: ATTRS
    });
})();

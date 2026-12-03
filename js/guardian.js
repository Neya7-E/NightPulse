import { cityState } from './pulsecore.js';

// Recommandations intelligentes

const recommendations = {

    "Pollution atmosphérique":
        "Renforcer la surveillance de la qualité de l'air.",

    "Humidité très élevée":
        "Surveiller les zones exposées aux inondations.",

    "Congestion du trafic":
        "Étudier une adaptation des feux de circulation.",

    "Panne électrique":
        "Faire vérifier le réseau électrique.",

    "Surconsommation énergétique":
        "Identifier les équipements énergivores.",

    "Risque détecté":
        "Prévenir le service de sécurité compétent.",

    "Fuite d'eau détectée":
        "Faire inspecter le réseau hydraulique.",

    "Pression d'eau insuffisante":
        "Vérifier la pression du réseau hydraulique.",

    "Capteur hors ligne":
        "Vérifier la connexion du capteur.",

    "Batterie faible":
        "Planifier la recharge du capteur."
};

// Actualisation de Guardian

export function updateGuardian() {

    const alerts = cityState.alerts;

    const critical = alerts.filter(
        a => a.severity === "critical"
    );

    const warning = alerts.filter(
        a => a.severity === "warning"
    );

    document.getElementById("guardian-total")
        .textContent = alerts.length;

    document.getElementById("guardian-critical")
        .textContent = critical.length;

    document.getElementById("guardian-warning")
        .textContent = warning.length;

    const status = document.getElementById(
        "guardian-status"
    );

    const container = document.getElementById(
        "guardian-alerts"
    );

    // Aucun problème détecté

    if (alerts.length === 0) {

        status.textContent = "● Système stable";
<<<<<<< HEAD
        status.style.color = "#34d399";
=======
        status.style.color = "#34D399";
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6

        container.innerHTML = `
            <div class="guardian-empty">
                <h3>✓ Aucun incident détecté</h3>
                <p>Tous les systèmes sont opérationnels.</p>
            </div>
        `;

        return;
    }

    // État de surveillance

    status.textContent = critical.length > 0
        ? "● Incident critique détecté"
        : "● Surveillance renforcée";

    status.style.color = critical.length > 0
<<<<<<< HEAD
        ? "#f87171"
        : "#fbbf24";
=======
        ? "#F87171"
        : "#FBBF24";
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6

    // Priorité aux alertes critiques

    const sortedAlerts = [
        ...critical,
        ...warning
    ];

    container.innerHTML = sortedAlerts.map(alert => `

        <article class="guardian-alert ${alert.severity}">

            <h4>
                ⚠ ${alert.message}
            </h4>

            <p class="guardian-location">
                ${alert.deviceId} • ${alert.location}
            </p>

            <div class="guardian-action">

                <strong>Action recommandée</strong>

                <p>
                    ${recommendations[alert.message]
                    || "Vérifier les données du capteur."}
                </p>

            </div>

        </article>

    `).join("");
}
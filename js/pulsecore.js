import { devices } from './devices.js';

// État global de la ville

export const cityState = {
    health: 100,
    activeSensors: 0,
    energy: 0,
    traffic: 0,
    airQuality: 0,
    temperature: 0,
    humidity: 0,
    efficiency: 0,
    averageSpeed: 0,
    alerts: [],
    status: "normal",
    lastUpdate: null
};

// Calcul des moyennes

function average(list, key) {

    if (list.length === 0) return 0;

    const total = list.reduce(
        (sum, device) => sum + device.data[key],
        0
    );

    return Math.round(total / list.length);
}

// Création des alertes

function addAlert(device, message, severity) {

    cityState.alerts.push({
        type: device.type,
        deviceId: device.id,
        location: device.location,
        message: message,
        severity: severity
    });
}

// Analyse intelligente

export function analyzeCity() {

    const active = devices.filter(
        d => d.status === "online"
    );

    cityState.activeSensors = active.length;
    cityState.alerts = [];

    const environment = active.filter(
        d => d.type === "environment"
    );

    const mobility = active.filter(
        d => d.type === "mobility"
    );

    const energy = active.filter(
        d => d.type === "energy"
    );

    // Indicateurs globaux

    cityState.airQuality = average(
        environment, "airQuality"
    );

    cityState.temperature = average(
        environment, "temperature"
    );

    cityState.humidity = average(
        environment, "humidity"
    );

    cityState.traffic = average(
        mobility, "trafficDensity"
    );

    cityState.averageSpeed = average(
        mobility, "averageSpeed"
    );

    cityState.energy = average(
        energy, "consumption"
    );

    cityState.efficiency = average(
        energy, "efficiency"
    );

    // Analyse individuelle des capteurs

    devices.forEach(device => {

        const data = device.data;

        if (device.status !== "online") {
            addAlert(
                device,
                "Capteur hors ligne",
                "warning"
            );
            return;
        }

        if (device.battery < 20) {
            addAlert(
                device,
                "Batterie faible",
                "warning"
            );
        }

        switch (device.type) {

            case "environment":

                if (data.airQuality < 70) {
                    addAlert(device,
                        "Pollution atmosphérique",
                        "warning");
                }

                // Une humidité réelle élevée est de la météo, pas un incident
                if (data.humidity >= 90 && !device.live) {
                    addAlert(device,
                        "Humidité très élevée",
                        "warning");
                }

                break;

            case "mobility":

                if (data.trafficDensity > 70) {
                    addAlert(device,
                        "Congestion du trafic",
                        "warning");
                }

                break;

            case "energy":

                if (data.streetlights < 144) {
                    addAlert(device,
                        "Panne électrique",
                        "critical");
                }

                if (data.consumption > 200) {
                    addAlert(device,
                        "Surconsommation énergétique",
                        "warning");
                }

                break;

            case "safety":

                if (data.smoke || data.riskLevel > 70) {
                    addAlert(device,
                        "Risque détecté",
                        "critical");
                }

                break;

            case "coastal":

                // Seuils : E. coli > 500 UFC/100 mL ou entérocoques > 200 UFC/100 mL
                if (data.ecoli > 500 || data.enterococci > 200) {
                    addAlert(device,
                        "Pollution bactériologique",
                        "critical");
                }

                if (data.hydrocarbons) {
                    addAlert(device,
                        "Pollution chimique",
                        "critical");
                }

                if (data.swell > 3) {
                    addAlert(device,
                        "Houle dangereuse",
                        "warning");
                }

                break;

            case "infrastructure":

                if (data.waterLeak) {
                    addAlert(device,
                        "Fuite d'eau détectée",
                        "critical");
                }

                if (data.waterPressure < 2) {
                    addAlert(device,
                        "Pression d'eau insuffisante",
                        "warning");
                }

                break;
        }
    });

    // Calcul de la santé urbaine

    let health = 100;

    cityState.alerts.forEach(alert => {

        health -= alert.severity === "critical"
            ? 15
            : 5;

    });

    cityState.health = Math.max(0, health);

    cityState.status =
        cityState.health >= 80 ? "normal" :
        cityState.health >= 50 ? "warning" :
        "critical";

    cityState.lastUpdate = new Date();
}
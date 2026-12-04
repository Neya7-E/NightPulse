import { devices } from './devices.js';
import { scenarioState } from './scenarios.js';
import { liveWeather } from './livedata.js';
import { settings } from './settings.js';

// Petit écart propre à chaque capteur (micro-climats)
function sensorOffset(id, spread) {
    let h = 0;
    for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 997;
    return ((h / 997) - 0.5) * 2 * spread;
}

const simulationStart = Date.now();

let previousScenario = null;
let referenceData = new Map();

const normalData = new Map(
    devices.map(device => [
        device.id,
        { ...device.data }
    ])
);

// Limiter les valeurs

function clamp(value, min, max) {

    return Math.max(min, Math.min(max, value));

}

// Bruit de mesure

function noise(amplitude) {

    return (Math.random() - 0.5) * 2 * amplitude;

}

// Transition progressive

function smooth(current, target, speed, min, max) {

    const value = current + (target - current) * speed;

    return Math.round(
        clamp(value, min, max) * 10
    ) / 10;

}

// Horloge virtuelle
// Une journée virtuelle = 4 minutes réelles

export function getVirtualHour() {

    const elapsed = (Date.now() - simulationStart) / 1000;

    return (8 + elapsed / 10) % 24;

}

// Heures de pointe

function trafficPeak(hour) {

    const morning = Math.exp(
        -Math.pow((hour - 8) / 2, 2)
    );

    const evening = Math.exp(
        -Math.pow((hour - 18) / 2.5, 2)
    );

    return Math.max(morning, evening);

}

// Moteur de simulation

export function updateDevices() {

    const scenario = scenarioState.active;

    if (previousScenario !== scenario) {

        referenceData = new Map(
            devices.map(device => [
                device.id,
                { ...device.data }
            ])
        );

        previousScenario = scenario;

    }

    const hour = getVirtualHour();

    const dailyCycle = Math.sin(
        (hour - 9) * Math.PI / 12
    );

    const peak = trafficPeak(hour);

    const trafficTarget = 15 + peak * 48;

    devices.forEach(device => {

        if (device.status !== "online") return;

        const data = device.data;

        if (forcedThresholds.has(device.id)) {

    Object.assign(
        data,
        forcedThresholds.get(device.id)
    );

    return;

}

        const base = scenario === "normal"
            ? normalData.get(device.id)
            : referenceData.get(device.id);

        if (!base) return;

        switch (device.type) {

            case "environment": {

                if (scenario === "normal" && settings.liveData && liveWeather.ok) {
                    const round1 = v => Math.round(v * 10) / 10;
                    data.temperature = round1(liveWeather.temperature + sensorOffset(device.id, 0.8));
                    data.humidity = Math.round(clamp(liveWeather.humidity + sensorOffset(device.id + "h", 3), 0, 100));
                    if (liveWeather.airQuality !== null) {
                        data.airQuality = Math.round(clamp(liveWeather.airQuality + sensorOffset(device.id + "a", 3), 0, 100));
                    }
                    device.live = true;
                    break;
                }

                device.live = false;

                const temperatureTarget =
                    base.temperature +
                    dailyCycle * 4;

                const humidityTarget =
                    base.humidity -
                    dailyCycle * 7;

                const airTarget =
                    base.airQuality -
                    peak * 12;

                data.temperature = smooth(
                    data.temperature,
                    temperatureTarget + noise(0.3),
                    0.2, 15, 45
                );

                data.humidity = smooth(
                    data.humidity,
                    humidityTarget + noise(0.8),
                    0.2, 0, 100
                );

                data.airQuality = smooth(
                    data.airQuality,
                    airTarget + noise(0.5),
                    0.2, 0, 100
                );

                break;
            }

            case "mobility": {

                const target =
                    scenario === "normal"
                        ? trafficTarget
                        : base.trafficDensity;

                data.trafficDensity = smooth(
                    data.trafficDensity,
                    target + noise(1.5),
                    0.25, 0, 100
                );

                const speedTarget =
                    scenario === "normal"
                        ? 50 - data.trafficDensity * 0.5
                        : base.averageSpeed;

                data.averageSpeed = smooth(
                    data.averageSpeed,
                    speedTarget + noise(0.5),
                    0.25, 0, 60
                );

                break;
            }

            case "energy": {

                const consumptionTarget =
                    base.consumption +
                    peak * 15;

                data.consumption = smooth(
                    data.consumption,
                    consumptionTarget + noise(1),
                    0.2, 0, 250
                );

                data.efficiency = smooth(
                    data.efficiency,
                    base.efficiency + noise(0.5),
                    0.15, 0, 100
                );

                break;
            }

            case "safety": {

                data.temperature = smooth(
                    data.temperature,
                    base.temperature +
                    dailyCycle * 3 + noise(0.2),
                    0.2, 15, 45
                );

                break;
            }

            case "coastal": {

                // Houle et marée : lentes oscillations propres à chaque spot
                const t = (Date.now() - simulationStart) / 1000;
                const phase = sensorOffset(device.id, Math.PI);
                const swellTarget = base.swell + Math.sin(t / 40 + phase) * 0.5;
                data.swell = smooth(data.swell, swellTarget + noise(0.05), 0.2, 0.2, 5);

                data.waterTemp = smooth(
                    data.waterTemp,
                    base.waterTemp + dailyCycle * 0.6 + noise(0.05),
                    0.15, 5, 30
                );

                // Plus de surfeurs en journée et quand les vagues sont bonnes
                const daylight = hour >= 7 && hour <= 19 ? 1 : 0.1;
                const surfTarget = base.surfers * daylight * (0.6 + data.swell / 2);
                data.surfers = Math.round(clamp(
                    data.surfers + (surfTarget - data.surfers) * 0.3 + noise(1), 0, 60
                ));

                // Bactéries : varient avec la fréquentation et les rejets
                data.ecoli = Math.round(smooth(
                    data.ecoli,
                    base.ecoli * (1 + peak * 0.4) + noise(8),
                    0.2, 0, 5000
                ));
                data.enterococci = Math.round(smooth(
                    data.enterococci,
                    base.enterococci * (1 + peak * 0.4) + noise(4),
                    0.2, 0, 2000
                ));

                break;
            }

            case "infrastructure": {

                data.waterPressure = smooth(
                    data.waterPressure,
                    base.waterPressure -
                    peak * 0.15 + noise(0.03),
                    0.15, 0, 5
                );

                data.vibration = smooth(
                    data.vibration,
                    base.vibration +
                    peak * 0.1 + noise(0.02),
                    0.15, 0, 2
                );

                break;
            }

        }

    });

}
const forcedThresholds = new Map();

export function simulateThreshold(deviceId) {

    const device = devices.find(
        device => device.id === deviceId
    );

    if (!device) return;

    const violations = {

        environment: {
            airQuality: 35
        },

        mobility: {
            trafficDensity: 95,
            averageSpeed: 5
        },

        energy: {
            consumption: 235
        },

        safety: {
            riskLevel: 95
        },

        infrastructure: {
            waterPressure: 1.2,
            waterLeak: true
        },

        coastal: {
            ecoli: 1250,
            enterococci: 420,
            hydrocarbons: true
        }

    };

    const values = violations[device.type];

    if (!values) return;

    forcedThresholds.set(deviceId, values);

    Object.assign(device.data, values);

}

export function clearThresholds() {

    forcedThresholds.clear();

}
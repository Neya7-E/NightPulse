import { cityState } from './pulsecore.js';
import { devices } from './devices.js';
import { scenarioState } from './scenarios.js';

// Mémoire de NightPulse

export const cityHistory = [];

const MAX_HISTORY = 120;

// Enregistrement d'un instantané

export function recordSnapshot() {

    const snapshot = {

        timestamp: Date.now(),

        scenario: scenarioState.active,

        health: cityState.health,

        energy: cityState.energy,

        airQuality: cityState.airQuality,

        traffic: cityState.traffic,

        temperature: cityState.temperature,

        humidity: cityState.humidity,

        efficiency: cityState.efficiency,

        activeSensors: cityState.activeSensors,

        alerts: structuredClone(cityState.alerts),

        devices: structuredClone(devices)

    };

    cityHistory.push(snapshot);

    if (cityHistory.length > MAX_HISTORY) {

        cityHistory.shift();

    }

    return snapshot;
}

// Récupération d'un instantané

export function getSnapshot(index) {

    return cityHistory[index] ?? null;

}

// Dernier état enregistré

export function getLatestSnapshot() {

    return cityHistory.at(-1) ?? null;

}
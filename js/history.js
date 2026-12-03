import { cityState } from './pulsecore.js';
import { devices } from './devices.js';
import { scenarioState } from './scenarios.js';

// Mémoire de Civora

export const cityHistory = [];

const MAX_HISTORY = 120;

// Sauvegarde dans le navigateur pour retrouver la session plus tard
const STORAGE_KEY = "civora-history";
const MAX_AGE_MS = 24 * 60 * 60 * 1000;
const SAVE_EVERY_MS = 30 * 1000;

export const restoredSession = { count: 0, since: null };

try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (Array.isArray(saved)) {
        const fresh = saved.filter(
            s => s && Date.now() - s.timestamp < MAX_AGE_MS
        ).slice(-MAX_HISTORY);
        cityHistory.push(...fresh);
        if (fresh.length) {
            restoredSession.count = fresh.length;
            restoredSession.since = fresh[0].timestamp;
        }
    }
} catch {
    /* stockage indisponible : on repart d'une mémoire vide */
}

let lastSave = 0;

export function saveHistory(force = false) {
    if (!force && Date.now() - lastSave < SAVE_EVERY_MS) return;
    lastSave = Date.now();
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cityHistory));
    } catch {
        /* quota dépassé ou stockage bloqué : on garde la mémoire en direct */
    }
}

export function clearSavedHistory() {
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* rien */ }
}

window.addEventListener("pagehide", () => saveHistory(true));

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

    saveHistory();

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
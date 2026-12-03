// Notifications des alertes critiques

import { settings } from './settings.js';
import { devices } from './devices.js';

const seen = new Set();
let audioContext = null;
let firstRun = true;

function stack() {
    let element = document.getElementById("alert-toasts");
    if (!element) {
        element = document.createElement("div");
        element.id = "alert-toasts";
        element.setAttribute("aria-live", "assertive");
        document.body.appendChild(element);
    }
    return element;
}

// L'audio ne démarre qu'après une interaction de l'utilisateur
document.addEventListener("pointerdown", () => {
    if (!audioContext) {
        try {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch { audioContext = null; }
    }
}, { once: true });

function beep() {
    if (!settings.alertSound || !audioContext) return;
    try {
        const now = audioContext.currentTime;
        [880, 660].forEach((frequency, index) => {
            const oscillator = audioContext.createOscillator();
            const gain = audioContext.createGain();
            oscillator.frequency.value = frequency;
            gain.gain.setValueAtTime(0.0001, now + index * 0.18);
            gain.gain.exponentialRampToValueAtTime(0.15, now + index * 0.18 + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.18 + 0.16);
            oscillator.connect(gain).connect(audioContext.destination);
            oscillator.start(now + index * 0.18);
            oscillator.stop(now + index * 0.18 + 0.18);
        });
    } catch { /* son facultatif */ }
}

function showToast(alert) {
    const device = devices.find(d => d.id === alert.deviceId);

    const toast = document.createElement("div");
    toast.className = "alert-toast";
    toast.setAttribute("role", "alert");

    const icon = document.createElement("span");
    icon.className = "alert-toast-icon";
    icon.textContent = "!";

    const body = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = "Alerte critique : " + alert.message.toLowerCase();
    const detail = document.createElement("span");
    detail.textContent =
        (device ? device.name + " · " : "") +
        alert.deviceId + " · " + alert.location;

    const open = document.createElement("button");
    open.type = "button";
    open.textContent = "Voir le capteur";
    open.addEventListener("click", () => {
        document.dispatchEvent(new CustomEvent("civora-open-device", {
            detail: { deviceId: alert.deviceId }
        }));
        toast.remove();
    });

    const close = document.createElement("button");
    close.type = "button";
    close.className = "alert-toast-close";
    close.setAttribute("aria-label", "Fermer");
    close.textContent = "×";
    close.addEventListener("click", () => toast.remove());

    body.append(title, detail, open);
    toast.append(icon, body, close);

    const container = stack();
    container.appendChild(toast);
    while (container.children.length > 3) container.firstChild.remove();

    setTimeout(() => toast.classList.add("leaving"), 9000);
    setTimeout(() => toast.remove(), 9500);
}

export function notifyAlerts(alerts) {
    const critical = alerts.filter(a => a.severity === "critical");
    const keys = new Set(critical.map(a => a.deviceId + "|" + a.message));

    critical.forEach(alert => {
        const key = alert.deviceId + "|" + alert.message;
        if (seen.has(key)) return;
        seen.add(key);
        if (!firstRun && settings.alertToasts !== false) {
            showToast(alert);
            beep();
        }
    });

    // Une alerte résolue pourra être notifiée à nouveau si elle revient
    [...seen].forEach(key => { if (!keys.has(key)) seen.delete(key); });

    firstRun = false;
}

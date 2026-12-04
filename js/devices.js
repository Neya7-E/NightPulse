// Réseau intelligent CivNode

export const devices = [

    {
        id: "CN-001",
        name: "CivNode Environnement",
        type: "environment",
        location: "Parc Nord",
        color: 0x34d399,
        position: { x: -10, z: 10 },
        status: "online",
        connection: "LoRaWAN",
        battery: 96,
        data: {
            temperature: 24,
            humidity: 58,
            airQuality: 92
        }
    },

    {
        id: "CN-002",
        name: "CivNode Mobilité",
        type: "mobility",
        location: "Carrefour Central",
        color: 0x29ff98,
        position: { x: -6.5, z: -1.5 },
        status: "online",
        connection: "5G",
        battery: 88,
        data: {
            vehicleCount: 192,
            trafficDensity: 35,
            averageSpeed: 30
        }
    },

    {
        id: "CN-003",
        name: "CivNode Énergie",
        type: "energy",
        location: "Quartier Est",
        color: 0xfbbf24,
        position: { x: 11.8, z: 5 },
        status: "online",
        connection: "Wi-Fi",
        battery: 100,
        data: {
            consumption: 120,
            efficiency: 85,
            streetlights: 144
        }
    },

    {
        id: "CN-004",
        name: "CivNode Sécurité",
        type: "safety",
        location: "Quartier Ouest",
        color: 0xf87171,
        position: { x: -11.8, z: -5 },
        status: "online",
        connection: "5G",
        battery: 92,
        data: {
            smoke: false,
            temperature: 26,
            riskLevel: 5
        }
    },

    {
        id: "CN-005",
        name: "CivNode Infrastructure",
        type: "infrastructure",
        location: "Parc Sud",
        color: 0x9cfacd,
        position: { x: 10, z: -10 },
        status: "online",
        connection: "LoRaWAN",
        battery: 79,
        data: {
            waterLeak: false,
            vibration: 0.2,
            waterPressure: 3.5
        }
    }

];

// Extension du réseau CivNode

const templates = [...devices];

const networkConfig = [
    { type: "environment", count: 7 },
    { type: "mobility", count: 7 },
    { type: "energy", count: 4 },
    { type: "safety", count: 4 },
    { type: "infrastructure", count: 3 }
];

const locations = [];

for (let x = -22.5; x <= 22.5; x += 10) {
    for (let z = -22.5; z <= 22.5; z += 10) {
        locations.push({
            x: x + 1.1,
            z: z
        });
    }
}

let locationIndex = 0;

networkConfig.forEach(config => {

    const template = templates.find(
        d => d.type === config.type
    );

    for (let i = 0; i < config.count; i++) {

        const position =
            locations[(locationIndex * 7) % locations.length];

        locationIndex++;

        const number = devices.length + 1;

        devices.push({
            ...template,
            id: "CN-" + String(number).padStart(3, "0"),
            location: "Secteur " + locationIndex,
            position: { ...position },
            battery: 75 + Math.floor(Math.random() * 26),
            data: { ...template.data }
        });
    }
});

// CivNode Océan : bouées connectées sur les spots de surf (sujet Surfrider)
// Qualité bactériologique et chimique de l'eau, houle, température, fréquentation.
const oceanSpots = [
    { location: "Spot de la Digue", x: -19, battery: 94 },
    { location: "Plage Centrale", x: -6, battery: 98 },
    { location: "Pointe des Phares", x: 7, battery: 87 },
    { location: "Anse Sud", x: 20, battery: 91 }
];

devices.unshift(...oceanSpots.map((spot, i) => ({
    id: "CN-S0" + (i + 1),
    name: "CivNode Océan",
    type: "coastal",
    location: spot.location,
    color: 0x38bdf8,
    position: { x: spot.x, z: 42 },
    status: "online",
    connection: "LoRaWAN",
    battery: spot.battery,
    data: {
        waterTemp: 15.5 + i * 0.3,
        swell: 1.2 + i * 0.2,
        surfers: 8 + i * 3,
        ecoli: 70 + i * 25,
        enterococci: 30 + i * 10,
        hydrocarbons: false
    }
})));

console.log("Nombre de capteurs :", devices.length);
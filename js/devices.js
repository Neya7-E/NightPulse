// Réseau intelligent PulseNode

export const devices = [

    {
        id: "PN-001",
        name: "PulseNode Environnement",
        type: "environment",
        location: "Parc Nord",
<<<<<<< HEAD
        color: 0x34d399,
=======
        color: 0x34D399,
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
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
        id: "PN-002",
        name: "PulseNode Mobilité",
        type: "mobility",
        location: "Carrefour Central",
<<<<<<< HEAD
        color: 0x29ff98,
=======
        color: 0x00D9FF,
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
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
        id: "PN-003",
        name: "PulseNode Énergie",
        type: "energy",
        location: "Quartier Est",
<<<<<<< HEAD
        color: 0xfbbf24,
=======
        color: 0xFBBF24,
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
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
        id: "PN-004",
        name: "PulseNode Sécurité",
        type: "safety",
        location: "Quartier Ouest",
<<<<<<< HEAD
        color: 0xf87171,
=======
        color: 0xF87171,
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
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
        id: "PN-005",
        name: "PulseNode Infrastructure",
        type: "infrastructure",
        location: "Parc Sud",
<<<<<<< HEAD
        color: 0x9cfacd,
=======
        color: 0xA78BFA,
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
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

// Extension du réseau PulseNode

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
            id: "PN-" + String(number).padStart(3, "0"),
            location: "Secteur " + locationIndex,
            position: { ...position },
            battery: 75 + Math.floor(Math.random() * 26),
            data: { ...template.data }
        });
    }
});

console.log("Nombre de capteurs :", devices.length);
import { devices } from './devices.js';

export const scenarioState = {
    active: "normal"
};

// Sauvegarde des valeurs normales

const normalData = new Map(
    devices.map(device => [
        device.id,
        { ...device.data }
    ])
);

export function activateScenario(scenario) {

    scenarioState.active = scenario;

    // Réinitialisation des capteurs

    devices.forEach(device => {
        Object.assign(
            device.data,
            normalData.get(device.id)
        );
    });

    const environment = devices.filter(
        d => d.type === "environment"
    );

    const mobility = devices.filter(
        d => d.type === "mobility"
    );

    const energy = devices.filter(
        d => d.type === "energy"
    );

    const infrastructure = devices.filter(
        d => d.type === "infrastructure"
    );

    const coastal = devices.filter(
        d => d.type === "coastal"
    );

    switch (scenario) {

        case "traffic":

            mobility.forEach(d => {
                d.data.trafficDensity = 90;
                d.data.averageSpeed = 8;
                d.data.vehicleCount = 480;
            });

            break;

        case "pollution":

            environment.slice(0, 3).forEach(d => {
                d.data.airQuality = 35;
            });

            break;

        case "blackout":

            energy.slice(0, 2).forEach(d => {
                d.data.consumption = 65;
                d.data.efficiency = 45;
                d.data.streetlights = 108;
            });

            break;

        case "rain":

            environment.forEach(d => {
                d.data.humidity = 95;
                d.data.temperature = 19;
            });

            mobility.forEach(d => {
                d.data.averageSpeed = 15;
            });

            // Ruissellement : les eaux de pluie entraînent les bactéries vers la mer
            coastal.forEach(d => {
                d.data.ecoli = 780;
                d.data.enterococci = 260;
            });

            break;

        case "leak":

            infrastructure[0].data.waterLeak = true;
            infrastructure[0].data.waterPressure = 1.2;

            break;

        case "eco":

            environment.forEach(d => {
                d.data.airQuality = 99;
            });

            energy.forEach(d => {
                d.data.consumption = 60;
                d.data.efficiency = 98;
            });

            mobility.forEach(d => {
                d.data.trafficDensity = 15;
                d.data.averageSpeed = 40;
            });

            break;
    }
}
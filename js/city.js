import * as THREE from 'three';

import { settings } from './settings.js';

import { updateAnalytics } from './analytics.js';

import { updateNetwork } from './network.js';

import {
    updateTimeMachine,
    getHistoricalSnapshot
} from './timemachine.js';

import { recordSnapshot, cityHistory } from './history.js';

import { updateGuardian } from './guardian.js';

import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

import { devices } from './devices.js';

import { notifyAlerts } from './notifications.js';

import { liveWeather, startLiveWeather, minutesAgo } from './livedata.js';

import './report.js';

import { cityState, analyzeCity } from './pulsecore.js';

import { activateScenario, scenarioState } from './scenarios.js';

import {
    updateDevices,
    simulateThreshold,
    clearThresholds
} from './simulation.js';

console.log(devices);
// Conteneur de la ville
const container = document.getElementById('city-canvas');

// Création de la scène
const scene = new THREE.Scene();

scene.background = new THREE.Color(0x0b110e);

// Ville de jour (thème clair) : voir applyCityTheme() plus bas
let cityIsDay = document.documentElement.dataset.theme === "light";


// Création de la caméra
const camera = new THREE.PerspectiveCamera(
    45,
    container.clientWidth / container.clientHeight,
    0.1,
    1000
);

camera.position.set(65, 65, 70);
camera.lookAt(0, 0, 0);

// Moteur de rendu
const renderer = new THREE.WebGLRenderer({
    antialias: false,
    powerPreference: "high-performance"
});
renderer.setSize(
    container.clientWidth,
    container.clientHeight
);

renderer.setPixelRatio(1);

container.appendChild(renderer.domElement);
// Contrôles interactifs de la caméra

const controls = new OrbitControls(
    camera,
    renderer.domElement
);

controls.enableDamping = true;
controls.dampingFactor = 0.05;

controls.enableZoom = true;
controls.enablePan = true;

controls.minDistance = 10;
controls.maxDistance = 180;

controls.maxPolarAngle = Math.PI / 2;

controls.target.set(0, 3, 0);

controls.update();

// Générateur de fenêtres

function createWindows(building, width, height, depth) {

    const geometry = new THREE.PlaneGeometry(0.35, 0.45);

    const colors = [
        0x29ff98,
        0x73f6b7,
        0xffe4a3,
        0x2b3d35
    ];

    const floors = Math.floor(height / 0.8);

    const totalWindows = floors * 2 * (
        Math.floor(width / 0.65) +
        Math.floor(depth / 0.65)
    );

    const material = new THREE.MeshBasicMaterial({
        color: 0xffffff
    });

    const windows = new THREE.InstancedMesh(
        geometry,
        material,
        totalWindows
    );

    const dummy = new THREE.Object3D();

    let index = 0;

    for (let floor = 0; floor < floors; floor++) {

        const y = -height / 2 + 0.4 + floor * 0.8;

        for (let side = 0; side < 4; side++) {

            const facadeWidth =
                side % 2 === 0 ? width : depth;

            const columns = Math.floor(facadeWidth / 0.65);

            for (let col = 0; col < columns; col++) {

                const offset =
                    (col - (columns - 1) / 2) * 0.65;

                dummy.rotation.set(0, 0, 0);

                if (side === 0) {
                    dummy.position.set(offset, y, depth / 2 + 0.01);
                }

                if (side === 1) {
                    dummy.position.set(width / 2 + 0.01, y, offset);
                    dummy.rotation.y = Math.PI / 2;
                }

                if (side === 2) {
                    dummy.position.set(offset, y, -depth / 2 - 0.01);
                    dummy.rotation.y = Math.PI;
                }

                if (side === 3) {
                    dummy.position.set(-width / 2 - 0.01, y, offset);
                    dummy.rotation.y = -Math.PI / 2;
                }

                dummy.updateMatrix();

                windows.setMatrixAt(index, dummy.matrix);

                const color = colors[
                    Math.floor(Math.random() * colors.length)
                ];

                windows.setColorAt(
                    index,
                    new THREE.Color(color)
                );

                index++;
            }
        }
    }

    windows.instanceMatrix.needsUpdate = true;

    if (windows.instanceColor) {
        windows.instanceColor.needsUpdate = true;
    }

    building.add(windows);
    building.userData.windows = windows;
}
// ==========================================
// 1. Générateur de bâtiments
// ==========================================

function createBuilding(x, z, width, height, depth, color) {

    const geometry = new THREE.BoxGeometry(
        width, height, depth
    );

    const material = new THREE.MeshStandardMaterial({
    color: color,
    metalness: 0.4,
    roughness: 0.35,
    emissive: color,
    emissiveIntensity: 0.08
});

    const building = new THREE.Mesh(
        geometry,
        material
    );

    building.position.set(x, height / 2, z);

    scene.add(building);

    // Contours lumineux du bâtiment

const edges = new THREE.EdgesGeometry(geometry);

const edgeMaterial = new THREE.LineBasicMaterial({
    color: 0x29ff98,
    transparent: true,
    opacity: 0.45
});

const outline = new THREE.LineSegments(
    edges,
    edgeMaterial
);

building.add(outline);

// Ajout des fenêtres
createWindows(building, width, height, depth);

return building;}
// Palette architecturale de NightPulse

const buildingColors = [
    0x1e3028,
    0x263b32,
    0x334940,
    0x283630,
    0x3d5148
];

// ==========================================
// 2. Construction du quartier
// ==========================================

// Construction du quartier

for (let x = -25; x <= 25; x += 5) {
    for (let z = -25; z <= 25; z += 5) {
        if (x === 0 && z === 0) continue;
        if (x === -10 && z === 10) continue;
        if (x === 10 && z === -10) continue;
        if (x === -20 && z === -20) continue;
        if (x === 20 && z === 20) continue;
        if (x === -20 && z === 20) continue;
        if (x === 20 && z === -20) continue;
        let height;

if (Math.abs(x) <= 5 && Math.abs(z) <= 5) {
    // Centre technologique
    height = 10 + Math.random() * 5;

} else if (x > 10) {
    // Quartier commercial
    height = 6 + Math.random() * 6;

} else {
    // Quartier résidentiel
    height = 2 + Math.random() * 4;
}

        const color = buildingColors[
            Math.floor(Math.random() * buildingColors.length)
        ];

        const width = 2 + Math.random() * 1.5;
const depth = 2 + Math.random() * 1.5;

createBuilding(x, z, width, height, depth, color);
    }
}

// Tour centrale CivCore

const coreTower = createBuilding(
    0, 0, 3.6, 16, 3.6, 0x263b32
);

coreTower.name = "CivCore";
// Antenne de communication

const antennaGeometry = new THREE.CylinderGeometry(
    0.06, 0.12, 3, 12
);

const antennaMaterial = new THREE.MeshBasicMaterial({
    color: 0x29ff98
});

const antenna = new THREE.Mesh(
    antennaGeometry,
    antennaMaterial
);

antenna.position.y = 9.5;

coreTower.add(antenna);
// Anneau énergétique

const ringGeometry = new THREE.TorusGeometry(
    2.7, 0.045, 12, 80
);

const ringMaterial = new THREE.MeshBasicMaterial({
    color: 0x29ff98
});

const coreRing = new THREE.Mesh(
    ringGeometry,
    ringMaterial
);

coreRing.rotation.x = Math.PI / 2;

coreRing.position.y = 7.5;

coreTower.add(coreRing);
// ==========================================
// 3. Création du sol
// ==========================================

const groundGeometry = new THREE.PlaneGeometry(60, 60);

const groundMaterial = new THREE.MeshStandardMaterial({
    color: 0x1e3028
});

const ground = new THREE.Mesh(
    groundGeometry,
    groundMaterial
);

ground.rotation.x = -Math.PI / 2;

scene.add(ground);

// Littoral : plage de sable et océan au sud de la ville (spots de surf)
const COAST = {
    sand: { night: 0x2c2a20, day: 0xe9d7a6 },
    sea: { night: 0x0b2a3c, day: 0x3d9fd6 }
};

const sand = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 8),
    new THREE.MeshStandardMaterial({ color: COAST.sand.night, roughness: 1 })
);
sand.rotation.x = -Math.PI / 2;
sand.position.set(0, -0.01, 34);
scene.add(sand);

const sea = new THREE.Mesh(
    new THREE.PlaneGeometry(600, 400),
    new THREE.MeshStandardMaterial({ color: COAST.sea.night, roughness: 0.35, metalness: 0.15 })
);
sea.rotation.x = -Math.PI / 2;
sea.position.set(0, -0.06, 238);
scene.add(sea);

// Générateur de routes

function createRoad(x, z, width, length) {

    const geometry = new THREE.PlaneGeometry(
        width, length
    );

    const material = new THREE.MeshStandardMaterial({
        color: 0x0f1814,
        roughness: 0.95,
        metalness: 0.0
    });

    const road = new THREE.Mesh(
        geometry,
        material
    );

    road.rotation.x = -Math.PI / 2;

    road.position.set(x, 0.025, z);

    scene.add(road);

    return road;
}

// Réseau routier

for (let i = -27.5; i <= 27.5; i += 5) {

    // Routes verticales
    createRoad(i, 0, 1.8, 60);

    // Routes horizontales
    createRoad(0, i, 60, 1.8);

}

// Marquage routier

// Optimisation des marquages routiers
const markingPositions = [];

for (let i = -27.5; i <= 27.5; i += 5) {

    for (let j = -29; j <= 29; j += 1.5) {

        const isIntersection =
            Math.abs(j - (
                Math.round((j - 2.5) / 5) * 5 + 2.5
            )) < 1.2;

        if (isIntersection) continue;

        markingPositions.push({
            x: i,
            z: j,
            horizontal: false
        });

        markingPositions.push({
            x: j,
            z: i,
            horizontal: true
        });
    }
}

const markingGeometry =
    new THREE.PlaneGeometry(0.06, 0.6);

const markingMaterial =
    new THREE.MeshBasicMaterial({
        color: 0xa2ada8
    });

const roadMarkings = new THREE.InstancedMesh(
    markingGeometry,
    markingMaterial,
    markingPositions.length
);

const markingDummy = new THREE.Object3D();

markingPositions.forEach((marking, index) => {

    markingDummy.position.set(
        marking.x, 0.04, marking.z
    );

    markingDummy.rotation.set(-Math.PI / 2, 0, 0);

    if (marking.horizontal) {
        markingDummy.rotateZ(Math.PI / 2);
    }

    markingDummy.updateMatrix();

    roadMarkings.setMatrixAt(
        index,
        markingDummy.matrix
    );
});

roadMarkings.instanceMatrix.needsUpdate = true;

scene.add(roadMarkings);
// Passages piétons

// Optimisation des passages piétons

const crossingGeometry =
    new THREE.PlaneGeometry(0.12, 0.35);

const crossingMaterial =
    new THREE.MeshBasicMaterial({
        color: 0xd1d9d6
    });

const crossings = new THREE.InstancedMesh(
    crossingGeometry,
    crossingMaterial,
    720
);

const crossingDummy = new THREE.Object3D();

crossingDummy.rotation.x = -Math.PI / 2;

let crossingIndex = 0;

for (let x = -27.5; x <= 27.5; x += 5) {

    for (let z = -27.5; z <= 27.5; z += 5) {

        for (let stripe = -2; stripe <= 2; stripe++) {

            crossingDummy.position.set(
                x + stripe * 0.28,
                0.045,
                z + 1.2
            );

            crossingDummy.updateMatrix();

            crossings.setMatrixAt(
                crossingIndex,
                crossingDummy.matrix
            );

            crossingIndex++;
        }
    }
}

crossings.instanceMatrix.needsUpdate = true;

scene.add(crossings);
// Création de la première voiture

const car = new THREE.Group();

// Carrosserie
const carBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.22, 0.65),
    new THREE.MeshBasicMaterial({
        color: 0x29ff98
    })
);

carBody.position.y = 0.18;

car.add(carBody);

// Toit
const carRoof = new THREE.Mesh(
    new THREE.BoxGeometry(0.26, 0.15, 0.32),
    new THREE.MeshBasicMaterial({
        color: 0xa2ada8
    })
);

carRoof.position.y = 0.35;

car.add(carRoof);

// Position de la voiture
car.position.set(-7.1, 0.04, -12);

scene.add(car);
// Liste des véhicules

const vehicles = [
    {
        mesh: car,
        axis: 'z',
        speed: 1.8
    }
];

// Génération du trafic

for (let i = -7.5; i <= 7.5; i += 5) {

    // Voiture verticale
    const verticalCar = car.clone();

    verticalCar.position.set(
        i + 0.4, 0.04, Math.random() * 58 - 29
    );

    scene.add(verticalCar);

    vehicles.push({
        mesh: verticalCar,
        axis: 'z',
        speed: 1 + Math.random()
    });

    // Voiture horizontale
    const horizontalCar = car.clone();

    horizontalCar.rotation.y = Math.PI / 2;

    horizontalCar.position.set(
        Math.random() * 28 - 14, 0.04, i - 0.4
    );

    scene.add(horizontalCar);

    vehicles.push({
        mesh: horizontalCar,
        axis: 'x',
        speed: 1 + Math.random()
    });
}

const trafficClock = new THREE.Clock();

// Optimisation des véhicules
const MAX_VEHICLES = 480;

const carBodies = new THREE.InstancedMesh(
    carBody.geometry,
    carBody.material,
    MAX_VEHICLES
);

const carRoofs = new THREE.InstancedMesh(
    carRoof.geometry,
    carRoof.material,
    MAX_VEHICLES
);

carBodies.count = 0;
carRoofs.count = 0;

carBodies.instanceMatrix.setUsage(
    THREE.DynamicDrawUsage
);

carRoofs.instanceMatrix.setUsage(
    THREE.DynamicDrawUsage
);

carBodies.frustumCulled = false;
carRoofs.frustumCulled = false;

scene.add(carBodies);
scene.add(carRoofs);

const vehicleDummy = new THREE.Object3D();

function renderVehicles() {

    carBodies.count = vehicles.length;
    carRoofs.count = vehicles.length;

    vehicles.forEach((vehicle, index) => {

        const mesh = vehicle.mesh;

        mesh.visible = false;

        vehicleDummy.position.copy(mesh.position);
        vehicleDummy.rotation.copy(mesh.rotation);

        // Corps du véhicule
        vehicleDummy.position.y = mesh.position.y + 0.18;
        vehicleDummy.updateMatrix();

        carBodies.setMatrixAt(
            index,
            vehicleDummy.matrix
        );

        // Toit du véhicule
        vehicleDummy.position.y = mesh.position.y + 0.35;
        vehicleDummy.updateMatrix();

        carRoofs.setMatrixAt(
            index,
            vehicleDummy.matrix
        );
    });

    carBodies.instanceMatrix.needsUpdate = true;
    carRoofs.instanceMatrix.needsUpdate = true;
}
// Gestion dynamique des véhicules

function updateTraffic() {

    const mobility = devices.find(
        device => device.type === "mobility"
    );

    const carsPerLane =
        scenarioState.active === "traffic" ? 10 : 4;

    const targetCount = carsPerLane * 48;
    const speed = mobility.data.averageSpeed / 20;

    mobility.data.vehicleCount = targetCount;

    if (vehicles.length === targetCount) {
        vehicles.forEach(vehicle => {
            vehicle.speed = speed;
        });
        return;
    }

    // Supprimer les anciens véhicules
    vehicles.forEach(vehicle => {
        scene.remove(vehicle.mesh);
    });

    vehicles.length = 0;

    // Routes à double sens
    for (let road = -27.5; road <= 27.5; road += 5) {

        for (const axis of ["x", "z"]) {

            for (const direction of [1, -1]) {

                for (let i = 0; i < carsPerLane; i++) {

                    const newCar = car.clone();

                    const position =
                        -30 + (i + 0.5) * (60 / carsPerLane);

                    if (axis === "z") {

                        newCar.position.set(
                            road + 0.4 * direction,
                            0.04,
                            position
                        );

                        newCar.rotation.y =
                            direction === 1 ? 0 : Math.PI;

                    } else {

                        newCar.position.set(
                            position,
                            0.04,
                            road - 0.4 * direction
                        );

                        newCar.rotation.y =
                            direction === 1
                                ? Math.PI / 2
                                : -Math.PI / 2;
                    }

                    scene.add(newCar);

                    vehicles.push({
                        mesh: newCar,
                        axis: axis,
                        direction: direction,
                        speed: speed
                    });
                }
            }
        }
    }
}
const sensorSignals = [];
const pulseNodes = [];

// Générateur de capteurs CivNode

function createPulseNode(device) {

    const node = new THREE.Group();

    // Base du capteur
    const base = new THREE.Mesh(
        new THREE.BoxGeometry(0.5, 0.2, 0.5),
        new THREE.MeshStandardMaterial({
            color: 0x334940
        })
    );

    base.position.y = 0.1;
    node.add(base);

    // Support
    const pole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.04, 1.5, 12),
        new THREE.MeshStandardMaterial({
            color: 0xa2ada8
        })
    );

    pole.position.y = 0.95;
    node.add(pole);

    // Capteur lumineux
    const sensor = new THREE.Mesh(
        new THREE.SphereGeometry(0.2, 16, 16),
        new THREE.MeshBasicMaterial({
           color: device.color
        })
    );

    sensor.position.y = 1.8;
    node.add(sensor);

    // Signal de communication

const signal = new THREE.Mesh(
    new THREE.RingGeometry(0.3, 0.35, 48),

    new THREE.MeshBasicMaterial({
        color: device.color,
        transparent: true,
        opacity: 1,
        side: THREE.DoubleSide,
        depthWrite: false
    })
);

signal.rotation.x = -Math.PI / 2;

signal.position.y = 1.8;

node.add(signal);

sensorSignals.push(signal);

    // Position dans la ville
    node.position.set(
        device.position.x,
        0.1,
        device.position.z
    );

    node.userData = device;

    scene.add(node);

    return node;
}
devices.forEach(device => {

    const node = createPulseNode(device);

    // Bouée flottante sous les capteurs CivNode Océan
    if (device.type === "coastal") {
        const buoy = new THREE.Mesh(
            new THREE.CylinderGeometry(0.45, 0.55, 0.5, 20),
            new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.6 })
        );
        buoy.position.y = 0.05;
        node.add(buoy);
    }

    pulseNodes.push(node);

});

// Configuration des mesures

const measurementLabels = {

    temperature: ["Température", "°C"],
    humidity: ["Humidité", "%"],
    airQuality: ["Qualité de l'air", "/100"],

    vehicleCount: ["Véhicules", ""],
    trafficDensity: ["Densité du trafic", "%"],
    averageSpeed: ["Vitesse moyenne", "km/h"],

    consumption: ["Consommation", "kW"],
    efficiency: ["Efficacité", "%"],
    streetlights: ["Lampadaires", ""],

    smoke: ["Fumée", ""],
    riskLevel: ["Niveau de risque", "/100"],

    waterLeak: ["Fuite d'eau", ""],
    vibration: ["Vibration", ""],
    waterPressure: ["Pression d'eau", "bar"],

    waterTemp: ["Température de l'eau", "°C"],
    swell: ["Houle", "m"],
    surfers: ["Surfeurs à l'eau", ""],
    ecoli: ["E. coli", "UFC/100 mL"],
    enterococci: ["Entérocoques", "UFC/100 mL"],
    hydrocarbons: ["Hydrocarbures", ""]

};

let currentDevice = null;

// Affichage du jumeau numérique

function showDevicePanel(device) {

    currentDevice = device;
    const panel = document.getElementById('device-panel');

    document.getElementById('device-name').textContent =
        device.name;

    document.getElementById('device-location').textContent =
        device.id + " • " + device.location;

    document.getElementById('device-status').textContent =
        device.status === "online"
            ? "● En ligne"
            : "● Hors ligne";

    const source = document.getElementById('device-source');
    source.replaceChildren();
    if (device.live && liveWeather.ok) {
        source.className = 'device-source live';
        source.textContent = '● Donnée réelle · ' + liveWeather.city +
            ' · ' + minutesAgo(liveWeather.updatedAt);
    } else {
        source.className = 'device-source';
        source.textContent = 'Donnée simulée';
    }

    document.getElementById('device-battery').textContent =
        "Batterie : " + device.battery + "%";

    document.getElementById('device-connection').textContent =
        "Connexion : " + device.connection;
    // Affichage dynamique des mesures

const dataContainer = document.getElementById('device-data');

dataContainer.replaceChildren();

Object.entries(device.data).forEach(([key, value]) => {

    const [label, unit] =
        measurementLabels[key] || [key, ""];

    const card = document.createElement('div');

    card.className = 'device-measurement';

    const title = document.createElement('p');

    title.textContent = label;

    const measurement = document.createElement('h3');

    if (typeof value === 'boolean') {

        measurement.textContent =
            value ? "Détectée" : "Non détectée";

    } else {

        measurement.textContent = `${value} ${unit}`;

    }

    measurement.style.color =
        '#' + device.color.toString(16).padStart(6, '0');

    card.append(title, measurement);

    dataContainer.appendChild(card);

});
    panel.classList.remove('hidden');
}
// Fermeture du panneau

document.getElementById('close-device-panel')
    .addEventListener('click', () => {

        document.getElementById('device-panel')
            .classList.add('hidden');

    });
// Interaction avec les capteurs

const raycaster = new THREE.Raycaster();

const pointer = new THREE.Vector2();
renderer.domElement.addEventListener('click', (event) => {

    const rect = renderer.domElement.getBoundingClientRect();

    pointer.x =
        ((event.clientX - rect.left) / rect.width) * 2 - 1;

    pointer.y =
        -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);

    const intersections = raycaster.intersectObjects(
        pulseNodes,
        true
    );

    if (intersections.length > 0) {

        let selectedNode = intersections[0].object;

        while (selectedNode && !selectedNode.userData.id) {

            selectedNode = selectedNode.parent;
        }

        if (selectedNode) {

            showDevicePanel(selectedNode.userData);
            
               
    
            
        }
    }
});
// ==========================================
// 4. Grille futuriste
// ==========================================

// Générateur d'arbres

function createTree(x, z) {

    const tree = new THREE.Group();

    // Tronc
    const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.09, 0.6, 8),
        new THREE.MeshStandardMaterial({
            color: 0x604838
        })
    );

    trunk.position.y = 0.3;

    tree.add(trunk);

    // Feuillage
    const leaves = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.38, 1),
        new THREE.MeshStandardMaterial({
            color: 0x169b62,
            emissive: 0x06452c,
            emissiveIntensity: 0.4,
            roughness: 0.8
        })
    );

    leaves.position.y = 0.85;

    tree.add(leaves);

    tree.position.set(x, 0.1, z);

    scene.add(tree);

    return tree;
} 
// Générateur de parcs

function createPark(x, z) {

    const park = new THREE.Mesh(
        new THREE.BoxGeometry(3.2, 0.1, 3.2),
        new THREE.MeshStandardMaterial({
            color: 0x123e30,
            roughness: 0.9
        })
    );

    park.position.set(x, 0.05, z);

    scene.add(park);

    // Plantation des arbres

    for (let dx = -1; dx <= 1; dx++) {

        for (let dz = -1; dz <= 1; dz++) {

            if (dx === 0 || dz === 0) continue;

            createTree(x + dx, z + dz);
        }
    }

    // Fontaine centrale

    const fountain = new THREE.Mesh(
        new THREE.CylinderGeometry(0.45, 0.5, 0.15, 32),
        new THREE.MeshBasicMaterial({
            color: 0x29ff98
        })
    );

    fountain.position.set(x, 0.175, z);

    scene.add(fountain);
}

// Création des deux parcs

createPark(-10, 10);
createPark(10, -10);

createPark(-20, -20);
createPark(20, 20);
createPark(-20, 20);
createPark(20, -20);

// Générateur de lampadaires

// Optimisation des lampadaires

const poleGeometry =
    new THREE.CylinderGeometry(0.035, 0.05, 1.4, 8);

const poleMaterial =
    new THREE.MeshStandardMaterial({
        color: 0xa2ada8,
        metalness: 0.5
    });

const bulbGeometry =
    new THREE.SphereGeometry(0.12, 12, 12);

const bulbMaterial =
    new THREE.MeshBasicMaterial({
        color: 0xecfff7
    });

const streetPoles = new THREE.InstancedMesh(
    poleGeometry,
    poleMaterial,
    144
);

const streetBulbs = new THREE.InstancedMesh(
    bulbGeometry,
    bulbMaterial,
    144
);

const lampDummy = new THREE.Object3D();

let lampIndex = 0;

for (let x = -27.5; x <= 27.5; x += 5) {

    for (let z = -27.5; z <= 27.5; z += 5) {

        // Poteau
        lampDummy.position.set(
            x + 0.95,
            0.7,
            z + 0.95
        );

        lampDummy.updateMatrix();

        streetPoles.setMatrixAt(
            lampIndex,
            lampDummy.matrix
        );

        // Ampoule
        lampDummy.position.y = 1.45;

        lampDummy.updateMatrix();

        streetBulbs.setMatrixAt(
            lampIndex,
            lampDummy.matrix
        );

        lampIndex++;
    }
}

streetPoles.instanceMatrix.needsUpdate = true;
streetBulbs.instanceMatrix.needsUpdate = true;

scene.add(streetPoles);
scene.add(streetBulbs);
// Feux de circulation intelligents

const trafficLightGeometry =
    new THREE.SphereGeometry(0.13, 8, 8);

const trafficLightMaterial =
    new THREE.MeshBasicMaterial({
        color: 0xffffff
    });

const trafficLights = new THREE.InstancedMesh(
    trafficLightGeometry,
    trafficLightMaterial,
    288
);

const trafficLightDummy = new THREE.Object3D();

let lightIndex = 0;

for (let x = -27.5; x <= 27.5; x += 5) {

    for (let z = -27.5; z <= 27.5; z += 5) {

        trafficLightDummy.position.set(
            x + 1.1, 1.2, z - 1.1
        );

        trafficLightDummy.updateMatrix();

        trafficLights.setMatrixAt(
            lightIndex, trafficLightDummy.matrix
        );

        trafficLights.setColorAt(
            lightIndex++, new THREE.Color(0x00ff66)
        );

        trafficLightDummy.position.set(
            x - 1.1, 1.2, z + 1.1
        );

        trafficLightDummy.updateMatrix();

        trafficLights.setMatrixAt(
            lightIndex, trafficLightDummy.matrix
        );

        trafficLights.setColorAt(
            lightIndex++, new THREE.Color(0xff3344)
        );
    }
}

trafficLights.instanceMatrix.needsUpdate = true;
trafficLights.instanceColor.needsUpdate = true;

scene.add(trafficLights);
// Gestion des feux de circulation

let greenAxis = "z";

const greenLight = new THREE.Color(0x00ff66);
const redLight = new THREE.Color(0xff3344);

function updateTrafficLights() {

    greenAxis = greenAxis === "z" ? "x" : "z";

    for (let i = 0; i < 288; i += 2) {

        trafficLights.setColorAt(
            i,
            greenAxis === "z" ? greenLight : redLight
        );

        trafficLights.setColorAt(
            i + 1,
            greenAxis === "x" ? greenLight : redLight
        );
    }

    trafficLights.instanceColor.needsUpdate = true;
}

setInterval(updateTrafficLights, 8000);
const grid = new THREE.GridHelper(60, 60, 0x29ff98, 0x2d4239);
grid.position.y = 0.01;

scene.add(grid);

// ==========================================
// 5. Éclairage
// ==========================================

const ambientLight = new THREE.AmbientLight(
    0xffffff,
    1.5
);

scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(
    0x29ff98,
    3
);

directionalLight.position.set(10, 20, 10);

scene.add(directionalLight);

// ==========================================
// 6. Adaptation à la taille de l'écran
// ==========================================

const resizeObserver = new ResizeObserver(() => {

    const width = container.clientWidth;
    const height = container.clientHeight;

    if (width === 0 || height === 0) return;

    camera.aspect = width / height;

    camera.updateProjectionMatrix();

    renderer.setSize(width, height);

});

resizeObserver.observe(container);

// ==========================================
// 7. Animation et rendu
// ==========================================

// Animation et rendu

container.style.position = "relative";

// Zones de pollution atmosphérique

const pollutionZones = devices
    .filter(d => d.type === "environment")
    .slice(0, 3)
    .map(d => ({
        x: d.position.x,
        z: d.position.z
    }));

const pollutionClouds = [];

pollutionZones.forEach(zone => {

    const positions = [];

    for (let i = 0; i < 350; i++) {
        positions.push(
            (Math.random() - 0.5) * 10,
            16 + Math.random() * 5,
            (Math.random() - 0.5) * 10
        );
    }

    const geometry = new THREE.BufferGeometry();

    geometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(positions, 3)
    );

    const material = new THREE.PointsMaterial({
    color: 0x96734b,
    size: 1.5,
    transparent: true,
    opacity: 0.12,
    depthWrite: false
});
    const cloud = new THREE.Points(geometry, material);

    cloud.position.set(zone.x, 0, zone.z);
    cloud.visible = false;

    scene.add(cloud);
    pollutionClouds.push(cloud);
});
// Simulation visuelle de la panne électrique

function updateBlackout() {

    const blackout =
        getVisualScenario() === "blackout";

    // Extinction des fenêtres
    scene.children.forEach(object => {

        if (!object.userData.windows) return;

        if (object.position.x > 0 &&
            object.position.z > 0) {

            object.userData.windows.visible = !blackout;
        }
    });

    // Extinction des lampadaires
    let index = 0;

    for (let x = -27.5; x <= 27.5; x += 5) {

        for (let z = -27.5; z <= 27.5; z += 5) {

            const affected = x > 0 && z > 0;

            streetBulbs.setColorAt(
                index++,
                new THREE.Color(
                    cityIsDay
                        ? (blackout && affected ? 0x8d9893 : 0xc3ccc7)
                        : (blackout && affected ? 0x0b110e : 0xffffff)
                )
            );
        }
    }

    streetBulbs.instanceColor.needsUpdate = true;
}
// Effet de pluie

const rainCount = 2000;
const rainPositions = new Float32Array(rainCount * 3);

for (let i = 0; i < rainCount; i++) {
    rainPositions[i * 3] = Math.random() * 60 - 30;
    rainPositions[i * 3 + 1] = Math.random() * 35;
    rainPositions[i * 3 + 2] = Math.random() * 60 - 30;
}

const rainGeometry = new THREE.BufferGeometry();

rainGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(rainPositions, 3)
);

const rainMaterial = new THREE.PointsMaterial({
    color: 0x93ffcb,
    size: 0.18,
    transparent: true,
    opacity: 0.65
});

const rain = new THREE.Points(
    rainGeometry,
    rainMaterial
);

rain.visible = false;
scene.add(rain);


// Simulation de fuite d'eau

const leakMaterial = new THREE.MeshBasicMaterial({
    color: 0x29ff98,
    transparent: true,
    opacity: 0.45,
    depthWrite: false
});

const waterLeak = new THREE.Mesh(
    new THREE.CircleGeometry(2.5, 48),
    leakMaterial
);

waterLeak.rotation.x = -Math.PI / 2;
waterLeak.position.set(10, 0.2, -10);
waterLeak.visible = false;

scene.add(waterLeak);


// Ambiance écologique

// Fond de la ville selon le thème : nuit (sombre) ou maquette sur table claire
const atmospheres = {
    dark: {
        normal: new THREE.Color(0x0b110e),
        eco: new THREE.Color(0x08251f)
    },
    light: {
        normal: new THREE.Color(0xe7f1ec),
        eco: new THREE.Color(0xd6efe2)
    }
};

const currentAtmosphere = () =>
    atmospheres[
        document.documentElement.dataset.theme === "light" ? "light" : "dark"
    ];



// Contrôle temporel de la ville

function getVisualScenario() {

    const snapshot = getHistoricalSnapshot();

    return snapshot
        ? snapshot.scenario
        : scenarioState.active;

}
let previousVisualScenario = null;
function animate() {
    
    requestAnimationFrame(animate);

    const visualScenario = getVisualScenario();

    if (container.clientWidth === 0 ||
    container.clientHeight === 0) {

    trafficClock.getDelta();

    return;
}

if (visualScenario !== previousVisualScenario) {

    console.log(
        "Scénario visuel :", visualScenario,
        "Scénario réel :", scenarioState.active
    );

    updateBlackout();

    previousVisualScenario = visualScenario;
}

    const delta = Math.min(
        trafficClock.getDelta(), 0.05
    );
// Animation optimisée des véhicules

vehicles.forEach(vehicle => {

    const direction = vehicle.direction ?? 1;
    const axis = vehicle.axis;
    const position = vehicle.mesh.position[axis];

    let movement = vehicle.speed * delta;

    // Respect des feux de circulation

    if (axis !== greenAxis) {

        for (let road = -27.5; road <= 27.5; road += 5) {

            const distance = (road - position) * direction;

            if (distance > 0.9 && distance <= 2.5) {

                movement = Math.max(
                    0,
                    Math.min(movement, distance - 1.2)
                );

                break;
            }
        }
    }

    // Déplacement du véhicule

    vehicle.mesh.position[axis] += movement * direction;

    // Retour à l'entrée de la ville

    if (vehicle.mesh.position[axis] > 30) {
        vehicle.mesh.position[axis] = -30;
    }

    if (vehicle.mesh.position[axis] < -30) {
        vehicle.mesh.position[axis] = 30;
    }

});




    // Animation de CivCore

    coreRing.position.y =
        7.5 + Math.sin(performance.now() * 0.002) * 0.4;
    // Animation des signaux CivNode

const pulse = (performance.now() % 2000) / 2000;

sensorSignals.forEach(signal => {

    const scale = 1 + pulse * 4;

    signal.scale.setScalar(scale);

    signal.material.opacity = 1 - pulse;

});
    renderVehicles();

    // Pollution atmosphérique dynamique

    
    pollutionClouds.forEach((cloud, index) => {

    cloud.visible =visualScenario === "pollution";

    cloud.rotation.y += delta * 0.08;

    cloud.position.y =
        Math.sin(performance.now() * 0.0005 + index)
        * 0.5;
});

    // Animation de la pluie

rain.visible = visualScenario === "rain";

if (rain.visible) {

    const positions = rainGeometry.attributes.position.array;

    for (let i = 0; i < rainCount; i++) {

        positions[i * 3 + 1] -= delta * 18;

        if (positions[i * 3 + 1] < 0) {
            positions[i * 3 + 1] = 35;
        }
    }

    rainGeometry.attributes.position.needsUpdate = true;
}


// Animation de la fuite d'eau

waterLeak.visible = visualScenario === "leak";

if (waterLeak.visible) {

    const scale =
        1.5 + Math.sin(performance.now() * 0.002) * 0.4;

    waterLeak.scale.set(scale, scale, 1);
}


// Ambiance écologique

const ecoActive = visualScenario === "eco";


directionalLight.color.setHex(
    cityIsDay
        ? (ecoActive ? 0xf2fff0 : 0xfff0d9)
        : (ecoActive ? 0x34d399 : 0x29ff98)
);

ground.material.color.setHex(
    cityIsDay
        ? (ecoActive ? 0xcde3c4 : 0xdcd6ca)
        : (ecoActive ? 0x164a35 : 0x1e3028)
);

if (scene.background.isColor) {
    scene.background.lerp(
        ecoActive ? atmospheres.dark.eco : atmospheres.dark.normal,
        0.06
    );
}

    controls.update();
    // Animation des alertes Guardian

pulseNodes.forEach(node => {

    const indicator = node.getObjectByName(
        "guardian-indicator"
    );

    if (!indicator) return;

    const scale = indicator.userData.hasAlert
        ? 1.3 + Math.sin(performance.now() * 0.006) * 0.3
        : 1;

    indicator.scale.setScalar(scale);

});
    renderer.render(scene, camera);

    if (window.civoraCityReady) {
        window.civoraCityReady();
        window.civoraCityReady = null;
    }
}

animate();

// Actualisation du tableau de bord
function updateGuardianVisuals() {

    pulseNodes.forEach(node => {

        const device = node.userData;

        if (!device) return;

        const snapshot = getHistoricalSnapshot();

        const sourceAlerts = snapshot
              ? snapshot.alerts
              : cityState.alerts;

        const alerts = sourceAlerts.filter(
        alert => alert.deviceId === device.id
);

        const isCritical = alerts.some(
            alert => alert.severity === "critical"
        );

        const color = isCritical
            ? 0xf87171
            : alerts.length > 0
                ? 0xfbbf24
                : 0x34d399;

        let indicator = node.getObjectByName(
            "guardian-indicator"
        );

        if (!indicator) {

            const geometry = new THREE.SphereGeometry(
                0.6, 24, 24
            );

            const material = new THREE.MeshBasicMaterial({
                color: color
            });

            indicator = new THREE.Mesh(
                geometry,
                material
            );

            indicator.name = "guardian-indicator";

            indicator.position.set(0, 6, 0);

            node.add(indicator);
        }

        indicator.material.color.setHex(color);

        indicator.userData.hasAlert = alerts.length > 0;

    });
}
function updateDashboard() {

    updateAnalytics();

    updateGuardian();

    updateGuardianVisuals();

    updateNetwork();
    
    document.getElementById('city-health').textContent =
        cityState.health + "%";

    document.getElementById('active-sensors').textContent =
        cityState.activeSensors;

    document.getElementById('energy-level').textContent =
        Math.round(cityState.energy / 250 * 100) + "%";

    document.getElementById('alert-count').textContent =
        String(cityState.alerts.length).padStart(2, '0');

    notifyAlerts(cityState.alerts);

}


// Ouverture d'un capteur depuis une notification
document.addEventListener('civora-open-device', event => {
    const device = devices.find(d => d.id === event.detail.deviceId);
    if (!device) return;
    const cityView = document.getElementById('city-view');
    if (!cityView.offsetParent && window.openNightPulsePage) {
        window.openNightPulsePage('city');
    }
    showDevicePanel(device);
    cityView.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// Données réelles : rafraîchir l'affichage dès qu'elles arrivent
document.addEventListener('civora-live-weather', () => {
    updateDevices();
    analyzeCity();
    updateDashboard();
});

startLiveWeather();

// Première analyse

analyzeCity();
updateDashboard();
recordSnapshot();
updateTimeMachine();

// Actualisation automatique
setInterval(() => {

    updateDevices();

    updateTraffic();

    analyzeCity();

    updateDashboard();

     recordSnapshot();
     updateTimeMachine();

    console.log(
        "Mémoire Civora :",
        cityHistory.length,
        "instantanés"
    );
    const panel = document.getElementById('device-panel');

    if (currentDevice && !panel.classList.contains('hidden')) {
        showDevicePanel(currentDevice);
    }

}, 3000);
// Contrôle des scénarios

document.querySelectorAll('.scenario-btn').forEach(button => {

    button.addEventListener('click', () => {

        const scenario = button.id.replace('scenario-', '');
        clearThresholds();
        activateScenario(scenario);
        updateBlackout();
        document.querySelectorAll('.scenario-btn').forEach(btn => {
            btn.classList.remove('active');
        });

        button.classList.add('active');
        updateTraffic();
        analyzeCity();

        updateDashboard();
        recordSnapshot();
        updateTimeMachine();

        if (currentDevice) {
            const panel = document.getElementById('device-panel');

            if (!panel.classList.contains('hidden')) {
                showDevicePanel(currentDevice);
            }
        }

    });

});
document.getElementById("history-panel")
    .addEventListener("input", updateGuardianVisuals);

document.getElementById("history-panel")
    .addEventListener("click", updateGuardianVisuals);
document.addEventListener(
    "simulate-threshold",
    event => {

        simulateThreshold(event.detail.deviceId);

        updateTraffic();

        analyzeCity();

        updateDashboard();

        recordSnapshot();

        updateTimeMachine();

    }
);
// ==========================================
// Ville de jour (thème clair) : une vraie ville colorée
// Tours de verre au centre, pierre et brique au quartier commercial,
// façades pastel au quartier résidentiel, toits, asphalte, trottoirs,
// pelouses, voitures colorées, ciel bleu et soleil chaud.
// Les capteurs CivNode restent lumineux.
// ==========================================

const DAY = {
    tower:       [0x9cc4de, 0x86b4d4, 0xb4d2e6, 0xa7c0cf, 0xc6d4dd],
    commercial:  [0xe6d3ad, 0xd8bd92, 0xf0e4cb, 0xc97b5a, 0xb9664b, 0xe2c7a3],
    residential: [0xf3c7a1, 0xf6e2b0, 0xcfe4c6, 0xbfd8ea, 0xedbcb3, 0xf6f1e7, 0xdda57f, 0xd9cfe8],
    roofs: {
        tower:       [0x6f7c85, 0x7fae6a, 0x5d676e],
        commercial:  [0x55595d, 0x6a6e72, 0x7fae6a],
        residential: [0xb35e3d, 0xa65236, 0x6a737a, 0xc0714b]
    },
    glass: {
        tower: [0x2f5d7c, 0x3b6f92, 0x26506d, 0x4a7fa3],
        other: [0x5a7890, 0x6c8aa0, 0x4c677d, 0x7d97aa, 0xe9eef1]
    },
    cars: [0xd23a3a, 0xf4f4f4, 0x1f2328, 0x2f6fd1, 0xb8bec4, 0xf2c230, 0x2e8b57, 0xe0e4e8],
    asphalt: 0x474c50,
    pavement: 0xdcd6ca,
    pavementEco: 0xcde3c4,
    lawn: 0x7cbf62,
    leaves: [0x3f9a46, 0x4caf50, 0x5bb85c, 0x37883f],
    water: 0x5cb8e8
};

const tmpColor = new THREE.Color();

// Hasard stable par position (chaque bâtiment garde ses couleurs)
function seeded(x, z, salt = 0) {
    const s = Math.sin(x * 12.9898 + z * 78.233 + salt * 37.719) * 43758.5453;
    return s - Math.floor(s);
}

const pick = (list, r) => list[Math.floor(r * list.length) % list.length];

function districtOf(building) {
    const { x, z } = building.position;
    if (building.name === "CivCore" || (Math.abs(x) <= 5 && Math.abs(z) <= 5)) return "tower";
    if (x > 10) return "commercial";
    return "residential";
}

function rememberMaterial(material) {
    if (material.userData.night) return;
    material.userData.night = {
        color: material.color.getHex(),
        emissive: material.emissiveIntensity,
        metalness: material.metalness,
        roughness: material.roughness
    };
}

function restoreMaterial(material) {
    const n = material.userData.night;
    if (!n) return;
    material.color.setHex(n.color);
    if (n.emissive !== undefined) material.emissiveIntensity = n.emissive;
    if (n.metalness !== undefined) material.metalness = n.metalness;
    if (n.roughness !== undefined) material.roughness = n.roughness;
}

// Ciel bleu en dégradé
const skyTexture = (() => {
    const canvas = document.createElement("canvas");
    canvas.width = 4;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    const g = ctx.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, "#8ccbf0");
    g.addColorStop(0.55, "#cfe9f7");
    g.addColorStop(1, "#f1f7f2");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 4, 256);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
})();

const nightBackground = scene.background;
const dayFog = new THREE.Fog(0xdcecf4, 120, 260);

// Lumière du ciel (uniquement de jour)
const skyLight = new THREE.HemisphereLight(0xcfe8ff, 0xd8ccb2, 0.9);
skyLight.visible = false;
scene.add(skyLight);

function dressBuilding(building, day) {
    const m = building.material;
    rememberMaterial(m);
    const district = districtOf(building);
    const { x, z } = building.position;
    const { width, height, depth } = building.geometry.parameters;

    if (day) {
        m.color.setHex(pick(DAY[district], seeded(x, z, 1)));
        m.emissiveIntensity = 0;
        m.metalness = district === "tower" ? 0.35 : 0.02;
        m.roughness = district === "tower" ? 0.35 : 0.85;
    } else {
        restoreMaterial(m);
    }

    // Contours : très discrets de jour
    building.children.forEach(child => {
        if (child.isLineSegments) {
            child.material.color.setHex(day ? 0x3b4a44 : 0x29ff98);
            child.material.opacity = day ? 0.12 : 0.45;
        }
    });

    // Toit
    if (!building.userData.roof) {
        const roof = new THREE.Mesh(
            new THREE.BoxGeometry(width * 1.04, 0.22, depth * 1.04),
            new THREE.MeshStandardMaterial({ roughness: 0.9 })
        );
        roof.position.y = height / 2 + 0.11;
        building.add(roof);
        building.userData.roof = roof;
    }
    const roof = building.userData.roof;
    roof.visible = day;
    if (day) roof.material.color.setHex(pick(DAY.roofs[district], seeded(x, z, 2)));

    // Fenêtres : verre sans lumière
    const windows = building.userData.windows;
    if (windows?.instanceColor) {
        windows.userData.nightColors ??= windows.instanceColor.array.slice();
        if (day) {
            const glass = district === "tower" ? DAY.glass.tower : DAY.glass.other;
            for (let i = 0; i < windows.count; i++) {
                windows.setColorAt(i, tmpColor.setHex(pick(glass, seeded(x + i, z, 3))));
            }
        } else {
            windows.instanceColor.array.set(windows.userData.nightColors);
        }
        windows.instanceColor.needsUpdate = true;
    }
}

function applyCityTheme() {

    const day = document.documentElement.dataset.theme === "light";
    cityIsDay = day;

    scene.traverse(object => {

        if (object.userData.windows && object.material) {
            dressBuilding(object, day);
            return;
        }

        if (!object.isMesh || !object.material) return;
        const m = object.material;
        const night = m.userData.night?.color ?? m.color?.getHex();

        // Routes : asphalte
        if (m.isMeshStandardMaterial && night === 0x0f1814) {
            rememberMaterial(m);
            if (day) m.color.setHex(DAY.asphalt); else restoreMaterial(m);
        }

        // Parcs : pelouse
        if (m.isMeshStandardMaterial && night === 0x123e30) {
            rememberMaterial(m);
            if (day) m.color.setHex(DAY.lawn); else restoreMaterial(m);
        }

        // Arbres : feuillage naturel
        if (m.isMeshStandardMaterial && night === 0x169b62) {
            rememberMaterial(m);
            if (day) {
                const p = object.getWorldPosition(new THREE.Vector3());
                m.color.setHex(pick(DAY.leaves, seeded(p.x, p.z, 4)));
                m.emissiveIntensity = 0;
            } else {
                restoreMaterial(m);
            }
        }

        // Fontaines : eau bleue
        if (m.isMeshBasicMaterial && night === 0x29ff98 &&
            object.geometry?.parameters?.radiusTop === 0.45) {
            rememberMaterial(m);
            if (day) m.color.setHex(DAY.water); else restoreMaterial(m);
        }
    });

    // Plage et océan
    sand.material.color.setHex(day ? COAST.sand.day : COAST.sand.night);
    sea.material.color.setHex(day ? COAST.sea.day : COAST.sea.night);

    // Marquages et passages piétons
    markingMaterial.color.setHex(day ? 0xffffff : 0xa2ada8);
    crossingMaterial.color.setHex(day ? 0xffffff : 0xd1d9d6);

    // Voitures colorées
    if (!carBodies.userData.dayReady) {
        for (let i = 0; i < MAX_VEHICLES; i++) carBodies.setColorAt(i, tmpColor.setHex(0xffffff));
        carBodies.userData.dayReady = true;
        carBodies.material.needsUpdate = true;
    }
    carBody.material.color.setHex(day ? 0xffffff : 0x29ff98);
    carRoof.material.color.setHex(day ? 0x2a3138 : 0xa2ada8);
    for (let i = 0; i < MAX_VEHICLES; i++) {
        carBodies.setColorAt(i, tmpColor.setHex(day ? pick(DAY.cars, seeded(i, 7, 5)) : 0xffffff));
    }
    carBodies.instanceColor.needsUpdate = true;

    // Ciel, brume et lumière
    scene.background = day ? skyTexture : nightBackground;
    scene.fog = day ? dayFog : null;
    skyLight.visible = day;
    ambientLight.intensity = day ? 0.55 : 1.5;
    directionalLight.intensity = day ? 2.6 : 3;
    directionalLight.position.set(day ? 22 : 10, day ? 34 : 20, day ? 6 : 10);

    rainMaterial.color.setHex(day ? 0x3f7fa6 : 0x93ffcb);
    rainMaterial.opacity = day ? 0.55 : 0.65;

    updateBlackout();
}

document.addEventListener("civora-theme-change", applyCityTheme);
applyCityTheme();


function applyNightPulseSettings() {

    const ratios = {
        low: 0.65,
        medium: 1,
        high: Math.min(
            Math.max(window.devicePixelRatio, 1.5),
            2
        )
    };

    renderer.setPixelRatio(
        ratios[settings.quality] ?? 1
    );

}

document.addEventListener(
    "nightpulse-settings-change",
    applyNightPulseSettings
);

applyNightPulseSettings();
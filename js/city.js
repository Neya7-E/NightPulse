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

<<<<<<< HEAD
scene.background = new THREE.Color(0x0b110e);
=======
scene.background = new THREE.Color(0x050914);
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6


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
<<<<<<< HEAD
        0x29ff98,
        0x73f6b7,
        0xffe4a3,
        0x2b3d35
=======
        0x00D9FF,
        0x8B5CF6,
        0xFFE4A3,
        0x203047
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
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
<<<<<<< HEAD
    color: 0x29ff98,
=======
    color: 0x00D9FF,
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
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
<<<<<<< HEAD
    0x1e3028,
    0x263b32,
    0x334940,
    0x283630,
    0x3d5148
=======
    0x101F38,
    0x172B45,
    0x263B55,
    0x25203F,
    0x34495E
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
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

// Tour centrale PulseCore

const coreTower = createBuilding(
<<<<<<< HEAD
    0, 0, 3.6, 16, 3.6, 0x263b32
=======
    0, 0, 3.6, 16, 3.6, 0x172B45
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
);

coreTower.name = "PulseCore";
// Antenne de communication

const antennaGeometry = new THREE.CylinderGeometry(
    0.06, 0.12, 3, 12
);

const antennaMaterial = new THREE.MeshBasicMaterial({
<<<<<<< HEAD
    color: 0x29ff98
=======
    color: 0x00D9FF
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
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
<<<<<<< HEAD
    color: 0x29ff98
=======
    color: 0x00D9FF
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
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
<<<<<<< HEAD
    color: 0x1e3028
=======
    color: 0x101F38
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
});

const ground = new THREE.Mesh(
    groundGeometry,
    groundMaterial
);

ground.rotation.x = -Math.PI / 2;

scene.add(ground);

// Générateur de routes

function createRoad(x, z, width, length) {

    const geometry = new THREE.PlaneGeometry(
        width, length
    );

    const material = new THREE.MeshStandardMaterial({
<<<<<<< HEAD
        color: 0x0f1814,
=======
        color: 0x080F1C,
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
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
<<<<<<< HEAD
        color: 0xa2ada8
=======
        color: 0x8294AD
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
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
<<<<<<< HEAD
        color: 0xd1d9d6
=======
        color: 0xB8C7D9
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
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
<<<<<<< HEAD
        color: 0x29ff98
=======
        color: 0x00D9FF
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
    })
);

carBody.position.y = 0.18;

car.add(carBody);

// Toit
const carRoof = new THREE.Mesh(
    new THREE.BoxGeometry(0.26, 0.15, 0.32),
    new THREE.MeshBasicMaterial({
<<<<<<< HEAD
        color: 0xa2ada8
=======
        color: 0x8294AD
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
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

// Générateur de capteurs PulseNode

function createPulseNode(device) {

    const node = new THREE.Group();

    // Base du capteur
    const base = new THREE.Mesh(
        new THREE.BoxGeometry(0.5, 0.2, 0.5),
        new THREE.MeshStandardMaterial({
<<<<<<< HEAD
            color: 0x334940
=======
            color: 0x263B55
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
        })
    );

    base.position.y = 0.1;
    node.add(base);

    // Support
    const pole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.04, 1.5, 12),
        new THREE.MeshStandardMaterial({
<<<<<<< HEAD
            color: 0xa2ada8
=======
            color: 0x8294AD
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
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

    consumption: ["Consommation", ""],
    efficiency: ["Efficacité", "%"],
    streetlights: ["Lampadaires", ""],

    smoke: ["Fumée", ""],
    riskLevel: ["Niveau de risque", "/100"],

    waterLeak: ["Fuite d'eau", ""],
    vibration: ["Vibration", ""],
    waterPressure: ["Pression d'eau", "bar"]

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
<<<<<<< HEAD
            color: 0x169b62,
            emissive: 0x06452c,
=======
            color: 0x169B62,
            emissive: 0x06452C,
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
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
<<<<<<< HEAD
            color: 0x123e30,
=======
            color: 0x123E30,
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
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
<<<<<<< HEAD
            color: 0x29ff98
=======
            color: 0x00D9FF
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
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
<<<<<<< HEAD
        color: 0xa2ada8,
=======
        color: 0x8294AD,
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
        metalness: 0.5
    });

const bulbGeometry =
    new THREE.SphereGeometry(0.12, 12, 12);

const bulbMaterial =
    new THREE.MeshBasicMaterial({
<<<<<<< HEAD
        color: 0xecfff7
=======
        color: 0xB5F5FF
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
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
<<<<<<< HEAD
            lightIndex++, new THREE.Color(0x00ff66)
=======
            lightIndex++, new THREE.Color(0x00FF66)
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
        );

        trafficLightDummy.position.set(
            x - 1.1, 1.2, z + 1.1
        );

        trafficLightDummy.updateMatrix();

        trafficLights.setMatrixAt(
            lightIndex, trafficLightDummy.matrix
        );

        trafficLights.setColorAt(
<<<<<<< HEAD
            lightIndex++, new THREE.Color(0xff3344)
=======
            lightIndex++, new THREE.Color(0xFF3344)
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
        );
    }
}

trafficLights.instanceMatrix.needsUpdate = true;
trafficLights.instanceColor.needsUpdate = true;

scene.add(trafficLights);
// Gestion des feux de circulation

let greenAxis = "z";

<<<<<<< HEAD
const greenLight = new THREE.Color(0x00ff66);
const redLight = new THREE.Color(0xff3344);
=======
const greenLight = new THREE.Color(0x00FF66);
const redLight = new THREE.Color(0xFF3344);
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6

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
<<<<<<< HEAD
const grid = new THREE.GridHelper(60, 60, 0x29ff98, 0x2d4239);
=======
const grid = new THREE.GridHelper(60, 60, 0x00D9FF, 0x20384D);
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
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
<<<<<<< HEAD
    0x29ff98,
=======
    0x00D9FF,
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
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

// Compteur de performance
let frameCount = 0;
let lastFPSUpdate = performance.now();

const fpsDisplay = document.createElement("div");

fpsDisplay.style.cssText = `
    position: absolute;
    top: 10px;
    left: 10px;
    padding: 8px 12px;
<<<<<<< HEAD
    background: rgba(11, 17, 14, 0.8);
    color: #29ff98;
    border: 1px solid #29ff98;
=======
    background: rgba(5, 9, 20, 0.8);
    color: #00D9FF;
    border: 1px solid #00D9FF;
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
    border-radius: 8px;
    font-size: 13px;
    z-index: 5;
    pointer-events: none;
`;

container.style.position = "relative";
container.appendChild(fpsDisplay);

fpsDisplay.textContent = "FPS : --";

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
<<<<<<< HEAD
    color: 0x96734b,
=======
    color: 0x96734B,
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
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
                    blackout && affected
<<<<<<< HEAD
                    ? 0x0b110e
=======
                    ? 0x050914
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
                    : 0xffffff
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
<<<<<<< HEAD
    color: 0x93ffcb,
=======
    color: 0x80CFFF,
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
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
<<<<<<< HEAD
    color: 0x29ff98,
=======
    color: 0x0099FF,
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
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

<<<<<<< HEAD
const normalAtmosphere = new THREE.Color(0x0b110e);
const ecoAtmosphere = new THREE.Color(0x08251f);
=======
const normalAtmosphere = new THREE.Color(0x050914);
const ecoAtmosphere = new THREE.Color(0x08251F);
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6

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

    frameCount++;

const now = performance.now();

if (now - lastFPSUpdate >= 1000) {

    const fps = Math.round(
        frameCount * 1000 / (now - lastFPSUpdate)
    );

    fpsDisplay.textContent = `FPS : ${fps}`;

    fpsDisplay.style.color =
<<<<<<< HEAD
        fps >= 50 ? "#34d399" :
        fps >= 30 ? "#fbbf24" :
        "#f87171";
=======
        fps >= 50 ? "#34D399" :
        fps >= 30 ? "#FBBF24" :
        "#F87171";
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6

    frameCount = 0;
    lastFPSUpdate = now;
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




    // Animation de PulseCore

    coreRing.position.y =
        7.5 + Math.sin(performance.now() * 0.002) * 0.4;
    // Animation des signaux PulseNode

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
<<<<<<< HEAD
    ecoActive ? 0x34d399 : 0x29ff98
);

ground.material.color.setHex(
    ecoActive ? 0x164a35 : 0x1e3028
=======
    ecoActive ? 0x34D399 : 0x00D9FF
);

ground.material.color.setHex(
    ecoActive ? 0x164A35 : 0x101F38
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6
);
scene.background.lerp(
    ecoActive ? ecoAtmosphere : normalAtmosphere,
    0.03
);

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
<<<<<<< HEAD
            ? 0xf87171
            : alerts.length > 0
                ? 0xfbbf24
                : 0x34d399;
=======
            ? 0xF87171
            : alerts.length > 0
                ? 0xFBBF24
                : 0x34D399;
>>>>>>> 8916ca010f7852681fa3ad8025df57566918b5d6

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

}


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
        "Mémoire NightPulse :",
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

    fpsDisplay.style.display =
        settings.fps ? "" : "none";

}

document.addEventListener(
    "nightpulse-settings-change",
    applyNightPulseSettings
);

applyNightPulseSettings();
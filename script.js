
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';


const TOTAL = 5;

const sceneContainer = document.getElementById("scene");

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xe9edf5);

const camera = new THREE.PerspectiveCamera(
    45,
    1,
    0.1,
    100
);


camera.position.set(0, 15, 0);
camera.up.set(0, 0, -1);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
);

renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

sceneContainer.appendChild(renderer.domElement);



const ambientLight = new THREE.AmbientLight(
    0xffffff,
    2
);

scene.add(ambientLight);

const mainLight = new THREE.DirectionalLight(
    0xffffff,
    2
);

mainLight.position.set(5, 12, 5);
mainLight.castShadow = true;

scene.add(mainLight);



const colors = {
    table: 0x419fe5,
    plate: 0x9bdcf5,
    fork: 0xef713f,
    food: 0xf5b942,

    Thinking: 0x3b82f6,
    Hungry: 0xfacc15,
    Eating: 0x22c55e
};

const philosopherColors = [
    0x4f80e8,
    0xa56de2,
    0xe9874e,
    0x51b98a,
    0xe46e9b,
    0xd4a64c
];

function material(color, roughness = 0.7) {
    return new THREE.MeshStandardMaterial({
        color: color,
        roughness: roughness
    });
}



const table = new THREE.Mesh(
    new THREE.CylinderGeometry(4, 4, 0.45, 64),
    material(colors.table)
);

table.position.y = 0;
table.receiveShadow = true;

scene.add(table);



const bowl = new THREE.Mesh(
    new THREE.CylinderGeometry(
        0.75, 0.85, 0.35, 32
    ),
    material(0x343b46)
);

bowl.position.y = 0.42;
scene.add(bowl);

const food = new THREE.Mesh(
    new THREE.SphereGeometry(0.57, 32, 20),
    material(colors.food)
);

food.scale.y = 0.3;
food.position.y = 0.65;

scene.add(food);


for (let i = 0; i < 4; i++) {

    const decoration = new THREE.Mesh(
        new THREE.SphereGeometry(0.12, 16, 16),
        material(i % 2 === 0 ? 0x65a85a : 0xf3df85)
    );

    const angle = i * Math.PI / 2;

    decoration.position.set(
        Math.cos(angle) * 0.3,
        0.79,
        Math.sin(angle) * 0.3
    );

    scene.add(decoration);
}

// ======================================
// 6. CREATE PLATES
// ======================================

const plates = [];

for (let i = 0; i < TOTAL; i++) {

    const angle = (i * Math.PI * 2) / TOTAL;

    const x = Math.cos(angle) * 2.7;
    const z = Math.sin(angle) * 2.7;

    const plateGroup = new THREE.Group();

    // White outer plate
    const outer = new THREE.Mesh(
        new THREE.CylinderGeometry(
            0.55, 0.55, 0.09, 32
        ),
        material(0xffffff)
    );

    // Blue inner plate
    const inner = new THREE.Mesh(
        new THREE.CylinderGeometry(
            0.43, 0.43, 0.04, 32
        ),
        material(colors.plate)
    );

    inner.position.y = 0.06;

    plateGroup.add(outer);
    plateGroup.add(inner);

    plateGroup.position.set(x, 0.28, z);

    scene.add(plateGroup);
    plates.push(plateGroup);
}

// ======================================
// 7. CREATE 3D FORKS
// ======================================

const forks = [];

function createFork() {

    const group = new THREE.Group();

    const forkMaterial = material(colors.fork);

    // Fork handle
    const handle = new THREE.Mesh(
        new THREE.BoxGeometry(0.10, 0.07, 0.65),
        forkMaterial
    );

    handle.position.z = 0.25;

    group.add(handle);

    // Fork head
    const head = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.07, 0.16),
        forkMaterial
    );

    head.position.z = -0.13;

    group.add(head);

    // Fork teeth
    for (let i = 0; i < 4; i++) {

        const tooth = new THREE.Mesh(
            new THREE.BoxGeometry(0.045, 0.07, 0.20),
            forkMaterial
        );

        tooth.position.set(
            -0.12 + i * 0.08,
            0,
            -0.28
        );

        group.add(tooth);
    }

    return group;
}

for (let i = 0; i < TOTAL; i++) {

    const angle = (i + 0.5) * Math.PI * 2 / TOTAL;

    const fork = createFork();

    fork.position.set(
        Math.cos(angle) * 1.85,
        0.38,
        Math.sin(angle) * 1.85
    );

    fork.rotation.y = -angle;

    scene.add(fork);
    forks.push(fork);
}

// ======================================
// 8. CREATE 3D PHILOSOPHERS
// ======================================

const philosophers = [];

function createPhilosopher(color) {

    const group = new THREE.Group();

    // Body
    const body = new THREE.Mesh(
        new THREE.CylinderGeometry(
            0.38, 0.48, 0.65, 32
        ),
        material(color)
    );

    body.position.y = 0.45;

    group.add(body);

    // Head
    const head = new THREE.Mesh(
        new THREE.SphereGeometry(
            0.43, 32, 32
        ),
        material(0xffd3b5)
    );

    head.position.y = 1.05;

    group.add(head);

    // Hair
    const hair = new THREE.Mesh(
        new THREE.SphereGeometry(
            0.44, 32, 32
        ),
        material(0x292b35)
    );

    hair.scale.set(1, 0.55, 1);
    hair.position.set(0, 1.30, 0);

    group.add(hair);

    // Eyes
    for (let i = 0; i < 2; i++) {

        const eye = new THREE.Mesh(
            new THREE.SphereGeometry(0.045, 12, 12),
            material(0x29232a)
        );

        eye.position.set(
            i === 0 ? -0.13 : 0.13,
            1.10,
            0.34
        );

        group.add(eye);
    }

    return group;
}

for (let i = 0; i < TOTAL; i++) {

    const angle = i * Math.PI * 2 / TOTAL;

    const philosopher = createPhilosopher(
        philosopherColors[i]
    );

    const x = Math.cos(angle) * 5.15;
    const z = Math.sin(angle) * 5.15;

    philosopher.position.set(x, 0, z);

    // Face toward the table
    philosopher.rotation.y = -angle + Math.PI / 2;

    scene.add(philosopher);

    philosophers.push(philosopher);
}

// ======================================
// 9. DINING PHILOSOPHERS ALGORITHM
// ======================================

const states = Array(TOTAL).fill("Thinking");

const statusColors = {
    Thinking: colors.Thinking,
    Hungry: colors.Hungry,
    Eating: colors.Eating
};

let running = false;
let paused = false;
let runId = 0;

let waitingQueue = [];

function updateStatus(i, state) {

    states[i] = state;

    const philosopher = philosophers[i];

    philosopher.children[0].material.color.setHex(
        statusColors[state]
    );

    // Update HTML status card
    const statusText = document.getElementById(
        "state-" + i
    );

    const card = document.getElementById(
        "card-" + i
    );

    if (statusText) {
        statusText.textContent = state;
    }

    if (card) {
        card.style.borderBottom =
            "4px solid #" +
            statusColors[state].toString(16).padStart(6, "0");
    }

    // Update forks
    updateForks();
}

// ======================================
// 10. CREATE STATUS CARDS
// ======================================

const statusContainer = document.getElementById(
    "philosopherStatus"
);

for (let i = 0; i < TOTAL; i++) {

    const card = document.createElement("div");

    card.className = "status-card";
    card.id = "card-" + i;

    card.innerHTML = `
        <h3>Philosopher ${i + 1}</h3>
        <p>Status:</p>
        <p class="status-text" id="state-${i}">
            Thinking
        </p>
    `;

    statusContainer.appendChild(card);
}

// ======================================
// 11. FORK STATUS
// ======================================

function updateForks() {

    for (let i = 0; i < TOTAL; i++) {

        const next = (i + 1) % TOTAL;

        const isUsed =
            states[i] === "Eating" ||
            states[next] === "Eating";

        const color = isUsed
            ? 0x22c55e
            : colors.fork;

        forks[i].traverse(function(object) {

            if (object.isMesh) {
                object.material.color.setHex(color);
            }

        });
    }
}

// ======================================
// 12. SYNCHRONIZATION
// ======================================

// A philosopher can eat only when
// both neighboring philosophers are not eating.

function canEat(i) {

    const left = (i + TOTAL - 1) % TOTAL;
    const right = (i + 1) % TOTAL;

    return (
        states[left] !== "Eating" &&
        states[right] !== "Eating"
    );
}

// Grant forks to eligible philosophers.
// This allows non-neighboring philosophers
// to eat at the same time.

function processQueue() {

    for (let i = 0; i < waitingQueue.length;) {

        const request = waitingQueue[i];

        if (!running || request.token !== runId) {
            waitingQueue.splice(i, 1);
            request.resolve(false);
            continue;
        }

        if (canEat(request.philosopher)) {

            waitingQueue.splice(i, 1);

            updateStatus(
                request.philosopher,
                "Eating"
            );

            request.resolve(true);

        } else {
            i++;
        }
    }
}

// Request permission to eat

function acquireForks(i, token) {

    return new Promise(resolve => {

        waitingQueue.push({
            philosopher: i,
            token: token,
            resolve: resolve
        });

        processQueue();

    });
}

// ======================================
// 13. PAUSE-AWARE WAIT
// ======================================

async function waitTime(ms, token) {

    let elapsed = 0;

    while (elapsed < ms) {

        if (!running || token !== runId) {
            return false;
        }

        if (paused) {
            await new Promise(resolve =>
                setTimeout(resolve, 50)
            );

            continue;
        }

        await new Promise(resolve =>
            setTimeout(resolve, 50)
        );

        elapsed += 50;
    }

    return running && token === runId;
}

// ======================================
// 14. PHILOSOPHER ACTIVITY
// ======================================

async function philosopherActivity(i, token) {

    while (running && token === runId) {

        // THINKING
        updateStatus(i, "Thinking");

        if (!await waitTime(2000, token)) break;

        // HUNGRY
        updateStatus(i, "Hungry");

        // REQUEST TWO FORKS
        const acquired = await acquireForks(i, token);

        if (!acquired) break;

        // EATING
        if (!await waitTime(2500, token)) break;

        // RELEASE FORKS
        updateStatus(i, "Thinking");

        processQueue();

        if (!await waitTime(500, token)) break;
    }
}

// ======================================
// 15. START SIMULATION
// ======================================

function startSimulation() {

    if (running) return;

    running = true;
    paused = false;

    runId++;

    const currentRun = runId;

    document.getElementById(
        "simulationStatus"
    ).textContent = "Simulation running...";

    for (let i = 0; i < TOTAL; i++) {

        philosopherActivity(i, currentRun);
    }
}

// ======================================
// 16. PAUSE SIMULATION
// ======================================

function pauseSimulation() {

    if (!running) return;

    paused = !paused;

    document.getElementById(
        "pauseBtn"
    ).textContent = paused ? "Resume" : "Pause";

    document.getElementById(
        "simulationStatus"
    ).textContent = paused
        ? "Simulation paused."
        : "Simulation running.";
}

// ======================================
// 17. RESET SIMULATION
// ======================================

function resetSimulation() {

    running = false;
    paused = false;

    runId++;

    // Cancel pending requests
    const pending = waitingQueue;

    waitingQueue = [];

    pending.forEach(request => {
        request.resolve(false);
    });

    // Reset philosopher states
    for (let i = 0; i < TOTAL; i++) {

        updateStatus(i, "Thinking");
    }

    document.getElementById(
        "pauseBtn"
    ).textContent = "Pause";

    document.getElementById(
        "simulationStatus"
    ).textContent = "Simulation reset.";

}

// ======================================
// 18. BUTTON EVENTS
// ======================================

document.getElementById("startBtn").addEventListener(
    "click",
    startSimulation
);

document.getElementById("pauseBtn").addEventListener(
    "click",
    pauseSimulation
);

document.getElementById("resetBtn").addEventListener(
    "click",
    resetSimulation
);

// ======================================
// 19. ANIMATION
// ======================================

const clock = new THREE.Clock();

function animate() {

    requestAnimationFrame(animate);

    const time = clock.getElapsedTime();

    for (let i = 0; i < TOTAL; i++) {

        const philosopher = philosophers[i];

        // Small animation
        if (states[i] === "Eating" && !paused) {

            philosopher.position.y =
                0.12 + Math.sin(time * 5 + i) * 0.08;

        } else if (states[i] === "Thinking" && !paused) {

            philosopher.position.y =
                Math.sin(time * 2 + i) * 0.035;

        } else {

            philosopher.position.y = 0;
        }
    }

    renderer.render(scene, camera);
}

animate();

// ======================================
// 20. RESPONSIVE CANVAS
// ======================================

function resizeScene() {

    const width = sceneContainer.clientWidth;
    const height = sceneContainer.clientHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
}

window.addEventListener("resize", resizeScene);

resizeScene();

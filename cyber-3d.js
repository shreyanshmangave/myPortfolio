/**
 * 3D CYBER ENVIRONMENT - THREE.JS ENGINE
 * Renders a cinematic 3D digital globe, network node lines, and a neon cyber grid.
 */

// Global variables
let scene, camera, renderer;
let globePoints, globeWireframe, floorGrid;
let networkNodes = [];
let networkLines;
let stars;

const nodeCount = 60;
const connectionDistance = 8;
const nodeSpeed = 0.02;

// Mouse tracking for parallax
let mouseX = 0, mouseY = 0;
let targetMouseX = 0, targetMouseY = 0;
const windowHalfX = window.innerWidth / 2;
const windowHalfY = window.innerHeight / 2;

// Initialize Three.js Environment
function init3D() {
    const canvas = document.getElementById('cyberCanvas');
    if (!canvas) return;

    // 1. Scene setup
    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x03030b, 0.015);

    // 2. Camera setup
    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 1000);
    camera.position.z = 50;
    camera.position.y = 5;

    // 3. Renderer setup
    renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Create a circular texture for glowing dots
    const dotTexture = createDotTexture();

    // 4. Create Elements
    createGlobe(dotTexture);
    createFloorGrid();
    createNetwork(dotTexture);
    createFloatingParticles(dotTexture);

    // 5. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0x00d2ff, 1);
    dirLight1.position.set(10, 20, 10);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x00ff66, 0.5);
    dirLight2.position.set(-10, -20, -10);
    scene.add(dirLight2);

    // 6. Listeners
    window.addEventListener('resize', onWindowResize);
    document.addEventListener('mousemove', onMouseMove);

    // 7. Start Animation Loop
    animate();
}

// Create a canvas texture for smooth round particles
function createDotTexture() {
    const size = 64;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    // Create radial gradient for a glowing circular dot
    const gradient = ctx.createRadialGradient(size/2, size/2, 0, size/2, size/2, size/2);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.2, 'rgba(0, 210, 255, 0.8)');
    gradient.addColorStop(0.5, 'rgba(0, 210, 255, 0.2)');
    gradient.addColorStop(1, 'rgba(0, 210, 255, 0)');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);

    return new THREE.CanvasTexture(canvas);
}

// 4a. Create Digital Wireframe Globe
function createGlobe(texture) {
    const globeRadius = 16;
    const segments = 24;

    // Geometry
    const geometry = new THREE.SphereGeometry(globeRadius, segments, segments);

    // Points (Vertices)
    const pointsMaterial = new THREE.PointsMaterial({
        color: 0x00d2ff,
        size: 0.6,
        transparent: true,
        opacity: 0.8,
        map: texture,
        blending: THREE.AdditiveBlending
    });
    globePoints = new THREE.Points(geometry, pointsMaterial);
    scene.add(globePoints);

    // Wireframe Mesh
    const wireframeMaterial = new THREE.MeshBasicMaterial({
        color: 0x00d2ff,
        wireframe: true,
        transparent: true,
        opacity: 0.08,
        blending: THREE.AdditiveBlending
    });
    globeWireframe = new THREE.Mesh(geometry, wireframeMaterial);
    scene.add(globeWireframe);

    // Shift globe position slightly to the right for layout balance on desktop
    if (window.innerWidth > 1024) {
        globePoints.position.set(12, 0, 0);
        globeWireframe.position.set(12, 0, 0);
    } else {
        globePoints.position.set(0, 0, 0);
        globeWireframe.position.set(0, 0, 0);
    }
}

// 4b. Create Neon Cyber Grid Floor
function createFloorGrid() {
    // GridHelper: size, divisions, colorCenterLine, colorGrid
    floorGrid = new THREE.GridHelper(300, 60, 0x00d2ff, 0x080824);
    floorGrid.position.y = -22;
    floorGrid.material.transparent = true;
    floorGrid.material.opacity = 0.35;
    floorGrid.material.blending = THREE.AdditiveBlending;
    scene.add(floorGrid);
}

// 4c. Create Network Constellation
function createNetwork(texture) {
    const networkGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(nodeCount * 3);

    // Generate random nodes centered around a node-hub
    const hubX = (window.innerWidth > 1024) ? 12 : 0;
    
    for (let i = 0; i < nodeCount; i++) {
        const x = (Math.random() - 0.5) * 50 + hubX;
        const y = (Math.random() - 0.5) * 35;
        const z = (Math.random() - 0.5) * 40;

        positions[i * 3] = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = z;

        networkNodes.push({
            x: x, y: y, z: z,
            vx: (Math.random() - 0.5) * nodeSpeed,
            vy: (Math.random() - 0.5) * nodeSpeed,
            vz: (Math.random() - 0.5) * nodeSpeed,
            originalX: x, originalY: y, originalZ: z
        });
    }

    networkGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Nodes material
    const nodesMaterial = new THREE.PointsMaterial({
        color: 0x00ff66,
        size: 0.9,
        transparent: true,
        opacity: 0.9,
        map: texture,
        blending: THREE.AdditiveBlending
    });

    const pointsMesh = new THREE.Points(networkGeometry, nodesMaterial);
    scene.add(pointsMesh);

    // Lines geometry & material
    const lineMaterial = new THREE.LineBasicMaterial({
        color: 0x00ff66,
        transparent: true,
        opacity: 0.15,
        blending: THREE.AdditiveBlending
    });

    networkLines = new THREE.LineSegments(new THREE.BufferGeometry(), lineMaterial);
    scene.add(networkLines);
}

// Update Network Node Connections in Animation loop
function updateNetwork() {
    const positions = [];
    const hubX = (window.innerWidth > 1024) ? 12 : 0;

    // Move nodes
    for (let i = 0; i < nodeCount; i++) {
        const node = networkNodes[i];

        node.x += node.vx;
        node.y += node.vy;
        node.z += node.vz;

        // Keep inside bounds
        const xDist = node.x - hubX;
        if (Math.abs(xDist) > 25) node.vx *= -1;
        if (Math.abs(node.y) > 20) node.vy *= -1;
        if (Math.abs(node.z) > 20) node.vz *= -1;
    }

    // Connect close nodes
    for (let i = 0; i < nodeCount; i++) {
        const nodeA = networkNodes[i];
        for (let j = i + 1; j < nodeCount; j++) {
            const nodeB = networkNodes[j];

            const dx = nodeA.x - nodeB.x;
            const dy = nodeA.y - nodeB.y;
            const dz = nodeA.z - nodeB.z;
            const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);

            if (dist < connectionDistance) {
                // Add endpoints of line segment
                positions.push(nodeA.x, nodeA.y, nodeA.z);
                positions.push(nodeB.x, nodeB.y, nodeB.z);
            }
        }
    }

    // Update lines segments geometry
    networkLines.geometry.dispose();
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(positions), 3));
    networkLines.geometry = lineGeometry;
}

// 4d. Create Ambient Glowing Background Particles (Stars)
function createFloatingParticles(texture) {
    const starCount = 180;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 150;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 100;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 120;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
        color: 0x9d4edd,
        size: 0.5,
        transparent: true,
        opacity: 0.6,
        map: texture,
        blending: THREE.AdditiveBlending
    });

    stars = new THREE.Points(geometry, material);
    scene.add(stars);
}

// Mouse movement captures
function onMouseMove(event) {
    targetMouseX = (event.clientX - windowHalfX) * 0.05;
    targetMouseY = (event.clientY - windowHalfY) * 0.05;
}

// Handle window resizing
function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);

    // Re-adjust globe offset position for desktop vs mobile layouts
    const hubX = (window.innerWidth > 1024) ? 12 : 0;
    if (globePoints && globeWireframe) {
        globePoints.position.x = hubX;
        globeWireframe.position.x = hubX;
    }
}

// Animation loop
function animate() {
    requestAnimationFrame(animate);

    // Slowly rotate globe
    if (globePoints) {
        globePoints.rotation.y += 0.003;
        globePoints.rotation.x += 0.0015;
    }
    if (globeWireframe) {
        globeWireframe.rotation.y += 0.003;
        globeWireframe.rotation.x += 0.0015;
    }

    // Drift particles and grid
    if (stars) {
        stars.rotation.y -= 0.0006;
    }
    if (floorGrid) {
        floorGrid.rotation.y += 0.0005;
    }

    // Dynamic node network movements
    updateNetwork();

    // Lerp mouse coordinates for smooth parallax camera movement
    mouseX += (targetMouseX - mouseX) * 0.05;
    mouseY += (targetMouseY - mouseY) * 0.05;

    camera.position.x = mouseX * 0.5;
    camera.position.y = (-mouseY * 0.5) + 5;
    camera.lookAt(new THREE.Vector3(mouseX * 0.2, 0, 0));

    renderer.render(scene, camera);
}

// Initialize on page load (triggered from app.js)
window.addEventListener('DOMContentLoaded', () => {
    // Loaded inside app.js loading timeline
});

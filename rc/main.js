
import * as THREE from "three";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);
scene.fog = new THREE.Fog(0x87ceeb, 35, 150);

const camera = new THREE.PerspectiveCamera(
  65,
  window.innerWidth / window.innerHeight,
  0.1,
  300
);

camera.position.set(8, 9, 13);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({
  antialias: false,
  powerPreference: "high-performance"
});

renderer.setSize(
  window.innerWidth,
  window.innerHeight
);

renderer.setPixelRatio(
  Math.min(window.devicePixelRatio, 1.5)
);

renderer.shadowMap.enabled = false;

document.body.style.margin = "0";
document.body.style.overflow = "hidden";
document.body.appendChild(renderer.domElement);

// Lighting
const sunlight = new THREE.HemisphereLight(
  0xffffff,
  0x52616b,
  2
);
scene.add(sunlight);

// Ground
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(200, 200),
  new THREE.MeshStandardMaterial({
    color: 0x438b55,
    roughness: 1
  })
);

ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.1;
scene.add(ground);

// Roads
function createRoad(x, z, width, length) {
  const road = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.08, length),
    new THREE.MeshStandardMaterial({
      color: 0x292d32,
      roughness: 1
    })
  );

  road.position.set(x, 0, z);
  scene.add(road);
}

createRoad(0, 0, 9, 160);
createRoad(0, 0, 160, 9);

// Buildings
function createBuilding(x, z, w, h, d, color) {
  const building = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshStandardMaterial({
      color,
      roughness: 0.9
    })
  );

  building.position.set(x, h / 2, z);
  scene.add(building);
}

for (let i = 0; i < 12; i++) {
  const x = (i % 4) * 14 - 21;
  const z = Math.floor(i / 4) * 18 - 18;

  createBuilding(
    x,
    z,
    8,
    5 + Math.random() * 14,
    8,
    [0xd5c2a5, 0xb4c6cc, 0xd8d8d0][i % 3]
  );
}

// Player placeholder
const player = new THREE.Mesh(
  new THREE.CapsuleGeometry(0.45, 1, 4, 8),
  new THREE.MeshStandardMaterial({ color: 0x222222 })
);

player.position.set(2, 1.1, 2);
scene.add(player);

// Camera movement
let angle = 0;

function animate() {
  requestAnimationFrame(animate);

  angle += 0.001;

  camera.position.x = 8 + Math.sin(angle) * 2;
  camera.position.z = 13 + Math.cos(angle) * 2;
  camera.lookAt(0, 3, 0);

  renderer.render(scene, camera);
}

animate();

// Resize
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

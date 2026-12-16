import * as THREE from "three";

// A level comparison clearing keeps the central measuring area genuinely flat.
// Natural scenery is placed around its edges so it does not distort scale comparisons.
export function addNaturalEnvironment(scene) {
  const groundMaterial = new THREE.MeshStandardMaterial({ color: 0x536b46, roughness: 1 });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(220, 220), groundMaterial);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.08;
  ground.receiveShadow = true;
  scene.add(ground);

  const trunkMaterial = new THREE.MeshStandardMaterial({ color: 0x594633, roughness: 1 });
  const leafMaterials = [
    new THREE.MeshStandardMaterial({ color: 0x526f49, roughness: 1 }),
    new THREE.MeshStandardMaterial({ color: 0x688458, roughness: 1 }),
    new THREE.MeshStandardMaterial({ color: 0x7a8d5e, roughness: 1 })
  ];
  const rockMaterial = new THREE.MeshStandardMaterial({ color: 0x77796b, roughness: 1 });
  const hillMaterials = [
    new THREE.MeshStandardMaterial({ color: 0x82977a, roughness: 1 }),
    new THREE.MeshStandardMaterial({ color: 0x71886d, roughness: 1 })
  ];

  function addTree(x, z, scale = 1, variant = 0) {
    const tree = new THREE.Group();
    tree.position.set(x, 0, z);
    tree.scale.setScalar(scale);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.38, 5.2, 9), trunkMaterial);
    trunk.position.y = 2.6;
    trunk.castShadow = true;
    tree.add(trunk);

    const foliage = leafMaterials[variant % leafMaterials.length];
    const clusters = [
      [0, 5.2, 0, 2.1, 2.2, 1.9],
      [-1.05, 6.0, 0.25, 1.65, 1.8, 1.55],
      [1.0, 6.15, -0.15, 1.7, 1.85, 1.6],
      [0.1, 7.1, 0.1, 1.55, 1.75, 1.5]
    ];
    for (const [cx, cy, cz, sx, sy, sz] of clusters) {
      const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 2), foliage);
      crown.position.set(cx, cy, cz);
      crown.scale.set(sx, sy, sz);
      crown.castShadow = true;
      tree.add(crown);
    }
    scene.add(tree);
  }

  function addHill(x, z, sx, sy, sz, material) {
    const hill = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), material);
    hill.position.set(x, sy * 0.48 - 0.5, z);
    hill.scale.set(sx, sy, sz);
    hill.receiveShadow = true;
    scene.add(hill);
  }

  // Distant rolling terrain creates a natural horizon without covering the scale clearing.
  addHill(-48, -68, 42, 17, 25, hillMaterials[0]);
  addHill(5, -78, 52, 22, 28, hillMaterials[1]);
  addHill(58, -62, 38, 16, 24, hillMaterials[0]);
  addHill(-70, 8, 24, 13, 30, hillMaterials[1]);
  addHill(72, 15, 27, 15, 34, hillMaterials[0]);

  const trees = [
    [-28, -18, 1.25, 0], [-35, 2, 1.05, 1], [-26, 27, 1.15, 2],
    [-12, -38, 1.2, 1], [8, -43, 1.35, 0], [28, -34, 1.1, 2],
    [39, -12, 1.3, 1], [34, 20, 1.15, 0], [18, 37, 1.3, 2],
    [-8, 42, 1.15, 1], [-42, 34, 1.25, 0], [51, 39, 1.1, 1],
    [-54, -25, 1.3, 2], [58, -40, 1.2, 0]
  ];
  trees.forEach(([x, z, scale, variant]) => addTree(x, z, scale, variant));

  const rockPositions = [
    [-17, -13, 1.1], [-20, 15, 1.4], [22, -20, 1.2],
    [25, 13, 1.0], [-34, 23, 1.3], [43, 5, 1.5]
  ];
  for (const [x, z, scale] of rockPositions) {
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(1, 1), rockMaterial);
    rock.position.set(x, 0.55 * scale, z);
    rock.scale.set(1.2 * scale, 0.75 * scale, scale);
    rock.rotation.set(0.2, x * 0.03, 0.15);
    rock.castShadow = true;
    rock.receiveShadow = true;
    scene.add(rock);
  }

  // A restrained ground grid remains visible as a scientific measuring aid.
  const grid = new THREE.GridHelper(100, 50, 0xd2dfbd, 0x9bad8d);
  grid.position.y = -0.035;
  grid.material.transparent = true;
  grid.material.opacity = 0.12;
  scene.add(grid);
}

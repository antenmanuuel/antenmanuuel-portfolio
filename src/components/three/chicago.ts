import * as THREE from "three";
import { makeKit, type Materials } from "@/lib/stage3d";

/*
 * Low-poly Chicago: Willis Tower, the Hancock Center, Trump Tower, the Aon Center, Marina City,
 * the river and its branches, Lake Michigan, Navy Pier and its wheel, and an L train on the Loop.
 * Units are about 10 m; x runs east and z runs south. The group spans about x -32..66, z -42..42.
 */

// The elevated Loop, as a rectangle on the map.
const LOOP = { x0: -8, x1: 16, z0: 6, z1: 26, y: 1.8 };
const LOOP_LENGTH = 2 * (LOOP.x1 - LOOP.x0 + LOOP.z1 - LOOP.z0);

// A point a given distance around the Loop, with the direction of travel.
const alongLoop = (d: number) => {
  const w = LOOP.x1 - LOOP.x0;
  const h = LOOP.z1 - LOOP.z0;
  d = ((d % LOOP_LENGTH) + LOOP_LENGTH) % LOOP_LENGTH;
  if (d < w) return { x: LOOP.x0 + d, z: LOOP.z0, angle: 0 };
  if (d < w + h) return { x: LOOP.x1, z: LOOP.z0 + d - w, angle: -Math.PI / 2 };
  if (d < 2 * w + h) return { x: LOOP.x1 - (d - w - h), z: LOOP.z1, angle: Math.PI };
  return { x: LOOP.x0, z: LOOP.z1 - (d - 2 * w - h), angle: Math.PI / 2 };
};

export const buildChicago = (materials: Materials) => {
  const group = new THREE.Group();
  const { add, box, taper, mast, fillers } = makeKit(group, materials);

  // Ground, river and lake.
  add(new THREE.BoxGeometry(72, 0.6, 84), "ground", 4, -0.3, 0);
  add(new THREE.BoxGeometry(26, 0.3, 84), "lake", 53, -0.35, 0);
  add(new THREE.BoxGeometry(60, 0.08, 2.4), "river", 10, 0.04, 0, false);
  add(new THREE.BoxGeometry(2.4, 0.08, 84), "river", -20, 0.04, 0, false);

  // Willis Tower: nine bundled tubes that stop at different heights, and two antennas.
  const tubes = [
    [20, 24, 18],
    [36, 44, 36],
    [27, 44, 20],
  ];
  tubes.forEach((row, i) => row.forEach((h, j) => box(-15.4 + j * 1.4, 16.6 + i * 1.4, 1.4, 1.4, h, "dark")));
  mast(-14, 18, 44, 7);
  mast(-14, 19.4, 44, 7);

  // Hancock Center: a tapering dark tower with two antennas.
  taper(18, -30, 2.6, 1.55, 34, "dark");
  mast(17.6, -30, 34, 9);
  mast(18.6, -30, 34, 9);

  // Trump Tower: stepped setbacks and a spire, on the river's north bank.
  box(5, -5, 4, 3, 22);
  box(5, -5, 3.2, 2.4, 8, "building", 22);
  box(5, -5, 2.4, 1.8, 6, "building", 30);
  mast(5, -5, 36, 6);

  // Aon Center: a plain, tall white slab near the lake.
  box(28, 8, 4, 4, 34);

  // Marina City: two round towers ringed with balconies, the "corncobs".
  for (const x of [-6, -1.8]) {
    add(new THREE.CylinderGeometry(1.2, 1.2, 18, 14), "building", x, 9, -5, false);
    for (let y = 0.8; y < 18; y += 0.9) add(new THREE.CylinderGeometry(1.7, 1.7, 0.18, 14), "building", x, y, -5);
  }

  // Navy Pier and its Ferris wheel.
  box(50, -10.5, 22, 3, 0.9);
  const wheel = add(new THREE.TorusGeometry(5, 0.22, 6, 36), "wheel", 54, 7, -10.5, false);
  for (let i = 0; i < 12; i++) {
    const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 10, 4), materials.wheel);
    spoke.rotation.z = (i * Math.PI) / 12;
    wheel.add(spoke);
  }
  for (const side of [-1, 1]) {
    add(new THREE.CylinderGeometry(0.15, 0.15, 7.6, 4), "track", 54 + side * 1.8, 4.3, -10.5, false).rotation.z =
      side * 0.25;
  }

  // The elevated Loop: track on posts.
  const w = LOOP.x1 - LOOP.x0;
  const h = LOOP.z1 - LOOP.z0;
  const midX = (LOOP.x0 + LOOP.x1) / 2;
  const midZ = (LOOP.z0 + LOOP.z1) / 2;
  add(new THREE.BoxGeometry(w + 1, 0.3, 1.1), "track", midX, LOOP.y, LOOP.z0, false);
  add(new THREE.BoxGeometry(w + 1, 0.3, 1.1), "track", midX, LOOP.y, LOOP.z1, false);
  add(new THREE.BoxGeometry(1.1, 0.3, h + 1), "track", LOOP.x0, LOOP.y, midZ, false);
  add(new THREE.BoxGeometry(1.1, 0.3, h + 1), "track", LOOP.x1, LOOP.y, midZ, false);
  for (let d = 0; d < LOOP_LENGTH; d += 4) {
    const p = alongLoop(d);
    add(new THREE.BoxGeometry(0.2, LOOP.y, 0.2), "track", p.x, LOOP.y / 2, p.z, false);
  }

  // Lower blocks that keep clear of the landmarks, the river and the Loop.
  const landmarks = [
    [-14, 18],
    [18, -30],
    [5, -5],
    [28, 8],
    [-4, -5],
  ];
  const onLoop = (x: number, z: number) =>
    x > LOOP.x0 - 2.6 && x < LOOP.x1 + 2.6 && z > LOOP.z0 - 2.6 && z < LOOP.z1 + 2.6 &&
    !(x > LOOP.x0 + 2.6 && x < LOOP.x1 - 2.6 && z > LOOP.z0 + 2.6 && z < LOOP.z1 - 2.6);
  fillers(312, [-16, 36], [-38, 40], 15, (x, z) =>
    Math.abs(z) < 3.5 || onLoop(x, z) || landmarks.some(([lx, lz]) => Math.hypot(x - lx, z - lz) < 5.5),
  );

  // The L train: three cars that circle the Loop.
  const cars = [0, 1, 2].map(() => add(new THREE.BoxGeometry(2.3, 0.8, 0.9), "train", 0, 0, 0));
  const placeTrain = (seconds: number) => {
    cars.forEach((car, i) => {
      const p = alongLoop(seconds * 2.2 - i * 2.5);
      car.position.set(p.x, LOOP.y + 0.55, p.z);
      car.rotation.y = p.angle;
    });
  };
  placeTrain(0);

  return { group, placeTrain };
};

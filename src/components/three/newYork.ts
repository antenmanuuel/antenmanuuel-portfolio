import * as THREE from "three";
import { makeKit, type Materials } from "@/lib/stage3d";

/*
 * Low-poly Manhattan: the Empire State Building, the Chrysler Building, One World Trade Center,
 * Central Park, the Brooklyn Bridge and the Statue of Liberty in the harbor.
 * Units are about 10 m; x runs east and z runs south. The group spans about x -34..34, z -46..56.
 */
export const buildNewYork = (materials: Materials) => {
  const group = new THREE.Group();
  const { add, box, taper, mast, fillers } = makeKit(group, materials);

  // The harbor and rivers, Manhattan, and Liberty Island.
  add(new THREE.BoxGeometry(68, 0.3, 102), "lake", 0, -0.35, 5);
  add(new THREE.BoxGeometry(36, 0.6, 80), "ground", 0, -0.3, 0);
  add(new THREE.BoxGeometry(5, 0.6, 5), "ground", -16, -0.3, 49);

  // Central Park: a green rectangle uptown.
  add(new THREE.BoxGeometry(9, 0.1, 20), "park", 1, 0.05, -28, false);

  // Empire State Building: setbacks and a mast.
  box(1, 4, 8, 6, 8);
  box(1, 4, 5, 4, 22, "building", 8);
  box(1, 4, 3.2, 2.6, 6, "building", 30);
  box(1, 4, 1.8, 1.6, 3, "building", 36);
  mast(1, 4, 39, 6);

  // Chrysler Building: a shaft, a tapering crown and a needle.
  box(8, -4, 3, 3, 24);
  taper(8, -4, 2.1, 1.3, 4, "building", 24);
  taper(8, -4, 1.3, 0.5, 3.5, "building", 28);
  mast(8, -4, 31.5, 4);

  // One World Trade Center, at the southern tip, with its spire.
  taper(-6, 32, 3.2, 1.6, 42);
  mast(-6, 32, 42, 12);

  // The Statue of Liberty on its island: pedestal, robe, head and raised torch.
  box(-16, 49, 1.8, 1.8, 2.6, "liberty");
  add(new THREE.CylinderGeometry(0.45, 0.75, 3, 8), "liberty", -16, 4.1, 49);
  add(new THREE.SphereGeometry(0.42, 8, 6), "liberty", -16, 5.9, 49, false);
  const arm = add(new THREE.CylinderGeometry(0.14, 0.14, 2, 6), "liberty", -15.55, 6.3, 49, false);
  arm.rotation.z = -0.35;
  add(new THREE.ConeGeometry(0.3, 0.6, 6), "wheel", -15.2, 7.5, 49, false);

  // The Brooklyn Bridge across the East River: deck, two towers and cables.
  add(new THREE.BoxGeometry(18, 0.4, 1.6), "track", 26, 2.2, 24, false);
  for (const x of [21, 31]) box(x, 24, 1.2, 1.9, 7, "dark");
  const cable = new THREE.BufferGeometry().setFromPoints(
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(17, 2.4, 24),
      new THREE.Vector3(21, 7, 24),
      new THREE.Vector3(26, 3.2, 24),
      new THREE.Vector3(31, 7, 24),
      new THREE.Vector3(35, 2.4, 24),
    ]).getPoints(40),
  );
  group.add(new THREE.Line(cable, materials.edge));

  // Lower blocks, taller in Midtown, clear of the park and the landmarks.
  const landmarks = [
    [1, 4],
    [8, -4],
    [-6, 32],
  ];
  fillers(212, [-15, 15], [-38, 38], 17, (x, z) =>
    (Math.abs(x - 1) < 7 && z > -40 && z < -16) || landmarks.some(([lx, lz]) => Math.hypot(x - lx, z - lz) < 5.5),
  );

  return { group };
};

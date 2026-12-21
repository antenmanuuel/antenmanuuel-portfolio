import { useEffect, useRef, useState, type MutableRefObject, type ReactNode } from "react";
import * as THREE from "three";
import { createStage, makeKit, type Stage } from "@/lib/stage3d";

/*
 * The experience section as a ride on the L: an elevated track with one station per job, each with
 * a CTA-style sign. The train glides to the station of the job card being read, and the camera rides along.
 * Behind each station stands a small landmark for its state: Willis Tower for Illinois, the Empire State
 * Building for New York. The open "next stop" has none, since it could be anywhere.
 */

export interface Station {
  company: string;
  title: string;
  location: string;
  period: string;
}

interface Props {
  stations: Station[];
  /** Which station the reader is at, as a fraction: 0 is the first card, 1.5 is halfway from the second to the third. */
  progress: MutableRefObject<number>;
  /** Shown instead of the scene if WebGL is not available. */
  fallback: ReactNode;
}

const SPACING = 30;
const DECK = 5;

// "Aug. 2025 – Jul. 2026" becomes "2025–2026"; a single year stays as it is.
const years = (period: string) => [...new Set(period.match(/\d{4}/g) ?? [])].join("–");

// A black CTA station sign with a Blue Line stripe: company, role, then place and years.
const signMaterial = ({ company, title, location, period }: Station) => {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 340;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#16181d";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#00a1de";
  ctx.fillRect(0, 0, canvas.width, 26);
  const line = (text: string, size: number, weight: number, color: string, y: number) => {
    let px = size;
    do {
      ctx.font = `${weight} ${px}px "Helvetica Neue", Helvetica, Arial, sans-serif`;
      px -= 2;
    } while (ctx.measureText(text).width > canvas.width - 88 && px > 20);
    ctx.fillStyle = color;
    ctx.fillText(text, 44, y);
  };
  ctx.textBaseline = "middle";
  line(company, 92, 700, "#ffffff", 118);
  line(title, 48, 500, "#d9dde5", 214);
  line(`${location} · ${years(period)}`, 40, 400, "#9aa3b2", 284);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return new THREE.MeshBasicMaterial({ map: texture });
};

const ExperienceRide3D = ({ stations, progress, fallback }: Props) => {
  const host = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    let stage: Stage;
    try {
      stage = createStage(el, { fov: 40, position: [7, 16, 42], target: [0, 8.5, -3], fit: () => 1 });
    } catch {
      setFailed(true);
      return;
    }
    const { scene, camera, materials, reducedMotion } = stage;
    const world = new THREE.Group();
    scene.add(world);
    const { add, box, mast, fillers } = makeKit(world, materials);

    const last = (stations.length - 1) * SPACING;
    const length = last + 80;
    const mid = last / 2;

    // Ground, the elevated deck with its rails, and posts.
    add(new THREE.BoxGeometry(length, 0.6, 70), "ground", mid, -0.3, 0);
    add(new THREE.BoxGeometry(length - 30, 0.5, 2.4), "track", mid, DECK, 0, false);
    for (const z of [-0.6, 0.6]) add(new THREE.BoxGeometry(length - 30, 0.18, 0.18), "building", mid, DECK + 0.34, z, false);
    for (let x = mid - (length - 30) / 2 + 2; x < mid + (length - 30) / 2; x += 5) {
      box(x, 0, 0.4, 0.4, DECK - 0.25, "track");
    }

    stations.forEach((station, i) => {
      const x = i * SPACING;
      // Platform and canopy behind the track.
      box(x, -2.7, 12, 3, 1, "building", DECK - 0.7);
      box(x, -2.7, 12.4, 3.6, 0.3, "track", DECK + 4.2);
      for (const dx of [-5, 0, 5]) box(x + dx, -3.6, 0.25, 0.25, 4.2, "track", DECK + 0.3);
      // The sign above the canopy, on two posts.
      for (const dx of [-3.5, 3.5]) box(x + dx, -3.2, 0.2, 0.2, 1.6, "track", DECK + 4.5);
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(12, 3.98), signMaterial(station));
      sign.position.set(x, DECK + 8.1, -3.1);
      world.add(sign);
      box(x, -3.2, 12.3, 0.15, 4.26, "dark", DECK + 5.97);

      // A small landmark for the station's state, standing in the blocks behind.
      if (/\bIL\b/.test(station.location)) {
        [10, 16, 12, 18].forEach((h, j) => box(x + 8 + (j % 2) * 1.6, -18 + Math.floor(j / 2) * 1.6, 1.6, 1.6, h, "dark"));
        mast(x + 9.6, -16.4, 18, 4);
      } else if (/\bNY\b/.test(station.location)) {
        box(x + 8, -18, 6, 4, 5);
        box(x + 8, -18, 3.6, 2.6, 11, "building", 5);
        box(x + 8, -18, 2, 1.6, 3, "building", 16);
        mast(x + 8, -18, 19, 3.5);
      }
    });

    // Blocks behind the line; the ground in front stays open so nothing hides the train.
    const nearLandmark = (x: number, z: number) =>
      stations.some((_, i) => Math.hypot(x - (i * SPACING + 8.8), z + 17.2) < 6);
    fillers(76, [-30, last + 30], [-32, -9], 12, nearLandmark, 5);

    // The train: three Blue Line cars with a window band.
    const train = new THREE.Group();
    const trainKit = makeKit(train, materials);
    for (const dx of [-4.6, 0, 4.6]) {
      trainKit.add(new THREE.BoxGeometry(4.4, 1.8, 1.9), "train", dx, 0, 0);
      trainKit.add(new THREE.BoxGeometry(4, 0.5, 1.96), "building", dx, 0.3, 0, false);
    }
    world.add(train);

    let position = progress.current * SPACING;
    const place = () => {
      train.position.set(position, DECK + 1.25, 0);
      camera.position.set(position + 7, 16, 42);
      camera.lookAt(position, 8.5, -3);
    };
    place();

    stage.setFrame((_, delta) => {
      const target = Math.max(0, Math.min(stations.length - 1, progress.current)) * SPACING;
      // Glide toward the station being read; with reduced motion, go straight there.
      position = reducedMotion ? target : position + (target - position) * Math.min(1, delta * 3);
      place();
    });

    return stage.dispose;
  }, [stations, progress]);

  if (failed) return <>{fallback}</>;
  return (
    <div
      ref={host}
      role="img"
      aria-label="A 3D L train riding an elevated line between stations, one for each job below. It moves to the job you are reading."
      className="h-full w-full"
    />
  );
};

export default ExperienceRide3D;

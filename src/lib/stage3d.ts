import * as THREE from "three";

/*
 * Shared setup for the site's three.js scenes: a transparent renderer, soft light, materials
 * colored from the CSS variables (repainted when the theme changes), resizing, a render loop
 * that only runs while the canvas is on screen, and full cleanup.
 */

export type Role =
  | "building"
  | "dark"
  | "ground"
  | "river"
  | "lake"
  | "park"
  | "liberty"
  | "track"
  | "train"
  | "wheel"
  | "edge"
  | "path";

// A CSS variable name, or a fixed color for things that are the same in both themes.
const ROLE_COLORS: Record<Role, string> = {
  building: "--card",
  dark: "--navy",
  ground: "--parchment",
  river: "--cta",
  lake: "--lake",
  park: "#9cc08c",
  liberty: "#7fb3a3",
  track: "--navy",
  train: "--cta",
  wheel: "--coral",
  edge: "--ink",
  path: "--ink",
};

export type Materials = Record<Role, THREE.MeshStandardMaterial | THREE.LineBasicMaterial | THREE.LineDashedMaterial>;

// Reads a "h s% l%" CSS variable into a three.js color.
export const cssColor = (name: string) => {
  const [h, s, l] = getComputedStyle(document.documentElement).getPropertyValue(name).trim().split(/\s+/);
  return new THREE.Color().setStyle(`hsl(${h}, ${s}, ${l})`);
};

const isDark = () => document.documentElement.classList.contains("dark");

// A small seeded random, so generated blocks are the same on every visit.
export const seeded = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/** Helpers for building scenery out of simple shapes, outlined like the site's line drawings. */
export const makeKit = (group: THREE.Group, materials: Materials) => {
  const add = (geometry: THREE.BufferGeometry, role: Role, x: number, y: number, z: number, outline = true) => {
    const mesh = new THREE.Mesh(geometry, materials[role]);
    mesh.position.set(x, y, z);
    group.add(mesh);
    if (outline) mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geometry, 30), materials.edge));
    return mesh;
  };
  /** A box standing on the ground, or on top of something at `base`. */
  const box = (x: number, z: number, w: number, d: number, h: number, role: Role = "building", base = 0) =>
    add(new THREE.BoxGeometry(w, h, d), role, x, base + h / 2, z);
  /** A square tower that narrows toward the top. */
  const taper = (x: number, z: number, bottom: number, top: number, h: number, role: Role = "building", base = 0) => {
    const geometry = new THREE.CylinderGeometry(top, bottom, h, 4, 1);
    geometry.rotateY(Math.PI / 4);
    return add(geometry, role, x, base + h / 2, z);
  };
  const mast = (x: number, z: number, base: number, h: number) =>
    add(new THREE.CylinderGeometry(0.12, 0.12, h, 6), "dark", x, base + h / 2, z, false);
  /** A seeded scatter of lower blocks on a grid, skipping anywhere `blocked` says. */
  const fillers = (
    seed: number,
    [x0, x1]: [number, number],
    [z0, z1]: [number, number],
    maxHeight: number,
    blocked: (x: number, z: number) => boolean,
    step = 4.5,
  ) => {
    const random = seeded(seed);
    for (let x = x0; x <= x1; x += step) {
      for (let z = z0; z <= z1; z += step) {
        if (random() < 0.3) continue;
        const bx = x + (random() - 0.5) * 1.2;
        const bz = z + (random() - 0.5) * 1.2;
        if (blocked(bx, bz)) continue;
        box(bx, bz, 2.2 + random() * 1.4, 2.2 + random() * 1.4, 2.5 + random() ** 2 * maxHeight);
      }
    }
  };
  return { add, box, taper, mast, fillers };
};

interface StageOptions {
  fov: number;
  position: [number, number, number];
  target: [number, number, number];
  /** Camera zoom for a given width / height, so the scene fits narrow screens. */
  fit: (aspect: number) => number;
  far?: number;
}

/** Throws if WebGL is unavailable; callers show their fallback then. */
export const createStage = (el: HTMLElement, options: StageOptions) => {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.setAttribute("aria-hidden", "true");
  renderer.domElement.className = "block h-full w-full";
  el.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(options.fov, 1, 1, options.far ?? 600);
  camera.position.set(...options.position);
  const target = new THREE.Vector3(...options.target);
  camera.lookAt(target);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xd9d2c5, 2.6));
  const sun = new THREE.DirectionalLight(0xffffff, 1.2);
  sun.position.set(40, 80, 30);
  scene.add(sun);

  const materials = Object.fromEntries(
    (Object.keys(ROLE_COLORS) as Role[]).map((role) => [
      role,
      role === "edge"
        ? new THREE.LineBasicMaterial({ transparent: true, opacity: 0.55 })
        : role === "path"
          ? new THREE.LineDashedMaterial({ dashSize: 2, gapSize: 2.5, transparent: true, opacity: 0.6 })
          : new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0 }),
    ]),
  ) as Materials;

  const paint = () => {
    for (const role of Object.keys(ROLE_COLORS) as Role[]) {
      const value = ROLE_COLORS[role];
      materials[role].color.copy(value.startsWith("--") ? cssColor(value) : new THREE.Color(value));
    }
    // At night the pale water would glare, so it sinks halfway into the background.
    if (isDark()) materials.lake.color.lerp(cssColor("--background"), 0.55);
  };
  paint();
  const themeWatch = new MutationObserver(paint);
  themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = el;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.zoom = options.fit(w / h);
    camera.updateProjectionMatrix();
  };
  resize();
  const sizeWatch = new ResizeObserver(resize);
  sizeWatch.observe(el);

  let onFrame: ((seconds: number, delta: number) => void) | null = null;
  let last = performance.now();
  const start = last;
  const loop = () => {
    const now = performance.now();
    onFrame?.((now - start) / 1000, Math.min((now - last) / 1000, 0.1));
    last = now;
    renderer.render(scene, camera);
  };
  // Only run while the canvas is on screen.
  const visibility = new IntersectionObserver(([entry]) => {
    last = performance.now();
    renderer.setAnimationLoop(entry.isIntersecting ? loop : null);
  });
  visibility.observe(el);

  const disposers: (() => void)[] = [];

  return {
    renderer,
    scene,
    camera,
    target,
    materials,
    reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    touch: window.matchMedia("(pointer: coarse)").matches,
    /** Called every frame with elapsed seconds and the time since the last frame. */
    setFrame: (fn: (seconds: number, delta: number) => void) => {
      onFrame = fn;
    },
    onDispose: (fn: () => void) => disposers.push(fn),
    dispose: () => {
      visibility.disconnect();
      sizeWatch.disconnect();
      themeWatch.disconnect();
      renderer.setAnimationLoop(null);
      disposers.forEach((fn) => fn());
      const owned = new Set<THREE.Material>(Object.values(materials));
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Line) {
          object.geometry.dispose();
          for (const material of [object.material].flat()) owned.add(material);
        }
      });
      owned.forEach((material) => {
        if ("map" in material && material.map instanceof THREE.Texture) material.map.dispose();
        material.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
};

export type Stage = ReturnType<typeof createStage>;

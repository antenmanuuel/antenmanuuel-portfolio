import { useEffect, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { buildChicago } from "@/components/three/chicago";
import { buildNewYork } from "@/components/three/newYork";
import { createStage, makeKit, type Stage } from "@/lib/stage3d";

/*
 * The footer scene: New York on the left, Chicago on the right, and a plane flying the
 * dotted arc between them, the same move the footer line drawing shows.
 */

const NY_X = -78;
const CHICAGO_X = 52;
// The plane leaves above Manhattan and lands above the Loop.
const FLIGHT = new THREE.QuadraticBezierCurve3(
  new THREE.Vector3(NY_X + 4, 16, 6),
  new THREE.Vector3((NY_X + CHICAGO_X) / 2 + 8, 58, 4),
  new THREE.Vector3(CHICAGO_X + 4, 16, 14),
);
const FLIGHT_SECONDS = 10;

interface Props {
  /** Shown instead of the model if WebGL is not available. */
  fallback: ReactNode;
}

const CitiesSkyline3D = ({ fallback }: Props) => {
  const host = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    let stage: Stage;
    try {
      stage = createStage(el, {
        fov: 30,
        position: [6, 88, 220],
        target: [6, 10, 0],
        far: 1000,
        // Pull back on narrow screens so both cities fit.
        fit: (aspect) => Math.min(1, aspect / 2.6) * 1.12,
      });
    } catch {
      setFailed(true);
      return;
    }
    const { scene, camera, renderer, materials, reducedMotion, touch } = stage;

    const newYork = buildNewYork(materials).group;
    newYork.position.x = NY_X;
    const chicago = buildChicago(materials);
    chicago.group.position.x = CHICAGO_X;
    scene.add(newYork, chicago.group);

    // The flight path, dotted, and a small plane.
    const path = new THREE.Line(new THREE.BufferGeometry().setFromPoints(FLIGHT.getPoints(80)), materials.path);
    path.computeLineDistances();
    scene.add(path);

    const plane = new THREE.Group();
    const { add } = makeKit(plane, materials);
    const body = new THREE.CylinderGeometry(0.55, 0.4, 6, 10);
    body.rotateX(Math.PI / 2);
    add(body, "building", 0, 0, 0);
    add(new THREE.BoxGeometry(7, 0.18, 1.4), "building", 0, 0, 0.3);
    add(new THREE.BoxGeometry(2.6, 0.14, 0.8), "building", 0, 0, -2.5);
    add(new THREE.BoxGeometry(0.14, 1.3, 0.9), "wheel", 0, 0.7, -2.5);
    scene.add(plane);

    const flyTo = (t: number) => {
      const point = FLIGHT.getPointAt(Math.min(t, 0.999));
      plane.position.copy(point);
      plane.lookAt(FLIGHT.getPointAt(Math.min(t + 0.001, 1)));
    };
    flyTo(0.5);

    // Drag to turn a little. No zoom or pan, so the page scroll is never captured.
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(stage.target);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.minAzimuthAngle = -0.7;
    controls.maxAzimuthAngle = 0.7;
    controls.minPolarAngle = 0.7;
    controls.maxPolarAngle = 1.3;
    // On touch screens a swipe should scroll the page, so the scene stays still there.
    if (touch) {
      controls.enabled = false;
      renderer.domElement.style.touchAction = "auto";
    } else {
      renderer.domElement.style.cursor = "grab";
    }
    controls.update();
    stage.onDispose(() => controls.dispose());

    stage.setFrame((seconds) => {
      if (!reducedMotion) {
        chicago.placeTrain(seconds);
        // Fly, then wait a moment over Chicago before the next flight.
        flyTo(Math.min(((seconds % (FLIGHT_SECONDS + 2)) / FLIGHT_SECONDS), 1));
      }
      controls.update();
    });
    renderer.render(scene, camera);

    return stage.dispose;
  }, []);

  if (failed) return <>{fallback}</>;
  return (
    <div
      ref={host}
      role="img"
      aria-label="A 3D model of New York and Chicago with a plane flying between them. New York shows the Empire State Building, the Chrysler Building, One World Trade Center, Central Park, the Brooklyn Bridge and the Statue of Liberty. Chicago shows Willis Tower, the Hancock Center, Marina City, the river, Navy Pier and an L train on the Loop."
      className="h-full w-full"
    />
  );
};

export default CitiesSkyline3D;

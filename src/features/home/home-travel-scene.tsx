"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type SceneProps = { progressRef: { current: number }; labels: string[][]; active: number };
type Station = { group: THREE.Group; route: THREE.Vector3; halo: THREE.Mesh };

const colors = { ink: 0x17241e, forest: 0x30483b, green: 0x687e68, gold: 0xd4b77f, cream: 0xf2ede1, pale: 0xd8d3c5, sky: 0x92a3a0 };

function material(color: number, roughness = 0.72, metalness = 0.04) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

function box(group: THREE.Group, size: [number, number, number], position: [number, number, number], color: number, mat = material(color)) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), mat);
  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);
  return mesh;
}

function cylinder(group: THREE.Group, top: number, bottom: number, height: number, position: [number, number, number], color: number, radialSegments = 24) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(top, bottom, height, radialSegments), material(color));
  mesh.position.set(...position);
  mesh.castShadow = true;
  group.add(mesh);
  return mesh;
}

function makeStation(index: number): { group: THREE.Group; halo: THREE.Mesh } {
  const station = new THREE.Group();
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.38, 0.22, 48), material(colors.pale, 0.86));
  pad.position.y = 0.12;
  pad.receiveShadow = true;
  pad.castShadow = true;
  station.add(pad);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.72, 1.78, 0.06, 48), material(colors.gold, 0.46, 0.32));
  base.position.y = 0.27;
  station.add(base);

  if (index === 0) {
    // A simplified Kaaba and the surrounding minarets.
    box(station, [1.5, 1.38, 1.5], [0, 1.02, 0], 0x20231f);
    box(station, [1.52, 0.13, 1.52], [0, 1.48, 0], colors.gold);
    box(station, [0.25, 0.43, 0.035], [0.52, 0.83, 0.77], colors.gold);
    for (const [x, z] of [[-1.48, -1.28], [1.48, -1.28], [-1.48, 1.28], [1.48, 1.28]]) {
      cylinder(station, 0.12, 0.16, 1.42, [x, 1.01, z], colors.cream, 16);
      cylinder(station, 0.2, 0.12, 0.12, [x, 1.79, z], colors.gold, 16);
      cylinder(station, 0.04, 0.2, 0.42, [x, 2.05, z], colors.cream, 16);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.2, 12), material(colors.gold));
      tip.position.set(x, 2.36, z);
      station.add(tip);
    }
  } else if (index === 1) {
    // Layered pagoda roofs with lantern-like warm details.
    box(station, [0.56, 2.12, 0.56], [0, 1.38, 0], 0x886c50);
    for (let level = 0; level < 3; level += 1) {
      const y = 0.7 + level * 0.78;
      const roof = new THREE.Mesh(new THREE.ConeGeometry(1.32 - level * 0.18, 0.34, 4), material(level === 1 ? 0x9d7758 : colors.forest));
      roof.rotation.y = Math.PI / 4;
      roof.position.y = y;
      roof.castShadow = true;
      station.add(roof);
      box(station, [0.9 - level * 0.16, 0.46, 0.9 - level * 0.16], [0, y - 0.38, 0], level === 1 ? colors.gold : 0xc9b99c);
    }
    cylinder(station, 0.035, 0.07, 0.7, [0, 2.75, 0], colors.gold, 12);
  } else if (index === 2) {
    // Small sculptural passenger aircraft.
    const plane = new THREE.Group();
    station.add(plane);
    const fuselage = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.25, 2.9, 20), material(colors.cream, 0.34, 0.28));
    fuselage.rotation.z = Math.PI / 2;
    fuselage.position.y = 1.03;
    plane.add(fuselage);
    box(plane, [0.9, 0.09, 2.15], [-0.2, 0.96, 0], colors.gold);
    box(plane, [0.62, 0.08, 0.92], [-1.02, 1.04, 0], colors.cream);
    box(plane, [0.42, 0.07, 0.68], [-1.25, 1.08, 0], colors.gold);
    for (const z of [-0.95, 0.95]) {
      const engine = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.48, 16), material(colors.sky, 0.36, 0.35));
      engine.rotation.x = Math.PI / 2;
      engine.position.set(-0.28, 0.64, z);
      plane.add(engine);
    }
    plane.rotation.y = -0.28;
    plane.rotation.z = 0.12;
  } else if (index === 3) {
    // Green travel document with restrained gold embossing.
    const passport = box(station, [1.38, 1.82, 0.18], [0, 1.25, 0], 0x355742);
    passport.rotation.y = -0.22;
    const spine = box(station, [0.12, 1.82, 0.2], [-0.58, 1.25, 0.02], colors.gold);
    spine.rotation.y = -0.22;
    const seal = new THREE.Mesh(new THREE.CircleGeometry(0.29, 32), material(colors.gold, 0.42, 0.32));
    seal.position.set(0.05, 1.43, 0.11);
    station.add(seal);
    const innerSeal = new THREE.Mesh(new THREE.CircleGeometry(0.2, 32), material(0x355742));
    innerSeal.position.set(0.05, 1.43, 0.13);
    station.add(innerSeal);
    for (let i = 0; i < 3; i += 1) box(station, [0.62, 0.025, 0.025], [0.03, 0.94 - i * 0.1, 0.12], colors.gold);
  } else if (index === 4) {
    // Boutique hotel with lit windows and a covered entry.
    box(station, [1.85, 2.24, 1.25], [0, 1.4, 0], 0xbcae96);
    box(station, [2.06, 0.18, 1.45], [0, 2.62, 0], colors.forest);
    for (const x of [-0.58, 0, 0.58]) {
      for (const y of [1.95, 1.3, 0.66]) box(station, [0.23, 0.3, 0.035], [x, y, 0.64], colors.gold);
    }
    box(station, [0.44, 0.8, 0.06], [0, 0.8, 0.68], colors.forest);
    for (const x of [-0.92, 0.92]) cylinder(station, 0.1, 0.1, 0.58, [x, 0.54, 0.9], colors.gold, 12);
  } else if (index === 5) {
    // Protective shield, modeled with a beveled 3D outline.
    const shape = new THREE.Shape();
    shape.moveTo(-0.9, 0.72);
    shape.quadraticCurveTo(0, 1.15, 0.9, 0.72);
    shape.lineTo(0.76, -0.28);
    shape.quadraticCurveTo(0.56, -0.92, 0, -1.18);
    shape.quadraticCurveTo(-0.56, -0.92, -0.76, -0.28);
    shape.closePath();
    const shield = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.2, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.08, bevelThickness: 0.06 }), material(colors.forest, 0.38, 0.14));
    shield.position.set(0, 1.45, -0.1);
    shield.castShadow = true;
    station.add(shield);
    const check = new THREE.Group();
    station.add(check);
    box(check, [0.16, 0.54, 0.08], [-0.2, 1.44, 0.17], colors.gold).rotation.z = -0.72;
    box(check, [0.16, 0.91, 0.08], [0.18, 1.5, 0.18], colors.gold).rotation.z = 0.64;
  } else {
    // Gulf skyline and a compact travel/work case.
    const buildings = [
      { x: -0.9, w: 0.56, h: 1.45, c: 0x8b9b91 },
      { x: -0.24, w: 0.5, h: 2.22, c: colors.forest },
      { x: 0.42, w: 0.56, h: 1.72, c: 0xb8a581 },
      { x: 1.05, w: 0.4, h: 1.18, c: 0x748b85 },
    ];
    for (const building of buildings) {
      box(station, [building.w, building.h, 0.58], [building.x, 0.34 + building.h / 2, -0.18], building.c);
      for (let floor = 0; floor < Math.floor(building.h * 2); floor += 1) box(station, [building.w * 0.55, 0.035, 0.02], [building.x, 0.56 + floor * 0.37, 0.13], colors.gold);
    }
    box(station, [0.85, 0.54, 0.58], [0.15, 0.62, 0.97], 0x806c50);
    box(station, [0.38, 0.12, 0.06], [0.15, 0.98, 1.25], colors.gold);
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.035, 8, 20, Math.PI), material(colors.gold));
    handle.rotation.z = Math.PI;
    handle.position.set(0.15, 1.02, 1.24);
    station.add(handle);
  }

  const halo = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.022, 8, 80), new THREE.MeshBasicMaterial({ color: colors.gold, transparent: true, opacity: 0.52 }));
  halo.rotation.x = -Math.PI / 2;
  halo.position.y = 0.31;
  station.add(halo);
  return { group: station, halo };
}

export function HomeTravelScene({ progressRef, labels, active }: SceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 761 ? 1.1 : 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = window.innerWidth >= 761;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.setAttribute("aria-hidden", "true");
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(31, 1, 0.1, 120);
    const stations: Station[] = [];
    const spacing = 12;
    for (let index = 0; index < 7; index += 1) {
      const { group, halo } = makeStation(index);
      const z = index % 2 === 0 ? -1.7 : 1.7;
      group.position.set(index * spacing, 0, z);
      scene.add(group);
      const routePosition = new THREE.Vector3(index * spacing, 0, z);
      stations.push({ group, route: routePosition, halo });
    }

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(100, 34), new THREE.MeshStandardMaterial({ color: colors.cream, roughness: 1, transparent: true, opacity: 0.72 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(spacing * 3, -0.08, 0);
    floor.receiveShadow = true;
    scene.add(floor);

    const gridDotGeometry = new THREE.SphereGeometry(0.028, 7, 6);
    const gridDotMaterial = new THREE.MeshBasicMaterial({ color: 0x718078, transparent: true, opacity: 0.28, depthWrite: false });
    const columns = 48;
    const rows = 15;
    const grid = new THREE.InstancedMesh(gridDotGeometry, gridDotMaterial, columns * rows);
    const dotTransform = new THREE.Object3D();
    let dotIndex = 0;
    for (let column = 0; column < columns; column += 1) {
      for (let row = 0; row < rows; row += 1) {
        dotTransform.position.set(-16 + column * 2.2, -0.025, -16 + row * 2.25);
        dotTransform.updateMatrix();
        grid.setMatrixAt(dotIndex, dotTransform.matrix);
        dotIndex += 1;
      }
    }
    grid.instanceMatrix.needsUpdate = true;
    scene.add(grid);

    const points = stations.map((station) => station.route.clone().add(new THREE.Vector3(0, 0.05, 0)));
    const curve = new THREE.CatmullRomCurve3(points);
    const route = new THREE.Mesh(new THREE.TubeGeometry(curve, 320, 0.042, 8, false), new THREE.MeshStandardMaterial({ color: colors.gold, emissive: 0x7a5f35, emissiveIntensity: 0.34, roughness: 0.38 }));
    route.position.y = 0.2;
    scene.add(route);

    const backgroundRoutes: Array<{ curve: THREE.CatmullRomCurve3; material: THREE.MeshBasicMaterial; phase: number }> = [];
    for (let offset = -7; offset <= 7; offset += 1.4) {
      const parallelPoints = points.map((point, index) => point.clone().add(new THREE.Vector3(0, 0.1, offset + (index % 2 === 0 ? -0.18 : 0.18))));
      const parallel = new THREE.CatmullRomCurve3(parallelPoints);
      const accent = Math.abs(offset) < 0.2;
      const lineMaterial = new THREE.MeshBasicMaterial({ color: accent ? 0x93b7bd : 0x9ba49e, transparent: true, opacity: accent ? 0.58 : 0.3, depthWrite: false });
      scene.add(new THREE.Mesh(new THREE.TubeGeometry(parallel, 280, accent ? 0.022 : 0.012, 5, false), lineMaterial));
      backgroundRoutes.push({ curve: parallel, material: lineMaterial, phase: (offset + 7) / 14 });
    }

    const tracePulses: Array<{ line: THREE.Line; curve: THREE.CatmullRomCurve3; phase: number; speed: number; length: number; material: THREE.LineBasicMaterial }> = [];
    backgroundRoutes.forEach((track, routeIndex) => {
      if (routeIndex % 2 !== 0) return;
      for (let pulseIndex = 0; pulseIndex < 2; pulseIndex += 1) {
        const pointCount = 18;
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(pointCount * 3), 3).setUsage(THREE.DynamicDrawUsage));
        const pulseMaterial = new THREE.LineBasicMaterial({ color: (routeIndex + pulseIndex) % 3 === 0 ? 0x57b6d2 : 0xd7bd83, transparent: true, opacity: 0.7, depthWrite: false });
        const line = new THREE.Line(geometry, pulseMaterial);
        line.frustumCulled = false;
        scene.add(line);
        tracePulses.push({ line, curve: track.curve, phase: (pulseIndex * 0.48 + track.phase * 0.72) % 1, speed: 0.075 + (routeIndex % 3) * 0.009, length: 0.052, material: pulseMaterial });
      }
    });

    for (let index = 0; index < stations.length - 1; index += 1) {
      const anchor = stations[index].route;
      for (const side of [-1, 1]) {
        const start = anchor.clone().add(new THREE.Vector3(0, 0.22, side * 0.65));
        const mid = anchor.clone().add(new THREE.Vector3(2.1, 0.22, side * 2.5));
        const end = anchor.clone().add(new THREE.Vector3(4.2, 0.22, side * 2.8));
        const branch = new THREE.QuadraticBezierCurve3(start, mid, end);
        const trace = new THREE.Mesh(new THREE.TubeGeometry(branch, 28, 0.012, 5, false), new THREE.MeshBasicMaterial({ color: colors.forest, transparent: true, opacity: 0.2 }));
        scene.add(trace);
      }
    }

    const travelMarker = new THREE.Mesh(new THREE.SphereGeometry(0.105, 18, 12), new THREE.MeshStandardMaterial({ color: 0xffedc9, emissive: colors.gold, emissiveIntensity: 1.5, roughness: 0.2 }));
    const travelEcho = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 10), new THREE.MeshBasicMaterial({ color: colors.forest, transparent: true, opacity: 0.62 }));
    scene.add(travelMarker, travelEcho);
    const ambientSparks = backgroundRoutes.filter((_, index) => index % 2 === 0).map((track, index) => {
      const sparkMaterial = new THREE.MeshBasicMaterial({ color: index % 3 === 0 ? 0x92c4c9 : 0xd9c08b, transparent: true, opacity: 0.78, depthWrite: false });
      const spark = new THREE.Mesh(new THREE.SphereGeometry(index % 3 === 0 ? 0.047 : 0.034, 12, 8), sparkMaterial);
      scene.add(spark);
      return { mesh: spark, material: sparkMaterial, curve: track.curve, phase: track.phase, speed: 0.045 + (index % 4) * 0.009 };
    });

    for (let index = 0; index < 7; index += 1) {
      const position = stations[index].route;
      const marker = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.018, 6, 48), new THREE.MeshBasicMaterial({ color: colors.forest, transparent: true, opacity: 0.32 }));
      marker.rotation.x = -Math.PI / 2;
      marker.position.set(position.x, 0.34, position.z);
      scene.add(marker);
    }

    scene.add(new THREE.HemisphereLight(0xffffff, 0xb9b29f, 2.1));
    const key = new THREE.DirectionalLight(0xfff2d7, 3.2);
    key.position.set(-8, 15, 12);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -12;
    key.shadow.camera.right = 12;
    key.shadow.camera.top = 12;
    key.shadow.camera.bottom = -12;
    key.shadow.bias = -0.0003;
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xc7d7d3, 1.4);
    fill.position.set(12, 8, -12);
    scene.add(fill);

    const focus = new THREE.Vector3();
    let position = 0;
    let previousTime = 0;
    let frame = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const resize = () => {
      const width = host.clientWidth;
      const height = host.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      camera.setViewOffset(width, height, width < 761 ? -width * 0.035 : -width * 0.1, 0, width, height);
      renderer.setSize(width, height, false);
      key.shadow.mapSize.set(width < 950 ? 512 : 1024, width < 950 ? 512 : 1024);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(host);

    const render = (time: number) => {
      frame = window.requestAnimationFrame(render);
      if (document.hidden) return;
      const raw = THREE.MathUtils.clamp(progressRef.current, 0, 1) * (stations.length - 1);
      const index = Math.min(Math.floor(raw), stations.length - 2);
      const between = raw - index;
      const eased = THREE.MathUtils.smootherstep(between, 0.12, 0.88);
      const target = index + eased;
      const delta = Math.min((time - previousTime) / 1000, 0.05);
      position = reducedMotion ? target : THREE.MathUtils.damp(position, target, 5.8, delta);
      previousTime = time;

      const stationIndex = Math.min(Math.floor(position), stations.length - 2);
      const blend = position - stationIndex;
      const from = stations[stationIndex].route;
      const to = stations[stationIndex + 1].route;
      focus.lerpVectors(from, to, THREE.MathUtils.smoothstep(blend, 0.28, 0.72));
      const glide = reducedMotion ? 0 : Math.sin(Math.min(Math.abs(position - Math.round(position)) * 2, 1) * Math.PI / 2);
      const compact = host.clientWidth < 761;
      const cameraDistance = (compact ? 15 : 12) + glide * (compact ? 0.8 : 1.6);
      camera.position.set(focus.x + cameraDistance * (compact ? 0.2 : 0.32), (compact ? 8.8 : 7.1) + glide * 0.6, focus.z + cameraDistance * (compact ? 0.76 : 0.7));
      camera.lookAt(focus.x - (compact ? 0.55 : 2.8), 0.75, focus.z);

      const routeProgress = THREE.MathUtils.clamp(position / (stations.length - 1), 0, 1);
      travelMarker.position.copy(curve.getPoint(routeProgress));
      travelMarker.position.y += 0.3;
      travelEcho.position.copy(curve.getPoint(Math.max(0, routeProgress - 0.035)));
      travelEcho.position.y += 0.27;

      const ambientClock = time / 1000;
      if (!reducedMotion) {
        gridDotMaterial.opacity = 0.22 + (Math.sin(ambientClock * 0.42) + 1) * 0.045;
        backgroundRoutes.forEach((track, index) => {
          const base = Math.abs(index - Math.floor(backgroundRoutes.length / 2)) < 1 ? 0.5 : 0.2;
          track.material.opacity = base + (Math.sin(ambientClock * 0.72 - index * 0.53) + 1) * 0.055;
        });
        ambientSparks.forEach(({ mesh, material: sparkMaterial, curve: sparkCurve, phase, speed }, index) => {
          const sparkProgress = (ambientClock * speed + phase + index * 0.13) % 1;
          mesh.position.copy(sparkCurve.getPoint(sparkProgress));
          mesh.position.y += 0.18 + Math.sin(ambientClock * 1.5 + index) * 0.045;
          const glow = 0.44 + (Math.sin(ambientClock * 2.2 + index * 1.6) + 1) * 0.2;
          sparkMaterial.opacity = glow;
          mesh.scale.setScalar(0.8 + glow * 0.42);
        });
        tracePulses.forEach(({ line, curve: traceCurve, phase, speed, length, material: pulseMaterial }, index) => {
          const positions = line.geometry.getAttribute("position") as THREE.BufferAttribute;
          const progress = (ambientClock * speed + phase) % 1;
          for (let pointIndex = 0; pointIndex < positions.count; pointIndex += 1) {
            const along = (pointIndex / (positions.count - 1)) * length;
            const point = traceCurve.getPoint((progress + along) % 1);
            positions.setXYZ(pointIndex, point.x, point.y + 0.16, point.z);
          }
          positions.needsUpdate = true;
          pulseMaterial.opacity = 0.46 + (Math.sin(ambientClock * 2.1 + index * 0.8) + 1) * 0.18;
        });
      }

      stations.forEach((station, stationAt) => {
        const proximity = Math.max(0, 1 - Math.abs(position - stationAt));
        const scale = 0.9 + proximity * 0.1;
        station.group.scale.setScalar(scale);
        station.group.position.y = reducedMotion ? 0 : Math.sin(time * 0.00135 + stationAt * 0.8) * 0.055 * proximity;
        const haloMaterial = station.halo.material as THREE.MeshBasicMaterial;
        haloMaterial.opacity = 0.2 + proximity * 0.65;
        station.halo.scale.setScalar(1 + proximity * (reducedMotion ? 0.05 : 0.11 + Math.sin(time * 0.003) * 0.025));
        if (!reducedMotion) station.group.rotation.y = Math.sin(time * 0.00028 + stationAt * 0.65) * 0.025 * proximity;
      });
      renderer.render(scene, camera);
    };
    frame = window.requestAnimationFrame(render);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Line) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((entry) => entry.dispose());
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [progressRef]);

  return (
    <>
      <div aria-hidden="true" className="home-travel-scene" ref={hostRef} />
      <div aria-hidden="true" className="home-travel-scene-labels">
        {(labels[active] ?? labels[0] ?? []).slice(0, 2).map((label, labelIndex) => (
          <span className={`home-travel-scene-label home-travel-scene-label-${labelIndex + 1}`} key={`${active}-${labelIndex}`}>{label}</span>
        ))}
      </div>
    </>
  );
}

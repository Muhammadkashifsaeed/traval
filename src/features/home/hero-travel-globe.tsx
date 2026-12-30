"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

function pointOnGlobe(latitude: number, longitude: number, radius: number) {
  const lat = THREE.MathUtils.degToRad(latitude);
  const lng = THREE.MathUtils.degToRad(longitude);
  return new THREE.Vector3(
    radius * Math.cos(lat) * Math.sin(lng),
    radius * Math.sin(lat),
    radius * Math.cos(lat) * Math.cos(lng),
  );
}

export function HeroTravelGlobe() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
    camera.position.set(0, 0, 7);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      return;
    }
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.setAttribute("aria-hidden", "true");
    host.appendChild(renderer.domElement);

    const globe = new THREE.Group();
    scene.add(globe);

    const radius = 1.68;
    const shell = new THREE.Mesh(
      new THREE.SphereGeometry(radius, 48, 32),
      new THREE.MeshBasicMaterial({ color: 0x23342c, transparent: true, opacity: 0.07, depthWrite: false }),
    );
    globe.add(shell);

    const gridMaterial = new THREE.LineBasicMaterial({ color: 0xd8c19a, transparent: true, opacity: 0.28, depthWrite: false });
    const addLine = (points: THREE.Vector3[], opacity = 0.28) => {
      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(points),
        gridMaterial.clone(),
      );
      (line.material as THREE.LineBasicMaterial).opacity = opacity;
      globe.add(line);
    };

    for (let latitude = -60; latitude <= 60; latitude += 30) {
      const points: THREE.Vector3[] = [];
      for (let step = 0; step <= 96; step += 1) points.push(pointOnGlobe(latitude, -180 + (step / 96) * 360, radius + 0.008));
      addLine(points, latitude === 0 ? 0.36 : 0.21);
    }

    for (let longitude = -150; longitude < 180; longitude += 30) {
      const points: THREE.Vector3[] = [];
      for (let step = 0; step <= 64; step += 1) points.push(pointOnGlobe(-90 + (step / 64) * 180, longitude, radius + 0.008));
      addLine(points, longitude % 60 === 0 ? 0.28 : 0.18);
    }

    const routes = [
      { from: [22, 55], to: [35, 135] },
      { from: [22, 55], to: [31, 121] },
      { from: [22, 55], to: [13, 100] },
    ].map(({ from, to }) => {
      const start = pointOnGlobe(from[0], from[1], radius + 0.02);
      const end = pointOnGlobe(to[0], to[1], radius + 0.02);
      const control = start.clone().add(end).normalize().multiplyScalar(radius + 0.38);
      const curve = new THREE.QuadraticBezierCurve3(start, control, end);
      const route = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(curve.getPoints(42)),
        new THREE.LineBasicMaterial({ color: 0xf0d39c, transparent: true, opacity: 0.34, depthWrite: false }),
      );
      globe.add(route);

      const pulseMaterial = new THREE.LineBasicMaterial({ color: 0xffe4b6, transparent: true, opacity: 0.86, depthWrite: false });
      const pulse = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(Array.from({ length: 8 }, () => new THREE.Vector3())),
        pulseMaterial,
      );
      pulse.frustumCulled = false;
      globe.add(pulse);
      return { curve, pulse, pulseMaterial };
    });

    const resize = () => {
      const width = host.clientWidth;
      const height = host.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      const compact = width < 720;
      globe.scale.setScalar(compact ? 0.66 : 1);
      globe.position.set(compact ? 0.25 : Math.min(2.35, (width / height) * 1.08), compact ? -0.3 : 0.02, 0);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(host);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let elapsed = 0;
    let previousTime = 0;
    const render = (time: number) => {
      frame = window.requestAnimationFrame(render);
      if (document.hidden) return;
      if (!reduceMotion) {
        elapsed += Math.min((time - previousTime) / 1000, 0.05);
        globe.rotation.y = Math.sin(elapsed * 0.13) * 0.12 + elapsed * 0.025;
        globe.rotation.x = -0.08 + Math.sin(elapsed * 0.18) * 0.025;
        routes.forEach(({ curve, pulse, pulseMaterial }, index) => {
          const progress = (elapsed * 0.11 + index * 0.31) % 0.9;
          const positions = pulse.geometry.getAttribute("position") as THREE.BufferAttribute;
          for (let pointIndex = 0; pointIndex < positions.count; pointIndex += 1) {
            const along = (pointIndex / (positions.count - 1)) * 0.1;
            const point = curve.getPoint(progress + along);
            positions.setXYZ(pointIndex, point.x, point.y, point.z);
          }
          positions.needsUpdate = true;
          pulseMaterial.opacity = 0.58 + (Math.sin(elapsed * 2 + index) + 1) * 0.16;
        });
      }
      previousTime = time;
      renderer.render(scene, camera);
      if (reduceMotion) window.cancelAnimationFrame(frame);
    };
    frame = window.requestAnimationFrame(render);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Line) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div aria-hidden="true" className="hero-travel-globe" ref={hostRef} />;
}

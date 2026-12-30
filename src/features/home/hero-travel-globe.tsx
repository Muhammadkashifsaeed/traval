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

    const resize = () => {
      const width = host.clientWidth;
      const height = host.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      const compact = width < 720;
      globe.scale.setScalar(compact ? 0.74 : 1.16);
      globe.position.set(compact ? 0.25 : Math.min(2.05, (width / height) * 0.98), compact ? -0.3 : 0.02, 0);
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
        globe.rotation.y = elapsed * 0.018;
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

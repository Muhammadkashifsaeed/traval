"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

function createGlobeTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const context = canvas.getContext("2d");
  if (!context) return null;

  const ocean = context.createLinearGradient(0, 0, 0, canvas.height);
  ocean.addColorStop(0, "#31463a");
  ocean.addColorStop(0.5, "#273c32");
  ocean.addColorStop(1, "#1d3029");
  context.fillStyle = ocean;
  context.fillRect(0, 0, canvas.width, canvas.height);

  const continents = [
    [[72, 139], [91, 111], [124, 91], [165, 78], [204, 91], [235, 113], [247, 140], [227, 161], [212, 181], [194, 185], [183, 212], [163, 233], [143, 225], [128, 205], [112, 194], [101, 171], [83, 163]],
    [[248, 70], [271, 57], [294, 65], [305, 88], [293, 111], [272, 119], [256, 103]],
    [[218, 211], [244, 222], [260, 246], [264, 274], [257, 301], [266, 329], [254, 361], [245, 390], [232, 419], [221, 399], [215, 367], [203, 340], [202, 309], [191, 280], [197, 252]],
    [[452, 127], [470, 111], [490, 112], [505, 122], [500, 136], [482, 143], [467, 139]],
    [[468, 150], [497, 145], [523, 158], [538, 180], [535, 207], [522, 234], [514, 264], [500, 293], [486, 279], [478, 250], [468, 220], [461, 187]],
    [[504, 119], [531, 99], [564, 88], [599, 83], [630, 96], [661, 98], [691, 111], [721, 119], [750, 136], [782, 144], [809, 165], [801, 183], [778, 190], [760, 178], [737, 187], [716, 181], [699, 199], [680, 210], [663, 196], [648, 207], [629, 198], [616, 217], [594, 212], [582, 195], [558, 187], [544, 168], [523, 161]],
    [[599, 212], [619, 216], [632, 232], [633, 251], [620, 268], [612, 246]],
    [[674, 210], [694, 213], [710, 228], [718, 245], [709, 256], [698, 247], [688, 231]],
    [[758, 292], [784, 285], [808, 295], [824, 312], [816, 329], [793, 338], [771, 329], [757, 312]],
    [[827, 321], [834, 333], [831, 350], [824, 341]],
  ];

  context.fillStyle = "#c0b68f";
  context.strokeStyle = "rgba(239, 226, 190, 0.42)";
  context.lineWidth = 1.5;
  for (const points of continents) {
    context.beginPath();
    points.forEach(([x, y], index) => index === 0 ? context.moveTo(x, y) : context.lineTo(x, y));
    context.closePath();
    context.fill();
    context.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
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
    const globeTexture = createGlobeTexture();
    scene.add(new THREE.AmbientLight(0xffffff, 1.2));
    const keyLight = new THREE.DirectionalLight(0xf4ead1, 1.8);
    keyLight.position.set(-3, 2.5, 5);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0x758b77, 0.7);
    fillLight.position.set(4, -1.5, 1);
    scene.add(fillLight);

    const globeSurface = new THREE.Mesh(
      new THREE.SphereGeometry(radius, 96, 64),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: globeTexture ?? undefined,
        roughness: 0.82,
        metalness: 0.03,
      }),
    );
    globe.add(globeSurface);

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
      globeTexture?.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div aria-hidden="true" className="hero-travel-globe" ref={hostRef} />;
}

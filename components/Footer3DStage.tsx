'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Footer3DStage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check WebGL availability
    try {
      const testCanvas = document.createElement('canvas');
      const gl = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
      if (!gl) return;
    } catch {
      return;
    }

    // 1. Scene & Camera Setup
    const scene = new THREE.Scene();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 450;

    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 1000);
    camera.position.set(0, 3.5, 9);
    camera.lookAt(0, 0, 0);

    // 2. Renderer Setup
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // 3. Undulating 3D Cyber Wireframe Mesh Terrain
    const meshCols = 64;
    const meshRows = 40;
    const planeGeo = new THREE.PlaneGeometry(28, 16, meshCols, meshRows);
    planeGeo.rotateX(-Math.PI / 2.2);
    planeGeo.translate(0, -1.2, 0);

    const posAttr = planeGeo.attributes.position;
    const initialY = new Float32Array(posAttr.count);
    for (let i = 0; i < posAttr.count; i++) {
      initialY[i] = posAttr.getY(i);
    }

    const wireframeMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const waveMesh = new THREE.Mesh(planeGeo, wireframeMat);
    scene.add(waveMesh);

    // 4. Interactive Particle Constellation
    const particleCount = 120;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const originalPositions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      const x = (Math.random() - 0.5) * 22;
      const y = (Math.random() - 0.5) * 4 + 0.5;
      const z = (Math.random() - 0.5) * 10;
      positions[i] = x;
      positions[i + 1] = y;
      positions[i + 2] = z;
      originalPositions[i] = x;
      originalPositions[i + 1] = y;
      originalPositions[i + 2] = z;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particleMat = new THREE.PointsMaterial({
      color: 0xf0c978,
      size: 0.08,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // 5. Mouse Interaction Tracking
    const mouse3D = new THREE.Vector3(999, 999, 0);
    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const normY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      mouse3D.x = normX * 10;
      mouse3D.y = normY * 3;
      mouse3D.z = 2;
    };

    const onMouseLeave = () => {
      mouse3D.set(999, 999, 0);
    };

    container.addEventListener('mousemove', onMouseMove);
    container.addEventListener('mouseleave', onMouseLeave);

    // 6. Viewport Resize Handler
    const onResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };
    window.addEventListener('resize', onResize);

    // 7. Intersection Observer for Performance
    let isVisible = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    // 8. Render Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisible) return; // Pause when footer is not in view

      const t = clock.getElapsedTime();

      // Undulate 3D wireframe mesh
      for (let i = 0; i < posAttr.count; i++) {
        const u = posAttr.getX(i);
        const v = posAttr.getZ(i);
        const wave =
          Math.sin(u * 0.35 + t * 1.6) * 0.45 +
          Math.cos(v * 0.4 + t * 1.2) * 0.35;
        posAttr.setY(i, initialY[i] + wave);
      }
      posAttr.needsUpdate = true;

      // Update interactive particles
      const pPos = particleGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < particleCount * 3; i += 3) {
        let px = pPos.array[i];
        let py = pPos.array[i + 1];
        let pz = pPos.array[i + 2];

        // Float motion
        py += Math.sin(t * 2 + i) * 0.003;

        // Repel from cursor
        const dx = px - mouse3D.x;
        const dy = py - mouse3D.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 9) {
          const dist = Math.sqrt(distSq) || 0.001;
          const force = (3 - dist) / 3;
          velocities[i] += (dx / dist) * force * 0.05;
          velocities[i + 1] += (dy / dist) * force * 0.05;
        }

        // Return to origin spring physics
        velocities[i] += (originalPositions[i] - px) * 0.03;
        velocities[i + 1] += (originalPositions[i + 1] - py) * 0.03;

        // Friction damping
        velocities[i] *= 0.88;
        velocities[i + 1] *= 0.88;

        pPos.array[i] += velocities[i];
        pPos.array[i + 1] += velocities[i + 1];
        pPos.array[i + 2] = pz;
      }
      pPos.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    // 9. Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();

      container.removeEventListener('mousemove', onMouseMove);
      container.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('resize', onResize);

      planeGeo.dispose();
      wireframeMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();

      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="footer-3d-stage-container"
      aria-hidden="true"
    />
  );
}

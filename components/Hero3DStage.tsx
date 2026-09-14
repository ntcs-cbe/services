'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export default function Hero3DStage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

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
    const width = container.clientWidth || 480;
    const height = container.clientHeight || 420;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
    camera.position.set(0, 0.8, 6.2);

    // 2. Renderer Setup
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // 3. Dynamic Phone & Laptop Screen Canvas Textures
    // A. Phone Screen Texture
    const phoneScreenCanvas = document.createElement('canvas');
    phoneScreenCanvas.width = 512;
    phoneScreenCanvas.height = 1024;
    const phoneCtx = phoneScreenCanvas.getContext('2d');

    const phoneTexture = new THREE.CanvasTexture(phoneScreenCanvas);
    phoneTexture.anisotropy = 4;

    // B. Laptop Screen Texture
    const laptopScreenCanvas = document.createElement('canvas');
    laptopScreenCanvas.width = 1024;
    laptopScreenCanvas.height = 640;
    const laptopCtx = laptopScreenCanvas.getContext('2d');

    const laptopTexture = new THREE.CanvasTexture(laptopScreenCanvas);
    laptopTexture.anisotropy = 4;

    // Function to render animated HUD on Phone Screen
    const drawPhoneScreen = (time: number) => {
      if (!phoneCtx) return;
      // Background gradient
      const grad = phoneCtx.createLinearGradient(0, 0, 0, 1024);
      grad.addColorStop(0, '#0c1524');
      grad.addColorStop(0.5, '#070b12');
      grad.addColorStop(1, '#0e1f38');
      phoneCtx.fillStyle = grad;
      phoneCtx.fillRect(0, 0, 512, 1024);

      // Top Status Bar
      phoneCtx.fillStyle = 'rgba(255,255,255,0.7)';
      phoneCtx.font = '600 24px monospace';
      phoneCtx.fillText('NT-LAB DIAGNOSTICS', 36, 68);
      phoneCtx.fillText('100%', 430, 68);

      // Status indicator ring
      phoneCtx.beginPath();
      phoneCtx.arc(256, 320, 110, 0, Math.PI * 2);
      phoneCtx.strokeStyle = 'rgba(34, 211, 238, 0.2)';
      phoneCtx.lineWidth = 14;
      phoneCtx.stroke();

      // Progress arc
      const progress = (Math.sin(time * 1.5) * 0.05 + 0.984) * Math.PI * 2;
      phoneCtx.beginPath();
      phoneCtx.arc(256, 320, 110, -Math.PI / 2, -Math.PI / 2 + progress);
      phoneCtx.strokeStyle = '#22d3ee';
      phoneCtx.lineWidth = 14;
      phoneCtx.lineCap = 'round';
      phoneCtx.stroke();

      // Value inside ring
      phoneCtx.fillStyle = '#ffffff';
      phoneCtx.font = 'bold 64px monospace';
      phoneCtx.textAlign = 'center';
      phoneCtx.fillText('98.4%', 256, 315);
      phoneCtx.font = '500 20px monospace';
      phoneCtx.fillStyle = '#22d3ee';
      phoneCtx.fillText('SYSTEM HEALTH', 256, 355);

      // Oscilloscope wave
      phoneCtx.strokeStyle = '#f0c978';
      phoneCtx.lineWidth = 4;
      phoneCtx.beginPath();
      for (let x = 40; x <= 472; x += 4) {
        const y = 560 + Math.sin((x * 0.04) + (time * 4)) * 32 * Math.cos(time * 0.8);
        if (x === 40) phoneCtx.moveTo(x, y);
        else phoneCtx.lineTo(x, y);
      }
      phoneCtx.stroke();

      // Metric bars
      phoneCtx.textAlign = 'left';
      phoneCtx.fillStyle = 'rgba(255,255,255,0.65)';
      phoneCtx.font = '500 22px monospace';
      phoneCtx.fillText('OLED PANEL: 120Hz CALIBRATED', 40, 680);
      phoneCtx.fillText('BATTERY HEALTH: OPTIMAL (100%)', 40, 740);
      phoneCtx.fillText('LOGIC BOARD: 0 SHORT CIRCUITS', 40, 800);
      phoneCtx.fillText('THERMAL SENSORS: 31.4°C STABLE', 40, 860);

      // Bottom pulse line
      const pulseWidth = ((Math.sin(time * 3) + 1) / 2) * 432;
      phoneCtx.fillStyle = 'rgba(34, 211, 238, 0.3)';
      phoneCtx.fillRect(40, 930, 432, 8);
      phoneCtx.fillStyle = '#22d3ee';
      phoneCtx.fillRect(40, 930, pulseWidth, 8);

      phoneTexture.needsUpdate = true;
    };

    // Function to render animated HUD on Laptop Screen
    const drawLaptopScreen = (time: number) => {
      if (!laptopCtx) return;
      laptopCtx.fillStyle = '#060a12';
      laptopCtx.fillRect(0, 0, 1024, 640);

      // Header Bar
      laptopCtx.fillStyle = 'rgba(15, 23, 42, 0.9)';
      laptopCtx.fillRect(0, 0, 1024, 60);
      laptopCtx.fillStyle = '#f0c978';
      laptopCtx.font = 'bold 24px monospace';
      laptopCtx.fillText('● NEW TECHNOLOGY CHIP-LEVEL HARDWARE ANALYZER v4.2', 30, 40);

      // Left column: Circuit trace schematic
      laptopCtx.strokeStyle = 'rgba(34, 211, 238, 0.4)';
      laptopCtx.lineWidth = 2;
      laptopCtx.beginPath();
      // Grid lines
      for (let x = 40; x < 500; x += 40) {
        laptopCtx.moveTo(x, 90);
        laptopCtx.lineTo(500, 90);
      }
      for (let x = 40; x < 500; x += 40) {
        laptopCtx.moveTo(x, 90);
        laptopCtx.lineTo(x, 580);
      }
      for (let y = 90; y < 580; y += 40) {
        laptopCtx.moveTo(40, y);
        laptopCtx.lineTo(500, y);
      }
      laptopCtx.stroke();

      // Active glowing trace
      laptopCtx.strokeStyle = '#22d3ee';
      laptopCtx.lineWidth = 4;
      laptopCtx.beginPath();
      laptopCtx.moveTo(40, 250);
      laptopCtx.lineTo(160, 250);
      laptopCtx.lineTo(240, 170);
      laptopCtx.lineTo(360, 170);
      laptopCtx.lineTo(440, 330);
      laptopCtx.lineTo(500, 330);
      laptopCtx.stroke();

      // Right column: Diagnostic Log
      laptopCtx.fillStyle = '#ffffff';
      laptopCtx.font = '22px monospace';
      laptopCtx.fillText('STATUS: BOARD / 04 READY', 540, 120);
      laptopCtx.fillStyle = '#66c58a';
      laptopCtx.fillText('[OK] PMIC VOLTAGE RAILS: 3.3V / 1.8V', 540, 170);
      laptopCtx.fillText('[OK] NAND FLASH CONTROLLER RESPONDING', 540, 210);
      laptopCtx.fillText('[OK] DISPLAY CONNECTOR EDP 4-LANE LOCK', 540, 250);
      laptopCtx.fillText('[OK] GPU THERMAL THROTTLING: 0.0%', 540, 290);
      laptopCtx.fillStyle = '#f0c978';
      laptopCtx.fillText('[DIAGNOSTIC] GENUINE PARTS VALIDATED', 540, 340);

      // Live bar chart
      const barBaseY = 560;
      for (let i = 0; i < 8; i++) {
        const barHeight = 40 + Math.sin(time * 3 + i * 0.8) * 35 + 40;
        laptopCtx.fillStyle = i % 2 === 0 ? '#22d3ee' : '#f0c978';
        laptopCtx.fillRect(540 + i * 54, barBaseY - barHeight, 38, barHeight);
      }

      laptopTexture.needsUpdate = true;
    };

    // 4. Lighting Rig
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x22d3ee, 3.2);
    rimLight.position.set(-5, 2, -3);
    scene.add(rimLight);

    const goldFillLight = new THREE.DirectionalLight(0xf0c978, 2.0);
    goldFillLight.position.set(3, -2, 2);
    scene.add(goldFillLight);

    // Dynamic Cursor-Tracking Point Light
    const cursorLight = new THREE.PointLight(0x38bdf8, 4.0, 12);
    cursorLight.position.set(0, 1, 3);
    scene.add(cursorLight);

    // 5. Build 3D Models & Hierarchy
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // --- Object A: 3D Smartphone ---
    const phoneGroup = new THREE.Group();

    // Phone Body (metallic chassis)
    const phoneBodyGeo = new THREE.BoxGeometry(1.28, 2.65, 0.12);
    const phoneBodyMat = new THREE.MeshStandardMaterial({
      color: 0x18202f,
      metalness: 0.88,
      roughness: 0.22,
    });
    const phoneBody = new THREE.Mesh(phoneBodyGeo, phoneBodyMat);
    phoneGroup.add(phoneBody);

    // Phone Screen with Dynamic HUD
    const phoneScreenGeo = new THREE.PlaneGeometry(1.22, 2.56);
    const phoneScreenMat = new THREE.MeshBasicMaterial({
      map: phoneTexture,
    });
    const phoneScreen = new THREE.Mesh(phoneScreenGeo, phoneScreenMat);
    phoneScreen.position.z = 0.062;
    phoneGroup.add(phoneScreen);

    // Phone Edge Bezel Ring
    const edgeBezelGeo = new THREE.BoxGeometry(1.3, 2.67, 0.02);
    const edgeBezelMat = new THREE.MeshStandardMaterial({
      color: 0xf0c978,
      metalness: 0.95,
      roughness: 0.18,
    });
    const edgeBezel = new THREE.Mesh(edgeBezelGeo, edgeBezelMat);
    edgeBezel.position.z = -0.055;
    phoneGroup.add(edgeBezel);

    // Phone Camera Module on back
    const cameraIslandGeo = new THREE.BoxGeometry(0.48, 0.58, 0.06);
    const cameraIsland = new THREE.Mesh(cameraIslandGeo, phoneBodyMat);
    cameraIsland.position.set(-0.35, 0.95, -0.08);
    phoneGroup.add(cameraIsland);

    // Dual camera lenses
    for (let i = 0; i < 2; i++) {
      const lensGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.04, 24);
      const lensMat = new THREE.MeshStandardMaterial({
        color: 0x050811,
        metalness: 0.9,
        roughness: 0.08,
      });
      const lens = new THREE.Mesh(lensGeo, lensMat);
      lens.rotation.x = Math.PI / 2;
      lens.position.set(-0.35, 1.08 - i * 0.25, -0.11);
      phoneGroup.add(lens);
    }

    phoneGroup.position.set(-0.75, 0.15, 0.4);
    phoneGroup.rotation.set(0.12, 0.42, -0.14);
    mainGroup.add(phoneGroup);

    // --- Object B: 3D Open Laptop ---
    const laptopGroup = new THREE.Group();

    // Laptop Base (Bottom chassis)
    const baseGeo = new THREE.BoxGeometry(2.5, 0.08, 1.7);
    const laptopMetalMat = new THREE.MeshStandardMaterial({
      color: 0x1e2638,
      metalness: 0.92,
      roughness: 0.28,
    });
    const laptopBase = new THREE.Mesh(baseGeo, laptopMetalMat);
    laptopGroup.add(laptopBase);

    // Backlit Keyboard area
    const kbGeo = new THREE.PlaneGeometry(2.1, 0.95);
    const kbMat = new THREE.MeshStandardMaterial({
      color: 0x111622,
      emissive: 0x22d3ee,
      emissiveIntensity: 0.25,
      roughness: 0.6,
    });
    const keyboard = new THREE.Mesh(kbGeo, kbMat);
    keyboard.rotation.x = -Math.PI / 2;
    keyboard.position.set(0, 0.042, -0.15);
    laptopGroup.add(keyboard);

    // Trackpad
    const trackpadGeo = new THREE.PlaneGeometry(0.85, 0.45);
    const trackpadMat = new THREE.MeshStandardMaterial({
      color: 0x182030,
      metalness: 0.6,
      roughness: 0.4,
    });
    const trackpad = new THREE.Mesh(trackpadGeo, trackpadMat);
    trackpad.rotation.x = -Math.PI / 2;
    trackpad.position.set(0, 0.042, 0.55);
    laptopGroup.add(trackpad);

    // Laptop Display Panel (Lid open at 112 degrees)
    const lidGroup = new THREE.Group();
    lidGroup.position.set(0, 0.04, -0.85); // Hinge pivot point

    const lidGeo = new THREE.BoxGeometry(2.5, 1.6, 0.05);
    const lidMesh = new THREE.Mesh(lidGeo, laptopMetalMat);
    lidMesh.position.set(0, 0.8, 0);
    lidGroup.add(lidMesh);

    // Laptop Screen with Diagnostics
    const laptopScreenMeshGeo = new THREE.PlaneGeometry(2.36, 1.46);
    const laptopScreenMeshMat = new THREE.MeshBasicMaterial({
      map: laptopTexture,
    });
    const laptopScreenMesh = new THREE.Mesh(laptopScreenMeshGeo, laptopScreenMeshMat);
    laptopScreenMesh.position.set(0, 0.8, 0.028);
    lidGroup.add(laptopScreenMesh);

    lidGroup.rotation.x = -0.32; // Tilted back
    laptopGroup.add(lidGroup);

    laptopGroup.position.set(0.85, -0.45, -0.25);
    laptopGroup.rotation.set(0.18, -0.48, 0.08);
    mainGroup.add(laptopGroup);

    // --- Object C: Floating Microchips (BGA/Processor dies) ---
    const chipGroup = new THREE.Group();
    const chipGeo = new THREE.BoxGeometry(0.55, 0.55, 0.08);
    const chipMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.9,
      roughness: 0.2,
      emissive: 0xf0c978,
      emissiveIntensity: 0.35,
    });
    const chipMesh = new THREE.Mesh(chipGeo, chipMat);
    chipGroup.add(chipMesh);

    // Gold Pin perimeter
    const pinRingGeo = new THREE.BoxGeometry(0.58, 0.58, 0.04);
    const pinRingMat = new THREE.MeshStandardMaterial({
      color: 0xf0c978,
      metalness: 0.98,
      roughness: 0.1,
    });
    const pinRing = new THREE.Mesh(pinRingGeo, pinRingMat);
    chipGroup.add(pinRing);

    chipGroup.position.set(1.4, 0.95, 0.7);
    chipGroup.rotation.set(0.35, -0.25, 0.5);
    mainGroup.add(chipGroup);

    // --- Object D: Holographic Orbital Ring ---
    const ringGeo = new THREE.TorusGeometry(2.8, 0.015, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.32,
      wireframe: true,
    });
    const orbitalRing = new THREE.Mesh(ringGeo, ringMat);
    orbitalRing.rotation.x = Math.PI / 2.3;
    mainGroup.add(orbitalRing);

    // --- Object E: 3D Ambient Dust Particles ---
    const particleCount = 180;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePos[i] = (Math.random() - 0.5) * 8;
      particlePos[i + 1] = (Math.random() - 0.5) * 6;
      particlePos[i + 2] = (Math.random() - 0.5) * 6;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));

    const particleMat = new THREE.PointsMaterial({
      color: 0x22d3ee,
      size: 0.04,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    setIsLoaded(true);

    // 6. Interaction State & Mouse Parallax
    let targetRotX = 0;
    let targetRotY = 0;
    let currentRotX = 0;
    let currentRotY = 0;

    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      const clientX = 'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : (e as MouseEvent).clientY;

      if (isDragging) {
        const deltaX = clientX - prevMouseX;
        const deltaY = clientY - prevMouseY;
        targetRotY += deltaX * 0.008;
        targetRotX += deltaY * 0.008;
        prevMouseX = clientX;
        prevMouseY = clientY;
        return;
      }

      const rect = container.getBoundingClientRect();
      const normX = ((clientX - rect.left) / rect.width) * 2 - 1;
      const normY = -(((clientY - rect.top) / rect.height) * 2 - 1);

      targetRotY = normX * 0.35;
      targetRotX = -normY * 0.25;

      // Move cursor point light
      cursorLight.position.x = normX * 3;
      cursorLight.position.y = normY * 2 + 1;
    };

    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      isDragging = true;
      setIsInteracting(true);
      const clientX = 'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : (e as MouseEvent).clientY;
      prevMouseX = clientX;
      prevMouseY = clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
      setIsInteracting(false);
    };

    container.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);

    container.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('touchend', onPointerUp);

    // 7. Responsive Resize Handler
    const onResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };
    window.addEventListener('resize', onResize);

    // 8. Viewport Intersection Observer (Performance Optimization)
    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    // 9. Animation Render Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisible) return; // Pause rendering if scrolled out of view

      const elapsedTime = clock.getElapsedTime();

      // Smooth lerp mouse inertia
      currentRotX += (targetRotX - currentRotX) * 0.06;
      currentRotY += (targetRotY - currentRotY) * 0.06;

      mainGroup.rotation.x = currentRotX;
      mainGroup.rotation.y = currentRotY;

      // Gentle floating physics
      phoneGroup.position.y = 0.15 + Math.sin(elapsedTime * 1.8) * 0.08;
      laptopGroup.position.y = -0.45 + Math.cos(elapsedTime * 1.5) * 0.06;

      // Floating chip orbital motion
      chipGroup.position.y = 0.95 + Math.sin(elapsedTime * 2.2) * 0.1;
      chipGroup.rotation.y += 0.015;
      chipGroup.rotation.x = Math.sin(elapsedTime * 1.2) * 0.3;

      // Orbital ring rotation
      orbitalRing.rotation.z += 0.003;

      // Particle subtle drift
      particles.rotation.y = elapsedTime * 0.03;

      // Update Screen HUDs
      drawPhoneScreen(elapsedTime);
      drawLaptopScreen(elapsedTime);

      renderer.render(scene, camera);
    };

    animate();

    // 10. Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();

      container.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);

      container.removeEventListener('touchstart', onPointerDown);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('touchend', onPointerUp);

      window.removeEventListener('resize', onResize);

      phoneScreenGeo.dispose();
      phoneScreenMat.dispose();
      phoneTexture.dispose();

      laptopScreenMeshGeo.dispose();
      laptopScreenMeshMat.dispose();
      laptopTexture.dispose();

      phoneBodyGeo.dispose();
      phoneBodyMat.dispose();
      edgeBezelGeo.dispose();
      edgeBezelMat.dispose();
      cameraIslandGeo.dispose();

      baseGeo.dispose();
      laptopMetalMat.dispose();
      kbGeo.dispose();
      kbMat.dispose();
      trackpadGeo.dispose();
      trackpadMat.dispose();
      lidGeo.dispose();

      chipGeo.dispose();
      chipMat.dispose();
      pinRingGeo.dispose();
      pinRingMat.dispose();

      ringGeo.dispose();
      ringMat.dispose();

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
      className={`hero-3d-stage-container ${isInteracting ? 'is-interacting' : ''}`}
      aria-label="Interactive 3D Hardware Diagnostic Showcase"
    >
      {!isLoaded && (
        <div className="hero-3d-placeholder">
          <div className="placeholder-spinner" />
        </div>
      )}

      {/* Floating 3D Interaction Prompt */}
      <div className="hero-3d-control-badge" aria-hidden="true">
        <span className="control-dot" />
        <span>3D HARDWARE VIEW • DRAG TO ROTATE</span>
      </div>
    </div>
  );
}

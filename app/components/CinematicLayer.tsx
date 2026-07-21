'use client';

import { useEffect, useRef } from 'react';
import styles from './CinematicLayer.module.css';

export default function CinematicLayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number | null>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const cameraOffsetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let renderer: any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let scene: any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let camera: any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let particles: any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let geometry: any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let material: any;
    let cleanupFn: (() => void) | undefined;

    async function initThree() {
      const THREE = await import('three');

      const canvasEl = canvas!;

      // Scene
      scene = new THREE.Scene();

      // Camera
      camera = new THREE.PerspectiveCamera(
        60,
        canvasEl.clientWidth / canvasEl.clientHeight,
        0.1,
        1000
      );
      camera.position.z = 5;

      // Renderer
      renderer = new THREE.WebGLRenderer({
        canvas: canvasEl,
        alpha: true,
        antialias: false,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setSize(canvasEl.clientWidth, canvasEl.clientHeight);
      renderer.setClearColor(0x000000, 0);

      // Particles
      const particleCount = 320;
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);

      // Warm orange palette
      const palette = [
        new THREE.Color(0xff8c42),
        new THREE.Color(0xffb347),
        new THREE.Color(0xfff0d0),
        new THREE.Color(0xe8892a),
        new THREE.Color(0xffe4b5),
        new THREE.Color(0x6eb5ff),
      ];

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        positions[i3]     = (Math.random() - 0.5) * 18;
        positions[i3 + 1] = (Math.random() - 0.5) * 10;
        positions[i3 + 2] = (Math.random() - 0.5) * 8 - 1;

        const col = palette[Math.floor(Math.random() * palette.length)];
        colors[i3]     = col.r;
        colors[i3 + 1] = col.g;
        colors[i3 + 2] = col.b;
      }

      geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      material = new THREE.PointsMaterial({
        size: 0.06,
        vertexColors: true,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      });

      particles = new THREE.Points(geometry, material);
      scene.add(particles);

      // Mouse parallax
      const handleMouseMove = (e: MouseEvent) => {
        mouseRef.current = {
          x: (e.clientX / window.innerWidth - 0.5) * 2,
          y: -(e.clientY / window.innerHeight - 0.5) * 2,
        };
      };
      window.addEventListener('mousemove', handleMouseMove);

      // Resize
      const handleResize = () => {
        const w = canvasEl.clientWidth;
        const h = canvasEl.clientHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', handleResize);

      // Animate
      const clock = new THREE.Clock();
      const posArray = geometry.attributes.position.array as Float32Array;
      const originalPositions = new Float32Array(posArray);

      const animate = () => {
        animRef.current = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        for (let i = 0; i < particleCount; i++) {
          const i3 = i * 3;
          const phase = i * 0.37;
          posArray[i3 + 1] =
            originalPositions[i3 + 1] +
            Math.sin(t * 0.18 + phase) * 0.35 +
            Math.cos(t * 0.09 + phase * 0.5) * 0.18;
          posArray[i3] =
            originalPositions[i3] +
            Math.cos(t * 0.13 + phase) * 0.22;
          posArray[i3 + 2] =
            originalPositions[i3 + 2] +
            Math.sin(t * 0.07 + phase * 0.8) * 0.12;
        }
        geometry.attributes.position.needsUpdate = true;

        cameraOffsetRef.current.x +=
          (mouseRef.current.x * 0.4 - cameraOffsetRef.current.x) * 0.04;
        cameraOffsetRef.current.y +=
          (mouseRef.current.y * 0.25 - cameraOffsetRef.current.y) * 0.04;
        camera.position.x = cameraOffsetRef.current.x;
        camera.position.y = cameraOffsetRef.current.y;

        particles.rotation.y = t * 0.008;
        particles.rotation.x = Math.sin(t * 0.004) * 0.03;

        renderer.render(scene, camera);
      };

      animate();

      cleanupFn = () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('resize', handleResize);
      };
    }

    initThree();

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      if (cleanupFn) cleanupFn();
      geometry?.dispose();
      material?.dispose();
      renderer?.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.canvas} />;
}

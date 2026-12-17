"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type ThreeHeroCanvasProps = {
  variant?: "home" | "page";
  className?: string;
};

export function ThreeHeroCanvas({
  variant = "page",
  className = "",
}: ThreeHeroCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 400;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = variant === "home" ? 8 : 9;

    const group = new THREE.Group();
    scene.add(group);

    // Primary wireframe geometry in TRIPLE A Gold (#B59449)
    const geo =
      variant === "home"
        ? new THREE.IcosahedronGeometry(2.3, 1)
        : new THREE.OctahedronGeometry(1.9, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xb59449,
      wireframe: true,
      transparent: true,
      opacity: variant === "home" ? 0.22 : 0.16,
    });
    const wireMesh = new THREE.Mesh(geo, wireMat);
    wireMesh.position.set(variant === "home" ? 2.6 : 3.2, 0.1, -1);
    group.add(wireMesh);

    // Subtle outer ring
    const ringGeo = new THREE.TorusGeometry(
      variant === "home" ? 3.1 : 2.5,
      0.015,
      12,
      64,
    );
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xd4b673,
      transparent: true,
      opacity: 0.2,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.copy(wireMesh.position);
    ringMesh.rotation.x = Math.PI / 3;
    ringMesh.rotation.y = Math.PI / 6;
    group.add(ringMesh);

    // Floating gold & soft-white particles
    const particleCount = variant === "home" ? 90 : 55;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
    }
    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3),
    );
    const particlesMat = new THREE.PointsMaterial({
      color: 0xd4b673,
      size: 0.055,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    let mouseX = 0;
    let mouseY = 0;
    let scrollY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      scrollY = window.scrollY || 0;
    };

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        wireMesh.rotation.y = elapsed * 0.14 + mouseX * 0.25;
        wireMesh.rotation.x = elapsed * 0.08 + mouseY * 0.18 + scrollY * 0.001;
        ringMesh.rotation.z = elapsed * 0.1;
        particles.rotation.y = elapsed * 0.03 + mouseX * 0.08;
        particles.rotation.x = mouseY * 0.05 - scrollY * 0.0005;
      }

      renderer?.render(scene, camera);

      if (!prefersReducedMotion) {
        frameId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);

      geo.dispose();
      wireMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer?.dispose();
      if (renderer?.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [variant]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    />
  );
}

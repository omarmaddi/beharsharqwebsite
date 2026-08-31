"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  opacity: number;
};

const GOLD = [242, 130, 4] as const;
const NAVY_LIGHT = [58, 92, 173] as const;

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let isVisible = true;
    let time = 0;

    // Pointer position, eased toward target for a smooth "alive" feel.
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, active: false };

    const particles: Particle[] = [];
    const PARTICLE_COUNT = 46;

    function resize() {
      const rect = container!.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      pointer.x = pointer.targetX = width / 2;
      pointer.y = pointer.targetY = height / 2;

      particles.length = 0;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.8 + 0.6,
          speed: Math.random() * 0.35 + 0.08,
          drift: Math.random() * 0.6 - 0.3,
          opacity: Math.random() * 0.5 + 0.15,
        });
      }
    }

    function handlePointerMove(e: PointerEvent) {
      const rect = container!.getBoundingClientRect();
      pointer.targetX = e.clientX - rect.left;
      pointer.targetY = e.clientY - rect.top;
      pointer.active = true;
    }

    function drawWave(
      yBase: number,
      amplitude: number,
      wavelength: number,
      phase: number,
      color: readonly [number, number, number],
      alpha: number,
      lineWidth: number
    ) {
      ctx!.beginPath();
      for (let x = 0; x <= width; x += 8) {
        const y =
          yBase +
          Math.sin(x / wavelength + phase) * amplitude +
          Math.sin(x / (wavelength * 0.4) + phase * 1.6) * (amplitude * 0.25);
        if (x === 0) ctx!.moveTo(x, y);
        else ctx!.lineTo(x, y);
      }
      ctx!.strokeStyle = `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${alpha})`;
      ctx!.lineWidth = lineWidth;
      ctx!.stroke();
    }

    function render() {
      ctx!.clearRect(0, 0, width, height);

      // Ease pointer toward target.
      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;

      // Soft glow that follows the pointer (or drifts gently when idle).
      const glowX = pointer.active ? pointer.x : width * 0.7 + Math.sin(time * 0.15) * 60;
      const glowY = pointer.active ? pointer.y : height * 0.35 + Math.cos(time * 0.12) * 40;
      const glowRadius = Math.max(width, height) * 0.5;
      const glow = ctx!.createRadialGradient(
        glowX,
        glowY,
        0,
        glowX,
        glowY,
        glowRadius
      );
      glow.addColorStop(0, `rgba(${GOLD[0]}, ${GOLD[1]}, ${GOLD[2]}, 0.16)`);
      glow.addColorStop(0.5, `rgba(${GOLD[0]}, ${GOLD[1]}, ${GOLD[2]}, 0.04)`);
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx!.fillStyle = glow;
      ctx!.fillRect(0, 0, width, height);

      // Secondary cool glow, opposite corner, parallaxed subtly by pointer.
      const parX = width * 0.18 + (pointer.x - width / 2) * 0.02;
      const parY = height * 0.85 + (pointer.y - height / 2) * 0.02;
      const glow2 = ctx!.createRadialGradient(
        parX,
        parY,
        0,
        parX,
        parY,
        Math.max(width, height) * 0.45
      );
      glow2.addColorStop(
        0,
        `rgba(${NAVY_LIGHT[0]}, ${NAVY_LIGHT[1]}, ${NAVY_LIGHT[2]}, 0.25)`
      );
      glow2.addColorStop(1, "rgba(0,0,0,0)");
      ctx!.fillStyle = glow2;
      ctx!.fillRect(0, 0, width, height);

      // Drifting wave lines (the "sea").
      const waveShift = (pointer.y - height / 2) * 0.02;
      drawWave(height * 0.72 + waveShift, 22, 180, time * 0.6, NAVY_LIGHT, 0.35, 1.5);
      drawWave(height * 0.8 + waveShift, 16, 240, time * 0.45 + 2, GOLD, 0.18, 1);
      drawWave(height * 0.9 + waveShift, 26, 150, time * 0.35 + 4, NAVY_LIGHT, 0.22, 1);

      // Floating particles ("light on water").
      for (const p of particles) {
        p.y -= p.speed;
        p.x += p.drift * 0.15;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const distX = p.x - pointer.x;
        const distY = p.y - pointer.y;
        const dist = Math.sqrt(distX * distX + distY * distY);
        const boost = dist < 160 ? (160 - dist) / 160 : 0;

        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r + boost * 1.4, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${GOLD[0]}, ${GOLD[1]}, ${GOLD[2]}, ${
          p.opacity + boost * 0.35
        })`;
        ctx!.fill();
      }

      time += 0.016;
    }

    function loop() {
      if (isVisible && !reduceMotionQuery.matches) {
        render();
      }
      rafId = requestAnimationFrame(loop);
    }

    resize();
    if (reduceMotionQuery.matches) {
      render();
    } else {
      rafId = requestAnimationFrame(loop);
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    intersectionObserver.observe(container);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
}

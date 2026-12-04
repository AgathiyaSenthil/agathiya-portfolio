"use client";

import { useEffect, useRef } from "react";

// Harmonious watercolor palette: blush pink, muted peach, soft orange, terracotta, lavender
const INK_PALETTE = [
  [228, 162, 164], // Blush pink
  [244, 192, 158], // Muted peach
  [239, 154, 98],  // Soft orange
  [210, 105, 68],  // Terracotta
  [184, 160, 214], // Lavender
];

const MAX_PLUMES = 95;
const SPAWN_STEP_PX = 16;
const MAX_SPAWNS_PER_MOVE = 4;

function samplePalette(t) {
  const count = INK_PALETTE.length;
  const wrapped = ((t % count) + count) % count;
  const i0 = Math.floor(wrapped);
  const i1 = (i0 + 1) % count;
  const frac = wrapped - i0;
  // Smoothstep for gentle color transitions
  const s = frac * frac * (3 - 2 * frac);
  const c0 = INK_PALETTE[i0];
  const c1 = INK_PALETTE[i1];
  return [
    Math.round(c0[0] + (c1[0] - c0[0]) * s),
    Math.round(c0[1] + (c1[1] - c0[1]) * s),
    Math.round(c0[2] + (c1[2] - c0[2]) * s),
  ];
}

export default function WatercolorCursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === "undefined") return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let isEnabled = finePointerQuery.matches && !reducedMotionQuery.matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let lastTime = 0;
    let colorPhase = 0;
    let lastPointer = null;
    let lastScrollY = window.scrollY;
    const plumes = [];

    const resizeCanvas = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const clearAll = () => {
      plumes.length = 0;
      lastPointer = null;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      ctx.clearRect(0, 0, width, height);
    };

    const spawnPlume = (x, y, vx, vy, speed) => {
      if (plumes.length >= MAX_PLUMES) {
        plumes.shift();
      }

      const rgb = samplePalette(colorPhase);
      const speedFactor = Math.min(1, speed / 32);
      const baseRadius = 15 + (1 - speedFactor * 0.35) * 11 + Math.random() * 6;
      const spreadRatio = 2.4 + Math.random() * 1.1;
      const angle =
        speed > 1.2 ? Math.atan2(vy, vx) : Math.random() * Math.PI * 2;

      plumes.push({
        x: x + (Math.random() - 0.5) * 6,
        y: y + (Math.random() - 0.5) * 6,
        vx: vx * 0.055 + (Math.random() - 0.5) * 0.25,
        vy: vy * 0.055 + (Math.random() - 0.5) * 0.25,
        baseRadius,
        maxRadius: baseRadius * spreadRatio,
        age: 0,
        ttl: 1850 + Math.random() * 650,
        rgb,
        peakAlpha: 0.11 + Math.random() * 0.04,
        angle,
        stretch: 1.12 + speedFactor * 0.26,
        seed: Math.random() * Math.PI * 2,
        lobeOffsetX: (Math.random() - 0.5) * 0.34,
        lobeOffsetY: (Math.random() - 0.5) * 0.34,
        lobeScale: 0.68 + Math.random() * 0.24,
      });
    };

    const drawInkWash = (x, y, radius, rgb, alpha, angle, stretch) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(stretch, 1 / Math.sqrt(stretch));

      const [r, g, b] = rgb;
      const grad = ctx.createRadialGradient(0, 0, radius * 0.06, 0, 0, radius);
      // Watercolor pigment profile: soft center, slightly richer outer bleed ring, smooth feathered edge
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${(alpha * 0.72).toFixed(4)})`);
      grad.addColorStop(0.48, `rgba(${r}, ${g}, ${b}, ${(alpha * 0.92).toFixed(4)})`);
      grad.addColorStop(0.76, `rgba(${r}, ${g}, ${b}, ${(alpha * 0.62).toFixed(4)})`);
      grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const tick = (now) => {
      if (!isEnabled || document.hidden) {
        rafId = null;
        return;
      }

      if (!lastTime) lastTime = now;
      const dt = Math.min(48, Math.max(8, now - lastTime));
      lastTime = now;
      const dtScale = dt / 16.667;

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "multiply";

      for (let i = plumes.length - 1; i >= 0; i--) {
        const p = plumes[i];
        p.age += dt;

        if (p.age >= p.ttl) {
          plumes.splice(i, 1);
          continue;
        }

        const progress = p.age / p.ttl;

        // Gentle curl-like fluid drift as ink suspends in water
        const curl =
          Math.sin(p.x * 0.008 + p.seed + now * 0.0005) * 0.35 +
          Math.cos(p.y * 0.008 - p.seed + now * 0.0004) * 0.35;
        p.vx = p.vx * 0.965 + Math.cos(p.angle + curl) * 0.028 * dtScale;
        p.vy = p.vy * 0.965 + Math.sin(p.angle + curl) * 0.028 * dtScale;
        p.x += p.vx * dtScale;
        p.y += p.vy * dtScale;
        p.angle += curl * 0.006 * dtScale;

        // Smooth outward expansion (fast initial bloom, long gentle diffusion)
        const spreadEase = 1 - Math.pow(1 - progress, 2.35);
        const radius = p.baseRadius + (p.maxRadius - p.baseRadius) * spreadEase;

        // Smooth bloom-in followed by gradual dissolution
        const fadeIn = Math.min(1, progress / 0.1);
        const fadeOut = Math.pow(1 - Math.max(0, (progress - 0.1) / 0.9), 1.65);
        const alpha = p.peakAlpha * fadeIn * fadeOut;

        if (alpha <= 0.0015) continue;

        // Primary organic wash
        drawInkWash(p.x, p.y, radius, p.rgb, alpha, p.angle, p.stretch);

        // Secondary offset lobe for irregular watercolor silhouette
        const ox = p.x + p.lobeOffsetX * radius;
        const oy = p.y + p.lobeOffsetY * radius;
        drawInkWash(
          ox,
          oy,
          radius * p.lobeScale,
          p.rgb,
          alpha * 0.72,
          p.angle + 0.85,
          1.15
        );
      }

      ctx.globalCompositeOperation = "source-over";

      if (plumes.length > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
        lastTime = 0;
      }
    };

    const ensureRunning = () => {
      if (rafId === null && isEnabled && !document.hidden) {
        lastTime = 0;
        rafId = requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e) => {
      if (!isEnabled || document.hidden) return;
      if (e.pointerType && e.pointerType !== "mouse") return;

      const x = e.clientX;
      const y = e.clientY;

      if (!lastPointer) {
        lastPointer = { x, y };
        spawnPlume(x, y, 0, 0, 0);
        ensureRunning();
        return;
      }

      const dx = x - lastPointer.x;
      const dy = y - lastPointer.y;
      const dist = Math.hypot(dx, dy);

      if (dist < 4) return;

      const steps = Math.min(
        MAX_SPAWNS_PER_MOVE,
        Math.max(1, Math.floor(dist / SPAWN_STEP_PX))
      );

      for (let s = 1; s <= steps; s++) {
        const t = s / steps;
        const px = lastPointer.x + dx * t;
        const py = lastPointer.y + dy * t;
        colorPhase += (dist / steps) * 0.0028;
        spawnPlume(px, py, dx / steps, dy / steps, dist);
      }

      lastPointer = { x, y };
      ensureRunning();
    };

    const handleScroll = () => {
      const currentY = window.scrollY;
      const deltaY = currentY - lastScrollY;
      lastScrollY = currentY;
      if (!isEnabled || deltaY === 0 || plumes.length === 0) return;

      // Anchor ink trails gently to page coordinates while scrolling
      for (let i = 0; i < plumes.length; i++) {
        plumes[i].y -= deltaY;
      }
      if (lastPointer) {
        lastPointer.y -= deltaY;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden && rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
        lastTime = 0;
      } else if (!document.hidden && plumes.length > 0 && isEnabled) {
        ensureRunning();
      }
    };

    const updateEnabledState = () => {
      const nextEnabled = finePointerQuery.matches && !reducedMotionQuery.matches;
      if (nextEnabled === isEnabled) return;
      isEnabled = nextEnabled;
      if (!isEnabled) {
        clearAll();
      } else {
        resizeCanvas();
      }
    };

    resizeCanvas();

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", resizeCanvas, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const addMQListener = (mq, fn) => {
      if (mq.addEventListener) mq.addEventListener("change", fn);
      else if (mq.addListener) mq.addListener(fn);
    };
    const removeMQListener = (mq, fn) => {
      if (mq.removeEventListener) mq.removeEventListener("change", fn);
      else if (mq.removeListener) mq.removeListener(fn);
    };

    addMQListener(finePointerQuery, updateEnabledState);
    addMQListener(reducedMotionQuery, updateEnabledState);

    return () => {
      clearAll();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", resizeCanvas);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      removeMQListener(finePointerQuery, updateEnabledState);
      removeMQListener(reducedMotionQuery, updateEnabledState);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="watercolor-cursor-canvas"
      aria-hidden="true"
    />
  );
}

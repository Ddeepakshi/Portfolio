"use client";

import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  z: number;
  r: number;
  baseAlpha: number;
  twinkle: number;
  twinkleSpeed: number;
};

type Comet = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  life: number;
  ttl: number;
};

const STAR_DENSITY = 0.00018;
const MAX_STARS = 280;
const MIN_STARS = 80;

function makeStars(width: number, height: number): Star[] {
  const target = Math.min(
    MAX_STARS,
    Math.max(MIN_STARS, Math.round(width * height * STAR_DENSITY))
  );
  return Array.from({ length: target }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    z: Math.random() * 0.8 + 0.2,
    r: Math.random() * 1.1 + 0.2,
    baseAlpha: Math.random() * 0.5 + 0.3,
    twinkle: Math.random() * Math.PI * 2,
    twinkleSpeed: Math.random() * 0.015 + 0.004,
  }));
}

function spawnComet(width: number, height: number): Comet {
  const fromLeft = Math.random() > 0.5;
  const startX = fromLeft ? -50 : width + 50;
  const startY = Math.random() * height * 0.6;
  const speed = Math.random() * 1.6 + 1.2;
  const angle = Math.random() * 0.25 + 0.1;
  const dir = fromLeft ? 1 : -1;
  return {
    x: startX,
    y: startY,
    vx: dir * speed * Math.cos(angle),
    vy: speed * Math.sin(angle),
    len: Math.random() * 80 + 60,
    life: 0,
    ttl: Math.random() * 200 + 200,
  };
}

export default function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let stars: Star[] = [];
    const comets: Comet[] = [];
    let raf = 0;
    let frame = 0;
    let running = true;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };
    const PARALLAX_STRENGTH = 28;

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = makeStars(w, h);
    };

    const drawStatic = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        ctx.globalAlpha = s.baseAlpha;
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const tick = () => {
      if (!running) return;
      const w = window.innerWidth;
      const h = window.innerHeight;

      ctx.clearRect(0, 0, w, h);

      eased.x += (mouse.x - eased.x) * 0.06;
      eased.y += (mouse.y - eased.y) * 0.06;

      for (const s of stars) {
        s.twinkle += s.twinkleSpeed;
        const a = s.baseAlpha + Math.sin(s.twinkle) * 0.3;
        ctx.globalAlpha = Math.max(0, Math.min(1, a)) * s.z;
        ctx.fillStyle = "#ffffff";
        const ox = -eased.x * PARALLAX_STRENGTH * s.z;
        const oy = -eased.y * PARALLAX_STRENGTH * s.z;
        ctx.beginPath();
        ctx.arc(s.x + ox, s.y + oy, s.r * s.z, 0, Math.PI * 2);
        ctx.fill();
      }

      if (frame % 240 === 0 && comets.length < 2 && Math.random() > 0.4) {
        comets.push(spawnComet(w, h));
      }

      for (let i = comets.length - 1; i >= 0; i--) {
        const c = comets[i];
        c.x += c.vx;
        c.y += c.vy;
        c.life += 1;

        const grad = ctx.createLinearGradient(
          c.x,
          c.y,
          c.x - c.vx * (c.len / 6),
          c.y - c.vy * (c.len / 6)
        );
        grad.addColorStop(0, "rgba(244,114,182,0.9)");
        grad.addColorStop(0.4, "rgba(168,85,247,0.5)");
        grad.addColorStop(1, "rgba(168,85,247,0)");

        ctx.globalAlpha = 1;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(c.x, c.y);
        ctx.lineTo(c.x - c.vx * (c.len / 6), c.y - c.vy * (c.len / 6));
        ctx.stroke();

        if (
          c.life > c.ttl ||
          c.x < -200 ||
          c.x > w + 200 ||
          c.y > h + 200
        ) {
          comets.splice(i, 1);
        }
      }

      ctx.globalAlpha = 1;
      frame += 1;
      raf = requestAnimationFrame(tick);
    };

    resize();

    if (reduceMotion) {
      drawStatic();
    } else {
      raf = requestAnimationFrame(tick);
    }

    const onResize = () => {
      resize();
      if (reduceMotion) drawStatic();
    };
    const onVisibility = () => {
      if (reduceMotion) return;
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (reduceMotion) return;
      mouse.x = e.clientX / window.innerWidth - 0.5;
      mouse.y = e.clientY / window.innerHeight - 0.5;
    };

    const ARROW_STEP = 0.08;
    const onKeyDown = (e: KeyboardEvent) => {
      if (reduceMotion) return;
      switch (e.key) {
        case "ArrowLeft":
          mouse.x = Math.max(-0.6, mouse.x - ARROW_STEP);
          break;
        case "ArrowRight":
          mouse.x = Math.min(0.6, mouse.x + ARROW_STEP);
          break;
        case "ArrowUp":
          mouse.y = Math.max(-0.6, mouse.y - ARROW_STEP);
          break;
        case "ArrowDown":
          mouse.y = Math.min(0.6, mouse.y + ARROW_STEP);
          break;
        default:
          return;
      }
    };

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}

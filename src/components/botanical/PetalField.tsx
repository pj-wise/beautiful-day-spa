'use client';

import { useEffect, useRef } from 'react';
import { useMotionPreference } from '@/components/animation/MotionPreference';

type Rect = { x: number; y: number; w: number; h: number }; // fractions of the canvas

type Props = {
  /** Where petals detach from (the canopy), as fractions of the field. */
  source: Rect;
  /** Petals fade out inside this region so they never drift over headlines or buttons. */
  avoid?: Rect;
  /** Max petals on screen for wide / narrow viewports. */
  density?: { desktop: number; mobile: number };
  className?: string;
};

type Petal = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  flip: number;
  vf: number;
  size: number;
  depth: number; // 0 far … 1 near
  sprite: number;
  life: number;
  born: number;
};

const COLORS = ['#f6dde2', '#efc6ce', '#e8b4be', '#fbeef0', '#e2a8b4'];

function makeSprites(dpr: number) {
  return COLORS.map((c) => {
    const s = Math.round(28 * dpr);
    const cv = document.createElement('canvas');
    cv.width = s;
    cv.height = s;
    const g = cv.getContext('2d');
    if (!g) return cv;
    g.translate(s / 2 - 7 * (s / 28), s / 2);
    g.scale(s / 28, s / 28);
    const p = new Path2D('M0,0 C3,-5.5 10,-6 13.2,-1.6 L11.6,0 L13.2,1.6 C10,6 3,5.5 0,0 Z');
    const grad = g.createLinearGradient(0, 0, 14, 0);
    grad.addColorStop(0, '#d58f9e');
    grad.addColorStop(0.35, c);
    grad.addColorStop(1, '#fff8f6');
    g.fillStyle = grad;
    g.fill(p);
    g.strokeStyle = 'rgba(170, 96, 116, 0.25)';
    g.lineWidth = 0.5;
    g.stroke(p);
    return cv;
  });
}

/**
 * Wind-blown cherry blossom petals on a lightweight 2D canvas.
 * - Renders nothing (and never starts a loop) under reduced motion or when the visitor pauses motion.
 * - Pauses when scrolled offscreen or when the tab is hidden.
 * - Caps DPR and petal count, and runs at ~30fps on small screens to save battery.
 */
export function PetalField({ source, avoid, density = { desktop: 22, mobile: 9 }, className = '' }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { motionEnabled } = useMotionPreference();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !motionEnabled) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const sprites = makeSprites(dpr);
    let w = 0;
    let h = 0;
    let narrow = false;
    let petals: Petal[] = [];
    let raf = 0;
    let running = false;
    let visible = true;
    let last = 0;
    let t0 = performance.now();

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      narrow = w < 768;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    };

    const spawn = (now: number, scatter = false): Petal => {
      const depth = Math.random();
      const sx = (source.x + Math.random() * source.w) * w;
      const sy = (source.y + Math.random() * source.h) * h;
      return {
        x: scatter ? Math.random() * w : sx,
        y: scatter ? Math.random() * h * 0.9 : sy,
        vx: -4 - Math.random() * 6,
        vy: 6 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 1.2,
        flip: Math.random() * Math.PI * 2,
        vf: 1.2 + Math.random() * 2.2,
        size: (0.55 + depth * 0.75) * (narrow ? 0.85 : 1),
        depth,
        sprite: Math.floor(Math.random() * sprites.length),
        life: 0,
        born: now - (scatter ? Math.random() * 8000 : 0),
      };
    };

    const target = () => (narrow ? density.mobile : density.desktop);

    // Smoothstep fade near the avoid-rect so petals dissolve before reaching text.
    const avoidFade = (x: number, y: number) => {
      if (!avoid) return 1;
      const ax0 = avoid.x * w;
      const ay0 = avoid.y * h;
      const ax1 = ax0 + avoid.w * w;
      const ay1 = ay0 + avoid.h * h;
      const dx = Math.max(ax0 - x, 0, x - ax1);
      const dy = Math.max(ay0 - y, 0, y - ay1);
      const d = Math.hypot(dx, dy);
      const edge = 80;
      if (d >= edge) return 1;
      const t = d / edge;
      return t * t * (3 - 2 * t);
    };

    const step = (now: number) => {
      if (!running) return;
      raf = requestAnimationFrame(step);
      const minFrame = narrow ? 1000 / 30 : 1000 / 60;
      if (now - last < minFrame - 1) return;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const t = (now - t0) / 1000;

      // Gentle, irregular breeze: layered slow sines + occasional gust.
      const gust = Math.max(0, Math.sin(t * 0.21) * Math.sin(t * 0.07 + 1.3)) * 22;
      const wind = -10 - Math.sin(t * 0.33) * 6 - gust;

      while (petals.length < target() && Math.random() < 0.06) petals.push(spawn(now));

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      petals = petals.filter((p) => {
        p.life += dt;
        const drag = 0.6 + p.depth * 0.6;
        p.vx += ((wind * drag - p.vx) * 0.6 + Math.sin(t * 1.3 + p.flip) * 6) * dt;
        p.vy += (14 + p.depth * 14 - p.vy) * 0.5 * dt;
        p.x += p.vx * dt * (0.7 + p.depth * 0.6);
        p.y += p.vy * dt * (0.7 + p.depth * 0.6) + Math.sin(p.flip) * 0.15;
        p.rot += p.vr * dt;
        p.flip += p.vf * dt;

        if (p.y > h + 30 || p.x < -40 || p.x > w + 40) return false;

        const fadeIn = Math.min(1, p.life / 1.8);
        const alpha = fadeIn * avoidFade(p.x, p.y) * (0.45 + p.depth * 0.5);
        if (alpha < 0.01) return true;
        const sprite = sprites[p.sprite];
        if (!sprite) return true;
        const s = 14 * p.size;
        ctx.globalAlpha = alpha;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        // A 3D-ish tumble: squash along one axis as the petal turns over.
        ctx.scale(1, Math.max(0.18, Math.abs(Math.cos(p.flip))));
        const d = s * 2;
        ctx.drawImage(sprite, -d / 2, -d / 2, d, d);
        return true;
      });
      ctx.globalAlpha = 1;
    };

    const start = () => {
      if (running || !visible || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(step);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    resize();
    // Begin with a few petals already mid-air so the scene feels alive without a burst.
    petals = Array.from({ length: Math.ceil(target() * 0.5) }, () => spawn(performance.now(), true));
    t0 = performance.now();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVis);
    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [
    motionEnabled,
    source.x,
    source.y,
    source.w,
    source.h,
    avoid?.x,
    avoid?.y,
    avoid?.w,
    avoid?.h,
    density.desktop,
    density.mobile,
    avoid,
  ]);

  if (!motionEnabled) return null;
  return (
    <canvas
      ref={canvasRef}
      data-decorative
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}

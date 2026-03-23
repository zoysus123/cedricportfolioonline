'use client';

import { useEffect, useRef } from 'react';
import { useTheme } from './ThemeProvider';

class BlobShape {
  bx: number; by: number; x: number; y: number;
  r: number; depth: number; t: number;
  speed: number;
  drift: { x: number; y: number };
  pts: { off: number; spd: number; ph: number }[];

  constructor(x: number, y: number, r: number, depth: number, phase: number) {
    this.bx = x; this.by = y; this.x = x; this.y = y;
    this.r = r; this.depth = depth; this.t = phase;
    this.speed = 0.00018 + Math.random() * 0.00015;
    this.drift = { x: (Math.random() - 0.5) * 0.15, y: (Math.random() - 0.5) * 0.12 };
    this.pts = Array.from({ length: 9 }, () => ({
      off: 0.75 + Math.random() * 0.5,
      spd: 0.4 + Math.random() * 0.5,
      ph: Math.random() * Math.PI * 2,
    }));
  }

  update(W: number, H: number, targetNX: number, targetNY: number) {
    this.t += this.speed;
    this.bx += this.drift.x;
    this.by += this.drift.y;
    if (this.bx < -this.r * 1.5) this.drift.x = Math.abs(this.drift.x);
    if (this.bx > W + this.r * 1.5) this.drift.x = -Math.abs(this.drift.x);
    if (this.by < -this.r * 1.5) this.drift.y = Math.abs(this.drift.y);
    if (this.by > H + this.r * 1.5) this.drift.y = -Math.abs(this.drift.y);
    this.x = this.bx - (targetNX - 0.5) * this.depth * 80;
    this.y = this.by - (targetNY - 0.5) * this.depth * 60;
  }

  draw(ctx: CanvasRenderingContext2D, isDark: boolean) {
    const n = this.pts.length;
    const points = this.pts.map((p, i) => {
      const a = (i / n) * Math.PI * 2;
      const r = this.r * p.off * (1 + 0.28 * Math.sin(this.t * p.spd * 60 + p.ph));
      return { x: this.x + Math.cos(a) * r, y: this.y + Math.sin(a) * r };
    });
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const c = points[i], npt = points[(i + 1) % n];
      const mx = (c.x + npt.x) / 2, my = (c.y + npt.y) / 2;
      if (i === 0) ctx.moveTo(mx, my);
      ctx.quadraticCurveTo(c.x, c.y, mx, my);
    }
    ctx.closePath();
    const g = ctx.createRadialGradient(this.x - this.r * 0.25, this.y - this.r * 0.3, 0, this.x, this.y, this.r * 1.3);
    if (isDark) {
      g.addColorStop(0, 'rgba(36,48,78,0.92)');
      g.addColorStop(0.5, 'rgba(26,30,58,0.88)');
      g.addColorStop(1, 'rgba(16,16,32,0.75)');
    } else {
      g.addColorStop(0, 'rgba(222,208,190,0.82)');
      g.addColorStop(0.5, 'rgba(208,194,174,0.75)');
      g.addColorStop(1, 'rgba(188,172,150,0.62)');
    }
    ctx.fillStyle = g;
    ctx.fill();
    const s = ctx.createRadialGradient(this.x - this.r * 0.35, this.y - this.r * 0.42, 0, this.x - this.r * 0.35, this.y - this.r * 0.42, this.r * 0.55);
    s.addColorStop(0, isDark ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.35)');
    s.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = s;
    ctx.fill();
  }
}

export function BlobCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let mouseNX = 0.5, mouseNY = 0.5;
    let targetNX = 0.5, targetNY = 0.5;
    let blobs: BlobShape[] = [];
    let animId: number;

    const spawnBlobs = () => {
      const W = canvas.width, H = canvas.height;
      const configs = [
        { x: 0.12, y: 0.15, r: 0.35, d: 1.0 },
        { x: 0.88, y: 0.12, r: 0.32, d: 0.7 },
        { x: 0.05, y: 0.72, r: 0.40, d: 0.9 },
        { x: 0.78, y: 0.78, r: 0.38, d: 0.6 },
        { x: 0.50, y: 0.90, r: 0.30, d: 0.8 },
        { x: 0.92, y: 0.50, r: 0.28, d: 0.5 },
        { x: 0.25, y: 0.48, r: 0.22, d: 0.4 },
        { x: 0.68, y: 0.35, r: 0.20, d: 0.3 },
      ];
      blobs = configs.map((c, i) =>
        new BlobShape(c.x * W, c.y * H, Math.min(W, H) * c.r, c.d, i * Math.PI * 0.5)
      );
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      spawnBlobs();
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseNX = e.clientX / window.innerWidth;
      mouseNY = e.clientY / window.innerHeight;
    };

    const loop = () => {
      const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
      targetNX += (mouseNX - targetNX) * 0.04;
      targetNY += (mouseNY - targetNY) * 0.04;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      blobs.forEach((b) => {
        b.update(canvas.width, canvas.height, targetNX, targetNY);
        b.draw(ctx, isDark);
      });
      animId = requestAnimationFrame(loop);
    };

    window.addEventListener('resize', resize);
    document.addEventListener('mousemove', onMouseMove);
    resize();
    loop();

    return () => {
      window.removeEventListener('resize', resize);
      document.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return <canvas id="blobCanvas" ref={canvasRef} />;
}

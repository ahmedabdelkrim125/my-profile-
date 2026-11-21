import { useEffect, useRef } from 'react';
import { useApp } from '@/context/AppContext';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  baseSize: number;
  opacity: number;
  angle: number;
}

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useApp();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Skip the canvas entirely on touch / small screens, and respect reduced motion
    const lite =
      window.matchMedia('(pointer: coarse)').matches ||
      window.innerWidth < 768 ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (lite) {
      canvas.style.display = 'none';
      return;
    }

    const particleCount = Math.min(Math.floor((width * height) / 60000), 20);
    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      const baseSize = Math.random() * 2 + 0.6;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        size: baseSize,
        baseSize,
        opacity: Math.random() * 0.3 + 0.08,
        angle: Math.random() * Math.PI * 2,
      });
    }

    const mouse = { x: width / 2, y: height / 2 };
    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    let raf = 0;
    let time = 0;

    let last = 0;
    const render = (now = 0) => {
      raf = requestAnimationFrame(render);
      // ~30fps is plenty for a soft background
      if (now - last < 33) return;
      last = now;
      time += 0.004;
      const isDark = themeRef.current === 'dark';
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200) {
          const force = (200 - dist) / 200;
          p.vx -= (dx / dist) * force * 0.03;
          p.vy -= (dy / dist) * force * 0.03;
        }

        p.angle += 0.01;
        p.x += p.vx + Math.sin(p.angle) * 0.15;
        p.y += p.vy + Math.cos(p.angle) * 0.15;
        p.vx *= 0.99;
        p.vy *= 0.99;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        const pulse = Math.sin(time * 2 + i * 0.5) * 0.3 + 0.7;
        p.size = p.baseSize * pulse;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(34, 211, 238, ${p.opacity})`
          : `rgba(8, 145, 178, ${p.opacity * 0.45})`;
        ctx.fill();
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = isDark
              ? `rgba(34, 211, 238, ${(1 - dist / 120) * 0.1})`
              : `rgba(8, 145, 178, ${(1 - dist / 120) * 0.05})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

    };
    raf = requestAnimationFrame(render);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="fixed inset-0 -z-10 h-full w-full gpu" aria-hidden="true" />
      <div className="pointer-events-none fixed inset-0 -z-10 grid-pattern opacity-60" />
      <div className="pointer-events-none fixed -top-40 -start-40 -z-10 h-96 w-96 rounded-full orb animate-float gpu" />
      <div className="pointer-events-none fixed top-1/2 -end-40 -z-10 h-80 w-80 rounded-full orb animate-float gpu" style={{ animationDelay: '2s' }} />
    </>
  );
}

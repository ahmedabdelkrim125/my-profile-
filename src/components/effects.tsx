import { useEffect, useRef, useState, type ReactNode } from 'react';
import { FlutterLogo, DartLogo, FirebaseLogo, GitLogo, FigmaLogo } from '@/components/TechIcons';

/* ─── Custom Cursor (fine pointers only; rAF runs only while the ring is catching up) ─── */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let raf = 0;
    let running = false;
    let mx = 0, my = 0, rx = 0, ry = 0;

    const tick = () => {
      rx += (mx - rx) * 0.2;
      ry += (my - ry) * 0.2;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }
      if (Math.abs(mx - rx) > 0.1 || Math.abs(my - ry) > 0.1) {
        raf = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      }
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    const onOver = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest('a, button, input, textarea, [data-hover]')) {
        ringRef.current?.classList.add('hovering');
      }
    };
    const onOut = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest('a, button, input, textarea, [data-hover]')) {
        ringRef.current?.classList.remove('hovering');
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    window.addEventListener('mouseout', onOut, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      window.removeEventListener('mouseout', onOut);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}

/* ─── Spotlight (follows mouse on hero) ─── */
export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = document.getElementById('home');
    if (!section) return;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      const { clientX, clientY } = e;
      raf = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        const x = ((clientX - rect.left) / rect.width) * 100;
        const y = ((clientY - rect.top) / rect.height) * 100;
        if (ref.current) {
          ref.current.style.background = `radial-gradient(600px circle at ${x}% ${y}%, rgba(6,182,212,0.08), transparent 40%)`;
        }
      });
    };
    section.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      section.removeEventListener('mousemove', onMove);
    };
  }, []);

  return <div ref={ref} className="pointer-events-none absolute inset-0 z-0" />;
}

/* ─── Parallax wrapper ─── */
export function Parallax({ children, speed = 0.3, className = '' }: { children: ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (ref.current) {
          const rect = ref.current.getBoundingClientRect();
          const offset = rect.top * speed;
          ref.current.style.transform = `translateY(${offset}px)`;
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, [speed]);
  return <div ref={ref} className={`gpu ${className}`}>{children}</div>;
}

/* ─── Magnetic Button ─── */
export function MagneticButton({ children, onClick, className = '' }: { children: ReactNode; onClick?: () => void; className?: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPos({ x: x * 0.3, y: y * 0.3 });
  };
  const handleLeave = () => setPos({ x: 0, y: 0 });

  return (
    <button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      className={`gpu ${className}`}
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
    >
      {children}
    </button>
  );
}

/* ─── Morphing Blob ─── */
export function MorphBlob({ className = '', color = 'brand' }: { className?: string; color?: 'brand' | 'accent' }) {
  return (
    <div
      className={`absolute animate-morph gpu ${className}`}
      style={{
        background: color === 'brand'
          ? 'linear-gradient(135deg, rgba(34,211,238,0.15), rgba(6,182,212,0.08))'
          : 'linear-gradient(135deg, rgba(249,115,22,0.12), rgba(251,146,60,0.06))',
      }}
    />
  );
}

/* ─── Orbiting Tech Logos ─── */
export function OrbitingLogos() {
  const logos = [
    { Logo: FlutterLogo, radius: 130, duration: 25, delay: 0, size: 'h-7 w-7' },
    { Logo: DartLogo, radius: 130, duration: 25, delay: -6, size: 'h-6 w-6' },
    { Logo: FirebaseLogo, radius: 130, duration: 25, delay: -12, size: 'h-6 w-6' },
    { Logo: GitLogo, radius: 130, duration: 25, delay: -18, size: 'h-6 w-6' },
    { Logo: FigmaLogo, radius: 95, duration: 18, delay: -3, size: 'h-5 w-5', reverse: true },
    { Logo: FlutterLogo, radius: 95, duration: 18, delay: -9, size: 'h-5 w-5', reverse: true },
  ];

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {logos.map(({ Logo, radius, duration, delay, size, reverse }, i) => (
        <div
          key={i}
          className="absolute gpu"
          style={{
            ['--orbit-radius' as string]: `${radius}px`,
            animation: `${reverse ? 'orbitReverse' : 'orbit'} ${duration}s linear infinite`,
            animationDelay: `${delay}s`,
          }}
        >
          <div className="glass rounded-lg p-1.5 shadow-md transition-transform hover:scale-125">
            <Logo className={size} />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Pulse Rings ─── */
export function PulseRings() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="absolute h-48 w-48 rounded-full border border-brand-400/20"
          style={{ animation: `pulseRing 3s ease-out infinite`, animationDelay: `${i}s` }}
        />
      ))}
    </div>
  );
}

/* ─── Scroll Progress Bar (no React re-render per scroll) ─── */
export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const p = scrollHeight > 0 ? Math.min(window.scrollY / scrollHeight, 1) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="pointer-events-none fixed top-0 inset-x-0 z-[60] h-0.5 bg-transparent">
      <div
        ref={barRef}
        className="h-full origin-left bg-gradient-to-r from-brand-400 via-brand-500 to-accent-500 rtl:origin-right"
        style={{ transform: 'scaleX(0)', willChange: 'transform' }}
      />
    </div>
  );
}

/* ─── Animated Counter ─── */
export function AnimatedCounter({ target, duration = 1500, suffix = '' }: { target: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setStarted(true); obs.disconnect(); }
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let start: number | null = null;
    let raf: number;
    const step = (ts: number) => {
      if (start === null) start = ts;
      const elapsed = ts - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [started, target, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

/* ─── Tilt Card (3D mouse tilt with glare) — writes straight to the DOM, no re-renders ─── */
export function useTilt<T extends HTMLElement>(maxTilt = 6) {
  const ref = useRef<T>(null);
  const raf = useRef(0);

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotateX = ((y - cy) / cy) * -maxTilt;
      const rotateY = ((x - cx) / cx) * maxTilt;
      el.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
      el.style.setProperty('--gx', `${(x / rect.width) * 100}%`);
      el.style.setProperty('--gy', `${(y / rect.height) * 100}%`);
    });
  };
  const handleLeave = () => {
    cancelAnimationFrame(raf.current);
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
    el.style.setProperty('--gx', '50%');
    el.style.setProperty('--gy', '50%');
  };

  return { ref, handleMove, handleLeave };
}

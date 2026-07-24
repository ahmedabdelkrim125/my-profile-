import { useEffect, useRef, useState } from 'react';

export function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

type RevealVariant = 'up' | 'left' | 'right' | 'scale' | 'fade';

export function Reveal({
  children,
  delay = 0,
  variant = 'up',
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  variant?: RevealVariant;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.12);

  const getTransform = () => {
    if (inView) return 'translate(0,0) scale(1)';
    switch (variant) {
      case 'left': return 'translateX(-30px) scale(1)';
      case 'right': return 'translateX(30px) scale(1)';
      case 'scale': return 'translate(0,0) scale(0.85)';
      case 'fade': return 'translate(0,0) scale(1)';
      default: return 'translateY(24px) scale(1)';
    }
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: getTransform(),
        transition: `opacity 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

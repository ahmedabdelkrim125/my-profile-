import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface StackImage {
  src: string;
  alt: string;
}

interface Props {
  images: StackImage[];
  prevLabel: string;
  nextLabel: string;
  isRTL: boolean;
}

/**
 * Deck-of-cards image gallery: the front card slides out,
 * then drops behind the pile (like shuffling cards).
 */
export default function ImageStack({ images, prevLabel, nextLabel, isRTL }: Props) {
  const n = images.length;
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const timer = useRef<number>();
  const startX = useRef<number | null>(null);
  const sign = isRTL ? -1 : 1;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const next = () => {
    if (leaving || n < 2) return;
    setLeaving(true);
    timer.current = window.setTimeout(() => {
      setActive((a) => (a + 1) % n);
      setLeaving(false);
    }, 320);
  };

  const prev = () => {
    if (leaving || n < 2) return;
    setActive((a) => (a - 1 + n) % n);
  };

  const cardStyle = (i: number): React.CSSProperties => {
    const p = (i - active + n) % n;
    if (p === 0) {
      return leaving
        ? {
            transform: `translateX(${sign * 72}%) rotate(${sign * 10}deg)`,
            opacity: 0,
            zIndex: n + 1,
          }
        : { transform: "none", opacity: 1, zIndex: n };
    }
    if (p <= 3) {
      // Cards peeking from behind; while the front one leaves, each moves one step forward
      const q = leaving ? p - 1 : p;
      return {
        transform: `translate(${sign * q * 14}px, ${-q * 12}px) scale(${1 - q * 0.05}) rotate(${sign * q * 2}deg)`,
        opacity: 1 - q * 0.18,
        zIndex: n - q,
      };
    }
    return {
      transform: "translateY(-40px) scale(0.8)",
      opacity: 0,
      zIndex: 0,
      pointerEvents: "none",
    };
  };

  return (
    <div className="select-none px-4 pb-6 pt-10 sm:px-8">
      <div
        className="relative aspect-[16/10] w-full touch-pan-y"
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 40) (dx * sign < 0 ? next : prev)();
          else next();
        }}
      >
        {images.map((img, i) => (
          <div
            key={img.src}
            className="absolute inset-0 cursor-pointer overflow-hidden rounded-xl border border-ink-200 bg-ink-900 shadow-xl shadow-black/20 dark:border-white/10 will-change-transform"
            style={{
              ...cardStyle(i),
              transition:
                "transform 0.45s cubic-bezier(0.16,1,0.3,1), opacity 0.45s ease",
            }}
            aria-hidden={i !== active}
          >
            <img
              src={img.src}
              alt={img.alt}
              loading={i === 0 ? "eager" : "lazy"}
              draggable={false}
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>

      {n > 1 && (
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={prev}
            aria-label={prevLabel}
            className="rounded-full border border-ink-300 bg-white/60 p-1.5 text-ink-700 transition hover:bg-ink-100 dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
          >
            {isRTL ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
          <div className="flex items-center gap-1.5">
            {images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`${i + 1} / ${n}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === active ? "w-5 bg-brand-500" : "w-1.5 bg-ink-300 hover:bg-ink-400 dark:bg-white/30 dark:hover:bg-white/60"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={next}
            aria-label={nextLabel}
            className="rounded-full border border-ink-300 bg-white/60 p-1.5 text-ink-700 transition hover:bg-ink-100 dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
          >
            {isRTL ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          </button>
          <span className="ms-1 text-[0.7rem] tabular-nums text-ink-500 dark:text-ink-400">
            {active + 1}/{n}
          </span>
        </div>
      )}
    </div>
  );
}

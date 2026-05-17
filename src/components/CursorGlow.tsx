import { useEffect, useRef, useState } from "react";

/** Soft light pool on dark ground — follows the pointer, lerp-smoothed. */
export default function CursorGlow() {
  const [pos, setPos] = useState({ x: -9999, y: -9999 });
  const target = useRef({ x: -9999, y: -9999 });
  const current = useRef({ x: -9999, y: -9999 });
  const raf = useRef<number>(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const onMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
    };

    const tick = () => {
      const ease = 0.11;
      current.current.x += (target.current.x - current.current.x) * ease;
      current.current.y += (target.current.y - current.current.y) * ease;
      setPos({ x: current.current.x, y: current.current.y });
      raf.current = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[5]"
      style={{
        background: `radial-gradient(
          38vmin circle at ${pos.x}px ${pos.y}px,
          rgba(255, 255, 255, 0.09) 0%,
          rgba(255, 255, 255, 0.04) 28%,
          rgba(255, 255, 255, 0.015) 48%,
          transparent 65%
        )`,
      }}
    />
  );
}

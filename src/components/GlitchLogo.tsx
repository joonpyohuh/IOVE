import { useEffect, useRef, useState } from "react";

/**
 * IOVE wordmark — first glyph flickers I ⇄ L with chromatic split.
 * Restrained: ~240ms burst every ~5s.
 */

type Props = {
  className?: string;
  cadenceMs?: number;
};

export default function GlitchLogo({
  className = "text-[18vw] sm:text-[14vw] md:text-[12vw] lg:text-[11vw]",
  cadenceMs = 5500,
}: Props) {
  const [glyph, setGlyph] = useState<"I" | "L">("I");
  const [bursting, setBursting] = useState(false);
  const charRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let alive = true;
    let burstTimeout: ReturnType<typeof setTimeout> | undefined;
    let flipTimeout: ReturnType<typeof setTimeout> | undefined;

    const schedule = () => {
      const jitter = cadenceMs * (0.6 + Math.random() * 1.0);
      burstTimeout = setTimeout(burst, jitter);
    };

    const burst = () => {
      if (!alive) return;
      setBursting(true);

      const swapAt = 60 + Math.random() * 100;
      flipTimeout = setTimeout(() => {
        if (!alive) return;
        setGlyph("L");
        const hold = 70 + Math.random() * 110;
        flipTimeout = setTimeout(() => {
          if (!alive) return;
          setGlyph("I");
        }, hold);
      }, swapAt);

      setTimeout(() => {
        if (!alive) return;
        setBursting(false);
        schedule();
      }, 260);
    };

    schedule();
    return () => {
      alive = false;
      if (burstTimeout) clearTimeout(burstTimeout);
      if (flipTimeout) clearTimeout(flipTimeout);
    };
  }, [cadenceMs]);

  return (
    <h1
      className={[
        "font-display select-none leading-none tracking-mega text-bone-50",
        className,
      ].join(" ")}
      aria-label="IOVE"
    >
      <span
        ref={charRef}
        className={["glitch", bursting ? "is-glitching" : ""].join(" ")}
        data-glitch={glyph}
        aria-hidden="true"
      >
        <span className="glitch__core relative z-10">{glyph}</span>
      </span>
      <span aria-hidden="true">OVE</span>
    </h1>
  );
}

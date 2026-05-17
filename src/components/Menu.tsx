import { useEffect, useState } from "react";

type Group = {
  label: string;
  items: { name: string; href: string; note?: string }[];
};

const groups: Group[] = [
  {
    label: "ARCHIVE",
    items: [
      { name: "26 SS", href: "#26ss", note: "current" },
      { name: "26 FW", href: "#26fw", note: "soon" },
    ],
  },
  {
    label: "CATEGORY",
    items: [
      { name: "Clothes", href: "#clothes" },
      { name: "Objet", href: "#objet" },
    ],
  },
  {
    label: "CONTACT",
    items: [
      { name: "Dispatch", href: "#dispatch" },
      { name: "Atelier", href: "#atelier" },
    ],
  },
];

export default function Menu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        className="fixed right-6 top-6 z-50 flex items-center gap-3 sm:right-10 sm:top-8"
      >
        <span className="font-mono text-[10px] tracking-[0.32em] text-bone-100/70 transition-colors hover:text-bone-50">
          MENU
        </span>
        <span aria-hidden className="flex flex-col items-end gap-[5px]">
          <span className="block h-px w-6 bg-bone-100/70" />
          <span className="block h-px w-4 bg-bone-100/70" />
        </span>
      </button>

      <div
        onClick={() => setOpen(false)}
        aria-hidden
        className={[
          "fixed inset-0 z-40 transition-[opacity,backdrop-filter] duration-500",
          open
            ? "opacity-100 backdrop-blur-[3px] pointer-events-auto"
            : "opacity-0 pointer-events-none",
        ].join(" ")}
        style={{ background: "rgba(0, 0, 0, 0.55)" }}
      />

      <aside
        aria-hidden={!open}
        className={[
          "fixed inset-y-0 right-0 z-50 flex w-full flex-col bg-night-elevated transition-transform duration-[650ms] ease-[cubic-bezier(0.2,0.7,0.1,1)] sm:w-[480px] md:w-[46vw] md:max-w-[640px]",
          "border-l border-night-border",
          open ? "translate-x-0" : "translate-x-full",
        ].join(" ")}
      >
        <div className="flex items-center justify-between px-8 pt-7 sm:px-12 sm:pt-9">
          <span className="font-display text-[0.95rem] tracking-[0.42em] text-bone-100">
            IOVE
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="flex items-center gap-3"
          >
            <span className="font-mono text-[10px] tracking-[0.32em] text-bone-200/50 transition-colors hover:text-bone-100">
              CLOSE
            </span>
            <span aria-hidden className="relative block h-3 w-3">
              <span className="absolute inset-x-0 top-1/2 block h-px -translate-y-1/2 rotate-45 bg-bone-100/70" />
              <span className="absolute inset-x-0 top-1/2 block h-px -translate-y-1/2 -rotate-45 bg-bone-100/70" />
            </span>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-8 py-12 sm:px-12 sm:py-14">
          <ul className="flex flex-col gap-10">
            {groups.map((g) => (
              <li key={g.label}>
                <p className="font-mono text-[9px] tracking-[0.32em] text-bone-200/40">
                  — {g.label}
                </p>
                <ul className="mt-3 flex flex-col gap-0.5">
                  {g.items.map((it) => (
                    <li key={it.name}>
                      <a
                        href={it.href}
                        onClick={() => setOpen(false)}
                        className="group flex items-baseline gap-4 py-0.5"
                      >
                        <span
                          aria-hidden
                          className="block h-px w-0 bg-bone-100/60 transition-[width] duration-500 ease-out group-hover:w-5"
                        />
                        <span className="font-display text-[1.25rem] leading-[1.2] tracking-[0.02em] text-bone-100 transition-colors sm:text-[1.4rem]">
                          {it.name}
                        </span>
                        {it.note && (
                          <span className="font-hand text-[0.85rem] text-bone-200/45">
                            — {it.note}
                          </span>
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-night-border px-8 py-6 sm:px-12">
          <p className="font-display text-[0.8rem] italic tracking-[0.06em] text-bone-200/40">
            the beauty of inefficiency
          </p>
        </div>
      </aside>
    </>
  );
}

import GlitchLogo from "./components/GlitchLogo";
import CursorGlow from "./components/CursorGlow";
import Menu from "./components/Menu";

export default function App() {
  return (
    <div
      id="top"
      className="grain scanline relative flex min-h-[100svh] flex-col bg-night text-bone-100"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 20%, #1a1a1e 0%, #0f0f11 45%, #080809 100%)",
        }}
      />

      <CursorGlow />

      <header className="fixed left-6 top-6 z-50 sm:left-10 sm:top-8">
        <a
          href="#top"
          aria-label="IOVE — home"
          className="font-display text-[1.05rem] tracking-[0.42em] text-bone-100/90 transition-colors hover:text-bone-50"
        >
          IOVE
        </a>
      </header>

      <Menu />

      <main className="relative z-10 flex flex-1 items-center justify-center px-6 sm:px-10">
        <div className="relative flex flex-col items-center">
          <GlitchLogo />

          <p
            className="anim-fade mt-10 font-display text-[1.1rem] italic tracking-[0.05em] text-bone-200/70 sm:mt-12 sm:text-[1.35rem]"
            style={{ animationDelay: "300ms" }}
          >
            the beauty of inefficiency
          </p>
        </div>
      </main>

      <footer className="relative z-10 px-6 pb-10 sm:px-10 sm:pb-12">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="anim-fade max-w-[44ch] font-kr text-[13.5px] leading-[1.95] text-bone-200/60 sm:text-[14px]">
            AI 시대에 효율이 아닌 비효율이 주는,
            <br />
            사람만이 줄 수 있는 아름다움들을 다룹니다.
            <br />
            <span className="text-bone-100/90">완벽하지 않아도 됩니다.</span>
          </p>

          <div className="anim-fade flex items-center gap-6 font-mono text-[10px] tracking-[0.3em] text-bone-200/45">
            <span>© {new Date().getFullYear()}</span>
            <span aria-hidden className="block h-px w-8 bg-bone-200/25" />
            <span>26 — 새벽</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

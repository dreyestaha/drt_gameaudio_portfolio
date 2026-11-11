import { btnPrimary, btnSecondary } from "./ui";

const goTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="
        relative isolate overflow-hidden
        flex flex-col items-center justify-center text-center min-h-[88svh] px-4 w-full
        timeline-view animate-range-exit animate-fade-out
      "
    >
      {/* Background Image */}
      <div className="absolute inset-0 -z-10 overflow-hidden opacity-80 animate-fade-in animate-duration-1000">
        <div className="hero-zoom absolute inset-0 bg-[url(/img/site/bg.webp)] bg-no-repeat bg-cover bg-center" />
      </div>

      {/* Overlay gradient hacia negro */}
      <div
        className="absolute inset-0 bg-linear-to-b from-transparent via-black/20 to-black -z-10"
      />

      {/* Halo de acento que "respira" detrás del título */}
      <div
        aria-hidden="true"
        className="hero-halo pointer-events-none absolute left-1/2 top-[45%] -z-10 h-72 w-[min(90vw,42rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent blur-3xl"
      />

      <div className="relative z-10 w-full max-w-6xl pt-16">
        <div className="p-4 sm:p-8 animate-blurred-fade-in animate-duration-2500">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 wrap-break-word md:tracking-[0.25em] lg:tracking-[0.4em]">
            DRT GAME AUDIO
          </h1>
          <p className="text-lg md:text-2xl text-gray-200 mb-8">
            Immersive Sound Design & Music for Games
          </p>
        </div>

        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row animate-duration-2000 animate-delay-2000 animate-fade-in">
          <button onClick={() => goTo("showreel")} className={`${btnPrimary} w-full sm:w-auto`}>
            Listen
          </button>
          <button onClick={() => goTo("contact")} className={`${btnSecondary} w-full sm:w-auto`}>
            Contact
          </button>
        </div>
      </div>
    </section>
  );
}

import SectionTitle from "./SectionTitle";

export default function Showreel() {
  return (
    <section
      id="showreel"
      className="scroll-mt-16 mx-auto max-w-7xl px-4 sm:px-5 py-16 sm:py-24"
    >
      <div className="max-w-5xl mx-auto w-full timeline-view animate-fade-in animate-range-entry">
        <SectionTitle>Showreel</SectionTitle>

        <div
          className="aspect-video w-full max-w-3xl mx-auto rounded-lg overflow-hidden
            timeline-view animate-range-[entry_10%_contain_30%] animate-fade-in"
        >
          <iframe
            className="w-full h-full border-0"
            src="https://www.youtube.com/embed/jSgdsWDctkU?si=M0OedxNVrIBxD1Vo"
            title="Showreel"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
}

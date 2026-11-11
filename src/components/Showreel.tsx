import SectionTitle from "./SectionTitle";
import YouTubeEmbed from "./YouTubeEmbed";

export default function Showreel() {
  return (
    <section
      id="showreel"
      className="scroll-mt-16 bg-black px-4 sm:px-5 py-16 sm:py-24"
    >
      <div className="max-w-5xl mx-auto w-full timeline-view animate-fade-in animate-range-entry">
        <SectionTitle index="01">Showreel</SectionTitle>

        <div
          className="aspect-video w-full max-w-3xl mx-auto rounded-xl overflow-hidden border border-white/10 shadow-2xl shadow-accent/5
            timeline-view animate-range-[entry_10%_contain_30%] animate-fade-in"
        >
          <YouTubeEmbed id="jSgdsWDctkU" title="Showreel" className="h-full" />
        </div>
      </div>
    </section>
  );
}

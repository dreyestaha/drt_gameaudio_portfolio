import SectionTitle from "./SectionTitle";
import YouTubeEmbed from "./YouTubeEmbed";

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
          <YouTubeEmbed id="jSgdsWDctkU" title="Showreel" className="h-full" />
        </div>
      </div>
    </section>
  );
}

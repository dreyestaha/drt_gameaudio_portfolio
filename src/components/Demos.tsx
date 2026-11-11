import SectionTitle from "./SectionTitle";

export default function Demos() {
  return (
    <section
      id="demos"
      className="scroll-mt-16 bg-neutral-950 border-t border-white/5 px-4 sm:px-5 py-16 sm:py-24"
    >
      <div className="max-w-5xl mx-auto w-full">
        <div className="timeline-view animate-fade-in animate-range-[entry_20%_contain_30%]">
          <SectionTitle index="02">Demo</SectionTitle>
        </div>

        <div className="timeline-view animate-fade-in animate-range-entry">
          {/* Technical demo (desactivado)
          <h3 className="text-2xl text-center font-bold text-gray-200 mb-5">Technical Demo <em className='font-semibold'>- Wwise -</em></h3>
          <div className="rounded-lg overflow-hidden aspect-video max-w-3xl mx-auto">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/5Y3G3wki2xU?si=1i0Hp4CFEJWu5tJ4"
              title="tech-demo"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
          */}

          {/* Music demo */}
          <h3 className="font-display text-xl sm:text-2xl text-center font-semibold text-gray-200 mb-5">
            Music Demo
          </h3>
          {/* SoundCloud embeds */}
          <iframe
            className="w-full h-87.5 sm:h-112.5 border-0 rounded-xl"
            title="Music Demo playlist"
            loading="lazy"
            scrolling="no"
            allow="autoplay"
            src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/playlists/soundcloud%253Aplaylists%253A1494097957&color=%232dd4bf&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true"
          ></iframe>
        </div>
      </div>
    </section>
  );
}

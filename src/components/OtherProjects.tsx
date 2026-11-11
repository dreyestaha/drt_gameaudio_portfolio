import SectionTitle from "./SectionTitle";
import YouTubeEmbed from "./YouTubeEmbed";
import { cardClass, chipClass } from "./ui";

type Video = { id: string; title: string };

const experiments: Video[] = [
  { id: "j4ELCntDXrM", title: "Experimento n° 1" },
  { id: "hm9nsX7Sw4I", title: "Experimento n° 2" },
  { id: "cNQe92X6q9Y", title: "Experimento n° 3" },
];

const ytLink = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export default function OtherProjects() {
  return (
    <section
      id="other-projects"
      className="scroll-mt-16 bg-neutral-950 border-t border-white/5 px-4 sm:px-5 py-16 sm:py-24"
    >
      <div className="max-w-6xl mx-auto">
        <SectionTitle index="04">Other Projects</SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {/* Trazos I */}
          <article className={`${cardClass} flex flex-col p-4 sm:p-6`}>
            <YouTubeEmbed id="eGKtyFTs-gE" title="Trazos I" className="rounded-lg overflow-hidden" />
            <h3 className="font-display text-xl sm:text-2xl font-semibold mt-5 mb-3">
              <a
                href={ytLink("eGKtyFTs-gE")}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                Trazos I <span aria-hidden="true" className="text-accent">↗</span>
              </a>
            </h3>
            <p className="text-gray-400">
              An experimental music piece exploring textures and soundscapes.
            </p>
            <div className="mt-auto pt-4">
              <span className={chipClass}>Music, sound design and video editing</span>
            </div>
          </article>

          {/* Trazos II */}
          <article className={`${cardClass} flex flex-col p-4 sm:p-6`}>
            <YouTubeEmbed id="DmHzCf5pCbU" title="Trazos II" className="rounded-lg overflow-hidden" />
            <h3 className="font-display text-xl sm:text-2xl font-semibold mt-5 mb-3">
              <a
                href={ytLink("DmHzCf5pCbU")}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                Trazos II <span aria-hidden="true" className="text-accent">↗</span>
              </a>
            </h3>
            <p className="text-gray-400">
              An experimental music piece exploring textures and soundscapes. Made in
              collaboration with Challotte EL Moussaed -Visuals
            </p>
            <div className="mt-auto pt-4">
              <span className={chipClass}>Music and Sound Design</span>
            </div>
          </article>

          {/* Experiment series */}
          <article className={`${cardClass} md:col-span-2 p-4 sm:p-6`}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {experiments.map((exp) => (
                <div key={exp.id}>
                  <YouTubeEmbed {...exp} className="rounded-lg overflow-hidden" />
                  <h3 className="font-display text-lg sm:text-xl font-semibold mt-3">
                    <a
                      href={ytLink(exp.id)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-accent transition-colors"
                    >
                      {exp.title} <span aria-hidden="true" className="text-accent">↗</span>
                    </a>
                  </h3>
                </div>
              ))}
            </div>

            <p className="text-gray-400 mt-5">
              A series of experimental music small pieces exploring different synthesis
              techniques and manipulating <span className="italic">found sounds</span>.
            </p>
            <div className="pt-4">
              <span className={chipClass}>Music, Sound Design and video editing</span>
            </div>
          </article>

          {/* Yanantin */}
          <article className={`${cardClass} md:col-span-2 grid grid-cols-1 md:grid-cols-2 overflow-hidden`}>
            <div className="p-4 sm:p-6">
              <img
                className="w-full h-auto object-contain rounded-lg"
                src="/img/assets/yanantin-tapa.webp"
                alt="Yanantin, six pieces for solo piano"
                loading="lazy"
              />
            </div>

            <div className="flex flex-col justify-center p-4 pt-0 sm:p-6 md:pl-0">
              <h3 className="font-display text-xl sm:text-2xl font-semibold mb-4">
                Yanantin, six pieces for solo piano
              </h3>
              <p className="text-gray-400 mb-4 text-left">
                Yanantin, six pieces for piano, is a project funded by the Chilean
                Ministry of Culture (CNCA) for the composition, recording, and
                publication of an album and a score book. The six works belong to a
                cycle entitled Yanantin, a pre-Columbian concept from the Andean
                highlands that embodies the union of two opposing elements and their
                inseparability, as each defines the other. This notion inspired the
                pieces in the cycle, which coexist within a united Latin America through
                a musical language that moves between the popular, the scholarly, and
                the traditional.
              </p>
              <p className="text-sm text-gray-500 italic">
                Music composition, score editing, and recording production. Recording
                and production by Tomás Pérez. Piano performed by Julio Torres
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

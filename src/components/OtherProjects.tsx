import SectionTitle from "./SectionTitle";

const ytAllow =
  "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

type Video = { id: string; si: string; title: string };

const experiments: Video[] = [
  { id: "j4ELCntDXrM", si: "bhRnV2IkX7lnnD51", title: "Experimento n° 1" },
  { id: "hm9nsX7Sw4I", si: "jXgHZTdvtaE6HFNh", title: "Experimento n° 2" },
  { id: "cNQe92X6q9Y", si: "ev24opQWJAHB5tp2", title: "Experimento n° 3" },
];

function VideoFrame({ id, si, title }: Video) {
  return (
    <div className="aspect-video bg-gray-800">
      <iframe
        className="border-0 w-full h-full"
        src={`https://www.youtube.com/embed/${id}?si=${si}`}
        title={title}
        loading="lazy"
        allow={ytAllow}
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  );
}

export default function OtherProjects() {
  return (
    <section
      id="other-projects"
      className="scroll-mt-16 px-4 sm:px-5 py-16 sm:py-24 bg-black"
    >
      <div className="max-w-6xl mx-auto">
        <SectionTitle>Other Projects</SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {/* Trazos I */}
          <div className="bg-gray-900 rounded-lg p-4 sm:p-6 hover:bg-gray-800 transition-colors">
            <VideoFrame id="eGKtyFTs-gE" si="GueJrKePlHjxo-10" title="Trazos I" />
            <a
              href="https://www.youtube.com/watch?v=eGKtyFTs-gE&list=RDeGKtyFTs-gE&start_radio=1"
              target="_blank"
              rel="noopener noreferrer"
            >
              <h3 className="text-xl sm:text-2xl font-semibold mb-3 py-3">Trazos I</h3>
            </a>
            <p className="text-gray-400 mb-4">
              An experimental music piece exploring textures and soundscapes.
            </p>
            <p className="text-sm text-gray-500 text-right italic">
              Music, sound design and video editing
            </p>
          </div>

          {/* Trazos II */}
          <div className="bg-gray-900 rounded-lg p-4 sm:p-6 hover:bg-gray-800 transition-colors">
            <VideoFrame id="DmHzCf5pCbU" si="ujod7l3bkOf9BgcL" title="Trazos II" />
            <a
              href="https://www.youtube.com/watch?v=DmHzCf5pCbU&list=RDDmHzCf5pCbU&start_radio=1"
              target="_blank"
              rel="noopener noreferrer"
            >
              <h3 className="text-xl sm:text-2xl font-semibold mb-3 py-3">Trazos II</h3>
            </a>
            <p className="text-gray-400 mb-4">
              An experimental music piece exploring textures and soundscapes. Made in
              collaboration with Challotte EL Moussaed -Visuals
            </p>
            <p className="text-sm text-gray-500 text-right italic">Music and Sound Design</p>
          </div>

          {/* Experiment series */}
          <div className="md:col-span-2 bg-gray-900 rounded-lg p-4 sm:p-6 hover:bg-gray-800 transition-colors">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {experiments.map((exp) => (
                <div key={exp.id}>
                  <VideoFrame {...exp} />
                  <a
                    href={`https://www.youtube.com/watch?v=${exp.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <h3 className="text-lg sm:text-xl font-semibold py-3 px-1">
                      {exp.title}
                    </h3>
                  </a>
                </div>
              ))}
            </div>

            <p className="text-gray-400 mt-2 mb-4 px-1">
              A series of experimental music small pieces exploring different synthesis
              techniques and manipulating <span className="italic">found sounds</span>.
            </p>
            <p className="text-sm text-gray-500 text-right italic">
              Music, Sound Design and video editing
            </p>
          </div>

          {/* Yanantin */}
          <div className="md:col-span-2 bg-gray-900 grid grid-cols-1 md:grid-cols-2 rounded-xl hover:bg-gray-800 transition-colors">
            <div className="p-4 sm:p-6">
              <img
                className="w-full h-auto md:h-full object-contain md:object-cover rounded-lg"
                src="/img/assets/yanantin-tapa.png"
                alt="Yanantin, six pieces for solo piano"
                loading="lazy"
              />
            </div>

            <div className="flex flex-col justify-center p-4 pt-0 sm:p-6 md:pl-0">
              <h3 className="text-xl font-semibold mb-4">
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
              <p className="text-sm text-gray-500 text-right italic">
                Music composition, score editing, and recording production. Recording
                and production by Tomás Pérez. Piano performed by Julio Torres
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

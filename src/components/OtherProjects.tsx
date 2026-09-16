

export default function OtherProjects(){

    return (
        <section
            id="other-projects"
            className="px-4 pt-20 bg-black"
          >
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl font-bold mb-12 text-center">
                Other Projects
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Project Card Example */}
                <div className="bg-gray-900 rounded-lg p-6 hover:bg-gray-800 transition-colors">
                  
                  <div className="aspect-video bg-gray-800">
                    <iframe 
                      className='border-0'
                      width="100%" 
                      height="100%" 
                      src="https://www.youtube.com/embed/eGKtyFTs-gE?si=GueJrKePlHjxo-10" 
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                      referrerPolicy="strict-origin-when-cross-origin" 
                      allowFullScreen>  
                    </iframe>
                  </div>
                  
                  <a href="https://www.youtube.com/watch?v=eGKtyFTs-gE&list=RDeGKtyFTs-gE&start_radio=1" target='blank'><h3 className="text-2xl font-semibold mb-3 py-3">Trazos I</h3></a>
                  <p className="text-gray-400 mb-4">
                    An experimental music piece exploring textures and soundscapes. 
                  </p>
                  <p className="text-mg text-gray-500 text-right italic">Music, sound design and video editing</p>
                  
                    Learn more →
                  
                </div>
                {/* Project Card Example */}
                <div className="bg-gray-900 rounded-lg p-6 hover:bg-gray-800 transition-colors">
                  
                  <div className="aspect-video bg-gray-800">
                    <iframe 
                      className='border-0'
                      width="100%" 
                      height="100%" 
                      src="https://www.youtube.com/embed/DmHzCf5pCbU?si=ujod7l3bkOf9BgcL" 
                      title="YouTube video player" 
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                      referrerPolicy="strict-origin-when-cross-origin" 
                      allowFullScreen>
                    </iframe> 
                  </div>
                  
                  <a href="https://www.youtube.com/watch?v=DmHzCf5pCbU&list=RDDmHzCf5pCbU&start_radio=1" target='blank'><h3 className="text-2xl font-semibold mb-3 py-3">Trazos II</h3></a>
                  <p className="text-gray-400 mb-4">
                    An experimental music piece exploring textures and soundscapes. Made in collaboration with Challotte EL Moussaed -Visuals
                  </p>
                  <p className="text-mg text-gray-500 text-right italic">Music and Sound Design</p>
                  
                    Learn more →
                  
                </div>
                {/* Experiment series */}
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="bg-gray-900 rounded-lg py-6 hover:bg-gray-800 transition-colors w-full">
                      <div className="flex flex-col md:flex-row gap-4 px-4">
                        {/* Experimento 1 */}
                        <div className="w-full md:w-1/3">
                          <div className="aspect-video">
                            <iframe
                              className="border-0 w-full h-full"
                              src="https://www.youtube.com/embed/j4ELCntDXrM?si=bhRnV2IkX7lnnD51"
                              title="YouTube video player"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                              referrerPolicy="strict-origin-when-cross-origin"
                              allowFullScreen
                            />
                          </div>
                          <a
                            href="https://www.youtube.com/watch?v=j4ELCntDXrM&list=RDj4ELCntDXrM&start_radio=1"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <h3 className="text-xl font-semibold mb-3 py-3 px-1">
                              Experimento n° 1
                            </h3>
                          </a>
                        </div>

                        {/* Experimento 2 */}
                        <div className="w-full md:w-1/3">
                          <div className="aspect-video">
                            <iframe
                              className="border-0 w-full h-full"
                              src="https://www.youtube.com/embed/hm9nsX7Sw4I?si=jXgHZTdvtaE6HFNh"
                              title="YouTube video player"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                              referrerPolicy="strict-origin-when-cross-origin"
                              allowFullScreen
                            />
                          </div>
                          <a
                            href="https://www.youtube.com/watch?v=hm9nsX7Sw4I&list=RDhm9nsX7Sw4I&start_radio=1"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <h3 className="text-xl font-semibold mb-3 py-3 px-1">
                              Experimento n° 2
                            </h3>
                          </a>
                        </div>

                        {/* Experimento 3 */}
                        <div className="w-full md:w-1/3">
                          <div className="aspect-video">
                            <iframe
                              className="border-0 w-full h-full"
                              src="https://www.youtube.com/embed/cNQe92X6q9Y?si=ev24opQWJAHB5tp2"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                              referrerPolicy="strict-origin-when-cross-origin"
                              allowFullScreen
                            />
                          </div>
                          <a
                            href="https://www.youtube.com/watch?v=cNQe92X6q9Y&list=RDcNQe92X6q9Y&start_radio=1"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <h3 className="text-xl font-semibold mb-3 py-3 px-1">
                              Experimento n° 3
                            </h3>
                          </a>
                        </div>
                      </div>

                      <p className="text-gray-400 mb-4 mx-6 px-1">
                        A series of experimental music small pieces exploring different synthesis
                        techniques and manipulating <span className="italic">found sounds</span>.
                      </p>
                      <p className="text-mg text-gray-500 text-right italic mx-6">
                        Music, Sound Design and video editing
                      </p>
                    </div>
                  </div>

                {/* Yanantin */}
                  <div className="w-full max-w-6xl mx-auto">
                    <div className="bg-gray-900 grid grid-cols-1 md:grid-cols-2 rounded-xl hover:bg-gray-800 transition-colors">
                      {/* Imagen */}
                      <div className="aspect-video md:aspect-auto">
                        <img
                          className="w-full h-full object-cover rounded-lg p-6"
                          src="./img/assets/yanantin-tapa.png"
                          alt="Yanantin, seis pieza para piano solo"
                        />
                      </div>

                      {/* Texto */}
                      <div className="flex flex-col justify-center p-6">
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
                        <p className="text-mg text-gray-500 text-right italic">
                          Music composition, score editing, and recording production. Recording
                          and production by Tomás Pérez. Piano performed by Julio Torres
                        </p>
                      </div>
                    </div>
                  </div>
                {/* Repite para más proyectos */}
              </div>
            </div>
          </section>

    )
}
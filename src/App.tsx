import Demos from "./components/Demos";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Showreel from "./components/Showreel";


function App() {
  

  const currentYear = new Date().getFullYear();

  return (
    <div className="bg-cyan-950 text-white min-h-screen font-sans">
      <div className="">

   
      <header>
        <Header />
      </header>

      {/* Hero Section */}
      <Hero />

        <main className="pt-16 ">
          
          <Showreel />

          <Demos/>  


          {/* Games Section */}
          <section
            id="games"
            className="px-4 pt-5 bg-gradient-to-b from-gray-900 to-black"
          >
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl font-bold mb-12 text-center">Games</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">

                {/* Game Card Example */}
                <div className="bg-gray-900 rounded-lg overflow-hidden hover:transform hover:scale-105 transition-transform">
                  <div className="aspect-video bg-gray-800"></div>
                  <div className="p-6">
                    <a href="https://hosomeowa.itch.io/junction" target='blank'><h3 className="text-xl font-semibold mb-2">Junction</h3></a>
                    <p className="text-gray-400">Play as a private investigator: track down a runaway heiress before a legion of infectious machines turns her into one of the glamorous but troubled city’s disappeared people.</p>
                    <p className="text-mg text-gray-500 text-right italic">Music and Interactive music Design</p>
                  </div>
                </div>
                {/* Game Card Example */}
                <div className="bg-gray-900 rounded-lg overflow-hidden hover:transform hover:scale-105 transition-transform">
                  <div className="aspect-video bg-gray-800"></div>
                  <div className="p-6">
                    <a href="https://sensiblegnome.itch.io/potionpanic" target='blank'><h3 className="text-xl font-semibold mb-2">Potion-panic!</h3></a>
                    <p className="text-gray-400 pb-3">A witch themed pinball game where you can use magic to fling the orb. Once a potion is chosen in the middle screen ingredients will spawn around the map. The main orb will be able to collect these ingredients for the potion. </p>
                    <p className="text-mg text-gray-500 text-right italic">Music and Sound design</p>
                  </div>
                </div>
                {/* Game Card Example */}
                <div className="bg-gray-900 rounded-lg overflow-hidden hover:transform hover:scale-105 transition-transform">
                  <div className="aspect-video bg-gray-800"></div>
                  <div className="p-6">
                    <a href="https://lastinlineforusernames.itch.io/bare-bones-apothecary" target='blank'><h3 className="text-xl font-semibold mb-2">Bare-bones Apothecary</h3></a>
                    <p className="text-gray-400 pb-3">One part potion puzzler, one part grave-robbing game, Bare-Bones Apothecary puts your resurrected bones in charge of a potion shop during its busiest season. But you can’t show up to the fall festival looking like this. Good thing there’s just enough time to rob body parts from the fresh graves of those you’ve “accidentally” poisoned.
                    </p>
                    <p className="text-mg text-gray-500 text-right italic">Music</p>
                  </div>
                </div>
                {/* Game Card Example */}
                <div className="bg-gray-900 rounded-lg overflow-hidden hover:transform hover:scale-105 transition-transform">
                  <div className="aspect-video bg-gray-800">
                    <iframe 
                      className='border-0'
                      width="100%" 
                      height="100%" 
                      src="https://www.youtube.com/embed/Q8G0TJVelBk?si=ddf8MF0BqiN07Rkz" 
                      title="YouTube video player" 
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                      referrerpolicy="strict-origin-when-cross-origin" 
                      allowfullscreen>
                    </iframe>
                  </div>
                  <div className="p-6">
                    <a href="https://matheadgames.itch.io/umbral-dread" target='blank'><h3 className="text-xl font-semibold mb-2">Umbral Dread</h3></a>
                    <p className="text-gray-400 pb-3">Can you escape your haunted house? Keep out of the shadows, there's something lurking in them. Use your flashlight to defend yourself.</p>
                    <p className="text-mg text-gray-500 text-right italic">Music and Sound design</p>
                  </div>
                </div>
                {/* Game Card Example */}
                <div className="bg-gray-900 rounded-lg overflow-hidden hover:transform hover:scale-105 transition-transform">
                  <div className="aspect-video bg-gray-800"></div>
                  <div className="p-6">
                    <a href="https://sensiblegnome.itch.io/doodle-duels-after-math-demo" target='blank'><h3 className="text-xl font-semibold mb-2">Doodle Duels: Aftermath</h3></a>
                    <p className="text-gray-400 pb-3">Doodle Duels: After Math is an arena survival deck-building game inspired by titles like Brotato and Rounds. Build and experiment with powerful decks using 72 unique cards. Collect treasures from bosses to unlock new abilities and enhance your strategy. Survive relentless waves of enemies and defeat the Teacher to prove your mastery!
                    </p>
                    <p className="text-mg text-gray-500 text-right italic">Music and Sound design</p>
                  </div>
                </div>
                
                {/* Game Card Example */}
                <div className="bg-gray-900 rounded-lg overflow-hidden hover:transform hover:scale-105 transition-transform">
                  <div className="aspect-video bg-gray-800">
                    </div>
                  
                  <div className="p-6">
                    <a href="https://mrscientist.itch.io/persesprotocol" target='blank'><h3 className="text-xl font-semibold mb-2">Perses Protocol</h3></a>
                    <p className="text-gray-400">A retro inspired 2d strategy game entry for the Retrograde Jam 4</p>
                    <p className="text-mg text-gray-500 text-right italic">Music and Sound Design</p>
                  </div>
                </div>
                {/* Repite para más proyectos */}
              </div>
            </div>
          </section>

          {/* Other Projects Section */}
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
                      referrerpolicy="strict-origin-when-cross-origin" 
                      allowfullscreen>  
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
                      referrerpolicy="strict-origin-when-cross-origin" 
                      allowfullscreen>
                    </iframe> 
                  </div>
                  
                  <a href="https://www.youtube.com/watch?v=DmHzCf5pCbU&list=RDDmHzCf5pCbU&start_radio=1" target='blank'><h3 className="text-2xl font-semibold mb-3 py-3">Trazos II</h3></a>
                  <p className="text-gray-400 mb-4">
                    An experimental music piece exploring textures and soundscapes. Made in collaboration with Challotte EL Moussaed -Visuals
                  </p>
                  <p className="text-mg text-gray-500 text-right italic">Music and Sound Design</p>
                  
                    Learn more →
                  
                </div>
                {/* Experiment series*/}
                <div className='grid col-span-2  md:flex-row md:space-y-0'>
                  <div className="bg-gray-900 rounded-lg py-6 hover:bg-gray-800 transition-colors">
                    <div className='flex justify-around gap-4'>
                      <div className="aspect-video p-4">
                        <iframe 
                        className='border-0'
                        width="100%" 
                        height="100%" 
                        src="https://www.youtube.com/embed/j4ELCntDXrM?si=bhRnV2IkX7lnnD51" 
                        title="YouTube video player" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" 
                        allowfullscreen></iframe>
                        <a href="https://www.youtube.com/watch?v=j4ELCntDXrM&list=RDj4ELCntDXrM&start_radio=1" target='blank'><h3 className="text-xl font-semibold mb-3 py-3 px-1">Experimento n° 1</h3></a>
                      </div>
                      <div className="aspect-video p-4">
                        <iframe 
                          className="border-0"
                          width="100%" 
                          height="100%" 
                          src="https://www.youtube.com/embed/hm9nsX7Sw4I?si=jXgHZTdvtaE6HFNh" 
                          title="YouTube video player"                          
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" 
                          allowfullscreen>
                        </iframe>
                        <a href="https://www.youtube.com/watch?v=hm9nsX7Sw4I&list=RDhm9nsX7Sw4I&start_radio=1" target='blank'><h3 className="text-xl font-semibold mb-3 py-3 px-1">Experimento n° 2</h3></a>
                      </div>
                      <div className="aspect-video p-4">
                        <iframe 
                          className='border-0'
                          width="100%" 
                          height="100%" 
                          src="https://www.youtube.com/embed/cNQe92X6q9Y?si=ev24opQWJAHB5tp2" 
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                          referrerpolicy="strict-origin-when-cross-origin" 
                          allowfullscreen>
                        </iframe>
                        <a href="https://www.youtube.com/watch?v=cNQe92X6q9Y&list=RDcNQe92X6q9Y&start_radio=1" target='blank'><h3 className="text-xl font-semibold mb-3 py-3 px-1">Experimento n° 3</h3></a>
                      </div>
                    </div>
                    <p className="text-gray-400 mb-4 mx-6 px-1">
                      A series of experimental music small pieces exploring different synthesis techniques and manipulating <span className='italic'>found sounds</span>.
                    </p>
                    <p className="text-mg text-gray-500 text-right italic mx-6">Music, Sound Design and video editing</p>
                  </div>
                </div>

                {/* Yanantin*/}
                <div className='w-6xl md:flex-row md:space-y-0 rounded-lg'>
                  <div 
                    className="bg-gray-900 grid grid-cols-2 rounded-xl hover:bg-gray-800 transition-colors ">
                    <div className="aspect-video">
                      <img 
                        className='max-w-full w-auto p-6 object-cover rounded-lg'
                        src="./src/assets/img/yanantin-tapa.png"  
                        alt="Yanantin, seis pieza para piano solo" 
                        />
                    </div>
                    <div className='items-center justify-center flex flex-col '>
                      <h3 className='text-xl font-semibold mb-4 mx-6 py-3 px-7 w-full'>Yanantin, six pieces for solo piano</h3>
                      <p className="text-gray-400 mb-4 mx-6 px-1 text-left">
                        Yanantin, six pieces for piano, is a project funded by the Chilean Ministry of Culture (CNCA) for the composition, recording, and publication of an album and a score book. The six works belong to a cycle entitled Yanantin, a pre-Columbian concept from the Andean highlands that embodies the union of two opposing elements and their inseparability, as each defines the other. This notion inspired the pieces in the cycle, which coexist within a united Latin America through a musical language that moves between the popular, the scholarly, and the traditional.
                        
                      </p>
                      <p className="text-mg text-gray-500 text-right italic mx-6 col-span-2"> Music composition, score editing, and recording production. 
                      Recording and production by Tomás Pérez. Piano performed by Julio Torres
                      </p>
                    </div>
                   
                  </div>
                </div>
                {/* Repite para más proyectos */}
              </div>
            </div>
          </section>

          {/* About Section */}
          <section
            id="about"
            className="flex items-center justify-center px-4 py-20  from-black to-gray-900"
          >
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-bold mb-12 text-center">About</h2>
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="w-64 h-64 rounded-lg overflow-hidden shrink-0">
                  <img
                    src="./src/assets/img/drt.jpg"
                    alt="Composer"
                    className="w-full"
                  />
                </div>
                <div className="flex-1">
                  <p className="text-gray-300 leading-relaxed text-lg">
                    My music combines classical and experimental techniques to enhance the narrative and atmosphere of each video game. I create original compositions tailored to the identity of your project, designed to connect emotionally with players and enrich their gaming experience.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-black border-t border-gray-800 py-8">
          <div className="max-w-7xl mx-auto px-4 text-center text-gray-400">
            <p>© {currentYear} DRT. All rights reserved.</p>
          </div>
        </footer>
        </div>    
    </div>
  );
}

export default App;

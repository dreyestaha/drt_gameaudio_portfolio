import { useState } from 'react';


function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="bg-black text-white min-h-screen font-sans">
      {/* Navbar */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/65 backdrop-blur-sm ">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              {/* Nombre del compositor */}
              <h1 className="text-xl font-semibold tracking-widest">
                DRT GAME AUDIO
              </h1>

              {/* Desktop Menu */}
              <div className="hidden md:flex space-x-8">
                <button
                  onClick={() => scrollToSection('showreel')}
                  className="text-gray-300 hover:text-white transition-colors scroll-smooth"
                >
                  Showreel
                </button>
                <button
                  onClick={() => scrollToSection('demos')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Demos
                </button>
                <button
                  onClick={() => scrollToSection('games')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Games
                </button>
                <button
                  onClick={() => scrollToSection('other-projects')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Other Projects
                </button>
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  About
                </button>
              </div>

              

              {/* Mobile menu button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden text-gray-300 hover:text-white"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {mobileMenuOpen ? (
                    <path d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden bg-black border-t border-gray-800">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <button
                  onClick={() => scrollToSection('showreel')}
                  className="block w-full text-left px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-900"
                >
                  Showreel
                </button>
                <button
                  onClick={() => scrollToSection('demos')}
                  className="block w-full text-left px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-900"
                >
                  Demos
                </button>
                <button
                  onClick={() => scrollToSection('games')}
                  className="block w-full text-left px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-900"
                >
                  Games
                </button>
                <button
                  onClick={() => scrollToSection('other-projects')}
                  className="block w-full text-left px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-900"
                >
                  Other Projects
                </button>
                <button
                  onClick={() => scrollToSection('about')}
                  className="block w-full text-left px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-900"
                >
                  About
                </button>
              </div>
            </div>
          )}
        </nav>

        {/* Main Content */}
        <main className="pt-16 ">
          {/* Hero start */}
          <section className='grid grid-cols-2 min-h-8/12 max-w-7xl border mx-auto'>
            <div className='pt-40 px-20 flex flex-col items-end'>
              <h1 className='text-9xl font-black'>DRT</h1>
              <h2 className='text-5xl font-medium '>Game Audio</h2>

            </div>
            <div className='flex items-center'>
              <img
                src="https://placehold.co/400"
                alt="Composer"
                className="w-full h-auto"
              />
            </div>


          </section>

          {/* Showreel Section */}
          <section
            id="showreel"
            className="min-h-screen flex mx-auto border max-w-7xl items-center justify-center px-4 py-20 scroll-smooth"
          >
            <div className="max-w-5xl w-full">
              <h2 className="text-5xl font-bold mb-8">Showreel</h2>
              
              <div className="aspect-video bg-gray-900 rounded-lg overflow-hidden">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/jSgdsWDctkU?si=M0OedxNVrIBxD1Vo" 
                  title="Showreel"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </section>

          {/* Demos Section */}
          <section
            id="demos"
            className="px-4 pt-10 grid items-center grid-cols-2 grid-rows-2 border w-7xl mx-auto"
          >
            <h2 className="text-5xl font-bold border col-span-2">Demo</h2>
            <div className="mx-full">
              <div className="mx-auto border col-span-1 px-5">
                <h3 className='text-3xl font-bold text-gray-200 mt-15 mb-5'>Music Demo</h3>
                {/* SoundCloud embeds */}
                <iframe className='max-w-7xl w-full mx-auto'
                  height="300"
                  scrolling="no"
                  frameBorder="no"
                  allow="autoplay"
                  src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/playlists/soundcloud%253Aplaylists%253A1494097957&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true"
                ></iframe>
                {/* Añade más iframes según necesites */}
              </div>
            </div>
          
            {/* Technical demo */}

            <div className="w-full mx-auto border">
              <h3 className="text-3xl font-bold text-gray-200 mt-15 mb-5">Technical Demo <em className='font-style-italic font-semibold'>- Wwise -</em></h3>
              <div className="aspect-video rounded-lg overflow-hidden flex justify-center items-center">
                <iframe
                  className="max-w-3xl w-full h-full border-0 "
                  src="https://www.youtube.com/embed/5Y3G3wki2xU?si=1i0Hp4CFEJWu5tJ4"
                  title="tech-demo"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </section>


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
  );
}

export default App;

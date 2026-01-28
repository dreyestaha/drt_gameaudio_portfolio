
export default function Games(){
    return (
        <section
            id="games"
            className="px-4 pt-5 "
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
                      referrerPolicy="strict-origin-when-cross-origin" 
                      allowFullScreen>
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

    )
}
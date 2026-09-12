

export default function About(){
    
    return(
        <section
            id="about"
            className="flex items-center justify-center px-4 py-20  from-black to-gray-900"
          >
            <div className="max-w-4xl mx-auto">
              <h2 className="text-5xl font-bold text-gray-100 mb-12">About</h2>
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="w-64 h-64 rounded-lg overflow-hidden shrink-0">
                  <img
                    src="public/img/assets/DanielReyes.jpg"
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
    )
}
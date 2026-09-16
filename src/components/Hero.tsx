

export default function Hero() {
  return (
    <section
      id="hero"
      className="
        relative overflow-hidden
        flex flex-col items-center justify-center text-center min-h-screen px-4 w-full
        timeline-view animate-range-exit animate-fade-out
      "
    >
        {/* Background Image */}
        <div 
            className="absolute inset-0 bg-[url(/img/site/bg.jpg)] bg-no-repeat bg-cover bg-center opacity-80 -z-10 animate-fade-in animate-duration-1000"
        />

        {/* Overlay gradient hacia negro */}
        <div 
            className="absolute inset-0 bg-linear-to-b from-transparent to-black -z-10"
        />

        <div className="relative z-10">
            <div className="p-8 rounded-lg animate-blurred-fade-in animate-duration-2500">
                <h1 className="text-4xl md:text-6xl font-bold mb-4 md:tracking-[0.4em]">DRT GAME AUDIO</h1>
                <p className="text-lg md:text-2xl mb-6">
                Immersive Sound Design & Music for Games
                </p>
            </div>
            <div className="flex justify-end animate-duration-2000 animate-delay-2000 animate-fade-in">
                <button
                onClick={() => {
                  const element = document.getElementById('contact');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className="
                  animate-duration-1000 animate-delay-2000 animate-slide-in-right 
                  bg-transparent hover:bg-cyan-950/20 text-gray-300 font-semibold 
                  py-2 px-4 rounded border-gray-500 border-s-0 border-t-0 border-2 "
              >
                Contact
              </button>
              </div>
      </div>
    </section>
  );
}
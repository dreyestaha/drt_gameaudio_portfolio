

export default function Hero() {
  return (
    <section
      id="hero"
      className="
      
      flex flex-col items-center justify-center text-center min-h-screen px-4 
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
        <div className="">
            <div className="p-8 rounded-lg animate-blurred-fade-in animate-duration-2500 ">
                <h1 className="text-4xl md:text-6xl font-bold mb-4">DRT GAME AUDIO</h1>
                <p className="text-lg md:text-2xl mb-6">
                Immersive Sound Design & Music for Games
                </p>
                <button
                onClick={() => {
                    const element = document.getElementById('showreel');
                    if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition-colors"
                >
                View Showreel
                </button>
            </div>
      </div>
    </section>
  );
}
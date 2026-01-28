

export default function Hero() {
  return (
    <section
      id="hero"
      className="bg-[url(/img/site/bg.jpg)] opacity-80 bg-no-repeat flex flex-col items-center justify-center text-center min-h-screen px-4"
    >
      <div className="p-8 rounded-lg">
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
    </section>
  );
}
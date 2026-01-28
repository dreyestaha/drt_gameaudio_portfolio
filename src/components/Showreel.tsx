export default function Showreel() {
  return (
    
    <section
    id="showreel"
    className="min-h-screen flex mx-auto max-w-7xl items-center justify-center px-4 py-20 scroll-smooth timeline-view animate-range-rapid animate-fade-in"
    >
    <div className="max-w-5xl w-full">
        <h2 className="text-5xl font-bold mb-8 ">Showreel</h2>
        
        <div className="aspect-video max-w-3xl m-auto bg-gray-900 rounded-lg overflow-hidden">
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
    )
};
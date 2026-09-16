export default function Showreel() {
  return (
    
    <section
    id="showreel"
    className="min-h-screen flex mx-auto max-w-7xl items-center justify-center px-4 py-5 "
    >
    <div className="max-w-5xl w-full timeline-view animate-fade-in animate-range-entry">
        <h2 className="text-5xl font-bold pb-5 text-gray-100 mb-8 w-xl tracking-widest timeline-view animate-range-[entry_20%_contain_30%] animate-slide-in-left">Showreel</h2>
        
        <div className="aspect-video max-w-3xl m-auto rounded-lg overflow-hidden flex items-center justify-center
            scroll-smooth timeline-view animate-range-[entry_10%_contain_30%] animate-fade-in">
            <iframe
                className="max-w-3xl  aspect-video m-auto "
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
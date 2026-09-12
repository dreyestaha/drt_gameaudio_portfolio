

export default function Demos(){
    return (

        <section
            id="demos"
            className="min-h-screen  mx-auto max-w-7xl items-center justify-center px-5 py-8 flex flex-col"
          >
            <div className="max-w-5xl w-full timeline-view animate-fade-in animate-range-[entry_20%_contain_30%]">
                <h2 className="text-5xl font-bold  text-gray-100 w-xl tracking-widest timeline-view animate-range-[entry_20%_contain_30%] animate-slide-in-left">Demo</h2>
            </div>
            <div className="max-w-5xl w-full timeline-view animate-fade-in animate-range-entry grid grid-cols-1 gap-8">

            
              {/* Technical demo */}

                {/* <div className="w-full mx-auto timeline-view animate-fade-in animate-range-entry">
                    <h3 className="text-2xl text-center font-bold text-gray-200 mt-15 mb-5">Technical Demo <em className='font-style-italic font-semibold'>- Wwise -</em></h3>
                    <div className="rounded-lg overflow-hidden flex justify-center items-center">
                        <iframe
                        className="max-w-3xl w-full aspect-video"
                        src="https://www.youtube.com/embed/5Y3G3wki2xU?si=1i0Hp4CFEJWu5tJ4"
                        title="tech-demo"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        ></iframe>
                    </div>
                </div> */}
                {/* Music demo */}
                <div className="mx-full timeline-view animate-fade-in animate-range-entry">
                    <div className="mx-auto  col-span-1 px-5 pt-10 max-w-5xl w-full timeline-view animate-fade-in animate-range-entry">
                        <h3 className='text-2xl text-center font-bold text-gray-200 mt-5 mb-5'>Music Demo</h3>
                        {/* SoundCloud embeds */}
                        
                        <iframe className="" width="100%" height="450" scrolling="no" frameBorder="no" allow="autoplay" src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/playlists/soundcloud%253Aplaylists%253A1494097957&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true">
                        </iframe>

                        {/* Añade más iframes según necesites */}
                    </div>
                </div>
            </div>

          </section>

    );
}
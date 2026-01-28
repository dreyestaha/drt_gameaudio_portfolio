

export default function Demos(){
    return (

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

    );
}
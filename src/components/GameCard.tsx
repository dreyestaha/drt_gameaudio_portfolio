import { type game } from "../types";
import { useState } from "react";

type GameProp = {
    game: game,
  }

export default function GameCard({game} : GameProp) {
    
  const {name, description, workdone, image, link, videolink} = game;
  const [showVideo, setShowVideo] = useState(false);

    // Extraer el ID del video de YouTube del link
    // Asumiendo que link es algo como "https://www.youtube.com/watch?v=VIDEO_ID"
    // o "https://youtu.be/VIDEO_ID"
    const getYoutubeId = (url: string) => {
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? match[2] : null;
    };

    const videoId = getYoutubeId(videolink || "");

    const handleImageClick = () => {
        if (videoId) {
            setShowVideo(true);
        }
    };

    return (
      <div className="h-full">
          <div className="h-full bg-gray-800/70 rounded-lg overflow-hidden hover:bg-gray-800/90 transition [@media(hover:hover)]:hover:-translate-y-1 timeline-view animate-fade-in animate-range-entry">
            <div className="aspect-video">
                    {!showVideo ? (
                        <img
                            src={`/img/games/${image}`}
                            alt={name}
                            loading="lazy"
                            className={`w-full h-full object-contain p-3 sm:p-5 ${videoId ? 'cursor-pointer' : ''}`}
                            onClick={handleImageClick}
                        />
                    ) : (
                        <iframe
                            width="100%"
                            height="100%"
                            src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            title={name}
                            className="w-full h-full"
                        />
                    )}
            </div>
            
              <div className="p-4 sm:p-6">
                <a
                href={link}
                target='_blank'
                rel="noopener noreferrer"
                title={`Visit ${name} itch.io page`}
                >
                  <h3 className="text-xl font-semibold mb-2">{name}</h3>
                  <p className="text-gray-400">{description}</p>
                  <p className="text-sm text-gray-500 text-right italic mt-2">{workdone}</p>
                </a>
              </div>
          </div>
      </div>
    )
  }


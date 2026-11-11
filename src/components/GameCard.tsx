import { type game } from "../types";
import { useState } from "react";
import { cardClass, chipClass } from "./ui";

type GameProp = {
  game: game,
}

const LONG_TEXT = 170;

// Extrae el ID del vídeo de YouTube de una URL (watch?v=, youtu.be, embed...)
const getYoutubeId = (url: string) => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
};

export default function GameCard({ game }: GameProp) {
  const { name, description, workdone, image, link, videolink } = game;
  const [showVideo, setShowVideo] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const videoId = getYoutubeId(videolink || "");
  const isLong = description.length > LONG_TEXT;

  return (
    <article
      className={`${cardClass} flex h-full flex-col overflow-hidden [@media(hover:hover)]:hover:-translate-y-1 timeline-view animate-fade-in animate-range-entry`}
    >
      <div className="aspect-video bg-linear-to-br from-gray-900 to-black">
        {!showVideo ? (
          <img
            src={`/img/games/${image}`}
            alt={name}
            loading="lazy"
            className={`w-full h-full object-contain p-3 sm:p-5 ${videoId ? 'cursor-pointer' : ''}`}
            onClick={() => videoId && setShowVideo(true)}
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

      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <h3 className="font-display text-xl font-semibold mb-2">
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            title={`Visit ${name} itch.io page`}
            className="hover:text-accent transition-colors"
          >
            {name} <span aria-hidden="true" className="text-accent">↗</span>
          </a>
        </h3>

        <p className={`text-gray-400 ${expanded ? '' : 'line-clamp-4'}`}>{description}</p>
        {isLong && (
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            className="mt-2 self-start text-sm text-accent hover:underline"
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        )}

        <div className="mt-auto pt-4">
          <span className={chipClass}>{workdone}</span>
        </div>
      </div>
    </article>
  )
}

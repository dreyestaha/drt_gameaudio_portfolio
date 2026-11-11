import { useState } from "react";

const allow =
  "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

type Props = {
  id: string;
  title: string;
  className?: string;
};

/**
 * Carga solo la miniatura y monta el iframe de YouTube al pulsar play.
 * Evita cargar varios reproductores pesados a la vez (sobre todo en móvil).
 */
export default function YouTubeEmbed({ id, title, className = "" }: Props) {
  const [active, setActive] = useState(false);

  return (
    <div className={`relative aspect-video bg-gray-800 ${className}`}>
      {active ? (
        <iframe
          className="absolute inset-0 w-full h-full border-0"
          src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow={allow}
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setActive(true)}
          aria-label={`Play video: ${title}`}
          className="group absolute inset-0 w-full h-full cursor-pointer"
        >
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
            <span className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-black/70 border border-accent/70 transition group-hover:bg-accent group-hover:scale-105">
              <svg viewBox="0 0 24 24" className="h-7 w-7 translate-x-0.5 fill-white group-hover:fill-black" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}

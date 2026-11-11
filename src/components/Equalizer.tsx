const BARS = 44;

// Duraciones y retardos pseudo-aleatorios pero deterministas
const bars = Array.from({ length: BARS }, (_, i) => ({
  duration: 0.8 + (((i * 37) % 11) / 11) * 1.4,
  delay: -(((i * 53) % 13) / 13) * 2.4,
}));

export default function Equalizer() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 -z-10 flex h-28 items-end gap-0.5 px-2 opacity-60 sm:h-44 sm:gap-1 sm:px-4 mask-[linear-gradient(to_top,black,transparent)]"
    >
      {bars.map((b, i) => (
        <span
          key={i}
          className="eq-bar h-full flex-1 rounded-t-sm bg-linear-to-t from-accent/70 to-accent/0"
          style={{
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

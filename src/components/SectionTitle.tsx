type Props = {
  children: React.ReactNode;
  /** Número de sección, p. ej. "01" */
  index?: string;
  className?: string;
};

export default function SectionTitle({ children, index, className = "" }: Props) {
  return (
    <div className={`mb-8 sm:mb-12 ${className}`}>
      {index && (
        <span className="font-display text-sm tracking-[0.3em] text-accent">
          {index}
        </span>
      )}
      <h2 className="font-display text-3xl sm:text-5xl font-bold text-gray-100 tracking-widest wrap-break-word timeline-view animate-range-[entry_20%_contain_30%] animate-slide-in-left">
        {children}
      </h2>
      <span className="mt-4 block h-px w-16 bg-accent/60" aria-hidden="true" />
    </div>
  );
}

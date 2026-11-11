type Props = {
  children: React.ReactNode;
  className?: string;
};

export default function SectionTitle({ children, className = "" }: Props) {
  return (
    <h2
      className={`text-3xl sm:text-5xl font-bold text-gray-100 tracking-widest wrap-break-word mb-8 sm:mb-12 timeline-view animate-range-[entry_20%_contain_30%] animate-slide-in-left ${className}`}
    >
      {children}
    </h2>
  );
}

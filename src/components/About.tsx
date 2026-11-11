import SectionTitle from "./SectionTitle";

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-16 px-4 sm:px-5 py-16 sm:py-24"
    >
      <div className="max-w-4xl mx-auto">
        <SectionTitle>About</SectionTitle>
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="w-48 h-48 sm:w-64 sm:h-64 rounded-lg overflow-hidden shrink-0">
            <img
              src="/img/assets/DanielReyes.webp"
              alt="Composer"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1">
            <p className="text-gray-300 leading-relaxed text-base sm:text-lg">
              My music combines classical and experimental techniques to enhance the narrative and atmosphere of each video game. I create original compositions tailored to the identity of your project, designed to connect emotionally with players and enrich their gaming experience.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

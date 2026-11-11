import SectionTitle from "./SectionTitle";
import { btnSecondary, chipClass } from "./ui";

const skills = ["Music composition", "Sound design", "Interactive audio", "FMOD", "Wwise"];

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-16 bg-black border-t border-white/5 px-4 sm:px-5 py-16 sm:py-24"
    >
      <div className="max-w-4xl mx-auto">
        <SectionTitle index="05">About</SectionTitle>
        <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center">
          <div className="relative shrink-0">
            <span
              aria-hidden="true"
              className="absolute -inset-2 translate-x-3 translate-y-3 rounded-xl border border-accent/40"
            />
            <div className="relative w-48 h-48 sm:w-64 sm:h-64 rounded-xl overflow-hidden ring-1 ring-white/10">
              <img
                src="/img/assets/DanielReyes.webp"
                alt="Daniel Reyes, composer and sound designer"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="flex-1">
            <p className="text-gray-300 leading-relaxed text-base sm:text-lg">
              My music combines classical and experimental techniques to enhance the narrative and atmosphere of each video game. I create original compositions tailored to the identity of your project, designed to connect emotionally with players and enrich their gaming experience.
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {skills.map((s) => (
                <li key={s} className={chipClass}>{s}</li>
              ))}
            </ul>

            <a href="#contact" className={`${btnSecondary} mt-8`}>
              Let's work together
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

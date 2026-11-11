import { type game } from "../types"
import { db } from "../data/gamesdb"
import GameCard from "./GameCard"
import SectionTitle from "./SectionTitle"

export default function Games() {
  const games: game[] = db;

  return (
    <section
      id="games"
      className="scroll-mt-16 bg-black border-t border-white/5 px-4 sm:px-5 py-16 sm:py-24"
    >
      <div className="max-w-5xl mx-auto w-full">
        <div className="timeline-view animate-fade-in animate-range-[entry_20%_contain_30%]">
          <SectionTitle index="03">Games</SectionTitle>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 w-full gap-6 sm:gap-8">
          {games.map((game) => (
            <GameCard key={game.name} game={game} />
          ))}
        </div>
      </div>
    </section>
  )
}

import { type game } from "../types"
import { db } from "../data/gamesdb"
import GameCard from "./GameCard"


export default function Games(){
  const games: game[] = db;

  
  return (
    <div 
      id="games"
      className="min-h-screen  mx-auto max-w-7xl items-center justify-center px-5 py-8 flex flex-col" > 
      <div className="max-w-5xl w-full timeline-view animate-fade-in animate-range-[entry_20%_contain_30%] py-10 ">
        <h2 className="text-5xl font-bold  text-gray-100 w-xl tracking-widest timeline-view animate-range-[entry_20%_contain_30%] animate-slide-in-left">Games</h2>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 max-w-5xl w-full gap-10 p-5">
        {games.map((game) => (
          <GameCard
            key={game.name}
            game={game}
          />
        ))}
      </div>
    </div>
  )
  }


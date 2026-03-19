import React from "react";
import Link from "next/link";
import { Gamepad2, BrainCircuit, Users, TentTree } from "lucide-react";
import Leaderboard from "../components/Leaderboard";

const GAMES = [
  {
    id: "pillow-fight",
    title: "Kotta Pora (Pillow Fight)",
    description: "Fast tapping game to knock opponent off the beam!",
    icon: <Users className="w-12 h-12 text-avurudu-red mb-4" />,
    color: "bg-red-100 border-red-300",
  },
  {
    id: "memory-match",
    title: "Memory Match",
    description: "Match Avurudu food items in this classic memory game.",
    icon: <BrainCircuit className="w-12 h-12 text-avurudu-orange mb-4" />,
    color: "bg-orange-100 border-orange-300",
  },
  {
    id: "elephant-eye",
    title: "Blindfold Elephant",
    description: "Pin the eye on the blurred elephant!",
    icon: <TentTree className="w-12 h-12 text-avurudu-brown mb-4" />,
    color: "bg-orange-50 border-orange-200",
  },
  {
    id: "quiz",
    title: "Avurudu Quiz",
    description: "Test your New Year knowledge against the clock.",
    icon: <Gamepad2 className="w-12 h-12 text-avurudu-gold mb-4" />,
    color: "bg-yellow-100 border-yellow-300",
  },
];

export default function Home() {
  return (
    <div className="w-full h-full flex flex-col gap-12 mt-8">
      <section className="text-center slide-up-anim">
        <h2 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg mb-4">
          Suba Aluth Avuruddak Wewa!
        </h2>
        <p className="text-lg text-white/90 max-w-2xl mx-auto drop-shadow-md">
          Welcome to the ultimate digital Avurudu experience! Play classic games,
          climb the leaderboard, and celebrate the new year with friends.
        </p>
      </section>

      {/* Game Cards Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        {GAMES.map((game) => (
          <Link
            key={game.id}
            href={`/games/${game.id}`}
            className={`flex flex-col items-center text-center p-6 rounded-2xl border-2 shadow-xl hover:scale-105 transition-transform duration-300 cursor-pointer ${game.color}`}
          >
            {game.icon}
            <h3 className="text-xl font-bold text-gray-800 mb-2">{game.title}</h3>
            <p className="text-sm text-gray-600">{game.description}</p>
          </Link>
        ))}
      </section>

      {/* Global Leaderboard Section */}
      <section id="leaderboard" className="w-full max-w-4xl mx-auto bg-white/95 rounded-3xl shadow-2xl overflow-hidden mt-8 p-6 md:p-8">
        <div className="flex items-center gap-4 mb-6">
          <span className="text-3xl">🏆</span>
          <h2 className="text-3xl font-bold text-gray-800">Global Leaderboard</h2>
        </div>
        <Leaderboard />
      </section>
    </div>
  );
}

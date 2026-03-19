"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const FOODS = ["🥥", "🥞", "🥣", "🥨", "🍪", "🍯", "🥥", "🥞", "🥣", "🥨", "🍪", "🍯"];

export default function MemoryMatchPage() {
  const [cards, setCards] = useState<string[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    // Shuffle cards
    setCards([...FOODS].sort(() => Math.random() - 0.5));
  }, []);

  const handleCardClick = (index: number) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(index)) return;
    
    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [first, second] = newFlipped;
      if (cards[first] === cards[second]) {
        setMatched([...matched, first, second]);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 1000);
      }
    }
  };

  return (
    <div className="w-full flex flex-col items-center mt-8">
      <h1 className="text-4xl font-black text-avurudu-orange drop-shadow-lg mb-4 text-center">
        Memory Match
      </h1>
      <p className="text-white mb-6">Moves: {moves} | Matched: {matched.length / 2} / 6</p>
      
      <div className="grid grid-cols-4 gap-4 w-full max-w-lg">
        {cards.map((card, idx) => {
          const isFlipped = flipped.includes(idx) || matched.includes(idx);
          return (
            <motion.div
              key={idx}
              className={`h-24 md:h-32 flex items-center justify-center text-4xl rounded-2xl cursor-pointer shadow-lg ${isFlipped ? 'bg-white' : 'bg-avurudu-red border-4 border-avurudu-gold'}`}
              onClick={() => handleCardClick(idx)}
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {isFlipped ? <div className="rotate-180">{card}</div> : "❓"}
            </motion.div>
          );
        })}
      </div>
      
      {matched.length === 12 && (
        <div className="mt-8 text-2xl font-bold text-avurudu-gold animate-bounce">
          You Won in {moves} moves!
        </div>
      )}
    </div>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { supabase } from "../../lib/supabase";
import { InterstitialAdTrigger, RewardAdButton } from "../monetag/AdPlaceholders";

export default function PillowFight() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(10);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [playerName, setPlayerName] = useState("");
  const [submittingScore, setSubmittingScore] = useState(false);
  const [showAd, setShowAd] = useState(false);

  // Timer logic
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isPlaying) {
      endGame();
    }
    return () => clearInterval(timer);
  }, [isPlaying, timeLeft]);

  const startGame = () => {
    if (!playerName.trim()) {
      alert("Please enter a username to start!");
      return;
    }
    setScore(0);
    setTimeLeft(10);
    setIsPlaying(true);
    setGameOver(false);
    setShowAd(false);
  };

  const endGame = async () => {
    setIsPlaying(false);
    setGameOver(true);
    setShowAd(true); // Trigger interstitial Ad
    
    // Submit score to Supabase
    setSubmittingScore(true);
    await supabase.from("global_leaderboard").insert({
      game_name: "Pillow Fight",
      player_name: playerName,
      score: score,
    });
    setSubmittingScore(false);
  };

  const handleTap = () => {
    if (isPlaying) {
      setScore((prev) => prev + 1);
    }
  };

  return (
    <div className="w-full flex flex-col items-center">
      <InterstitialAdTrigger show={showAd} />
      
      {!isPlaying && !gameOver && (
        <div className="flex flex-col items-center w-full max-w-sm">
          <input
            type="text"
            placeholder="Enter your Username"
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border-2 border-avurudu-gold focus:outline-none focus:ring-4 focus:ring-yellow-500/50 mb-4 text-center font-bold text-gray-800"
          />
          <button
            onClick={startGame}
            className="w-full py-4 bg-avurudu-red hover:bg-red-700 text-white font-black text-2xl rounded-xl shadow-lg transition-transform hover:scale-105"
          >
            START GAME
          </button>
        </div>
      )}

      {(isPlaying || gameOver) && (
        <div className="w-full flex flex-col items-center select-none" onPointerDown={handleTap}>
          <div className="flex justify-between w-full mb-4 px-4 text-2xl font-black text-white">
            <span>Score: <span className="text-avurudu-gold">{score}</span></span>
            <span>Time: <span className={timeLeft <= 3 ? "text-red-500" : "text-white"}>{timeLeft}s</span></span>
          </div>

          {/* Progress Bar (Power Meter) */}
          <div className="w-full h-8 bg-gray-800 rounded-full overflow-hidden mb-12 shadow-inner border border-white/20">
            <motion.div
              className={`h-full ${score > 50 ? 'bg-green-500' : 'bg-avurudu-gold'}`}
              initial={{ width: 0 }}
              animate={{ width: `${Math.min((score / 100) * 100, 100)}%` }}
              transition={{ ease: "easeOut", duration: 0.1 }}
            />
          </div>

          {/* Characters on Beam */}
          <div className="relative w-full h-48 md:h-64 flex justify-center items-end border-b-8 border-[#5D4037] pb-2">
            {/* Player Character */}
            <motion.div
              className="absolute left-1/4 w-24 h-32 bg-avurudu-orange rounded-t-full flex items-center justify-center text-4xl shadow-[0_0_15px_rgba(0,0,0,0.5)] z-10"
              animate={isPlaying ? { 
                rotate: [0, -15, 10, -5, 0],
                x: [0, 5, -2, 0]
              } : {}}
              transition={{ repeat: Infinity, duration: 0.3 }}
            >
              🧑
              {/* Pillow */}
              <motion.div 
                className="absolute -right-12 top-10 w-16 h-8 bg-white rounded-full shadow-md border-2 border-gray-200"
                animate={isPlaying ? {
                  scale: [1, 1.2, 1],
                  x: [0, 30, -10, 0],
                  rotate: [0, 45, -20, 0]
                } : {}}
                transition={{ repeat: Infinity, duration: 0.2 }}
              />
            </motion.div>

            {/* AI Opponent */}
            <motion.div
              className="absolute right-1/4 w-24 h-32 bg-gray-400 rounded-t-full flex items-center justify-center text-4xl shadow-[0_0_15px_rgba(0,0,0,0.5)]"
              animate={
                gameOver && score > 50 ? { 
                  y: [0, 200], 
                  rotate: 180, 
                  opacity: 0 
                } : isPlaying ? {
                  rotate: [0, 10, -5, 5, 0]
                } : {}
              }
              transition={{ duration: gameOver ? 1 : 0.4, repeat: isPlaying ? Infinity : 0 }}
            >
              🤖
            </motion.div>
          </div>

          {isPlaying ? (
            <div className="mt-12 text-center text-white/50 text-sm animate-pulse">
              [TAP ANYWHERE CONTINUOUSLY]
            </div>
          ) : (
            <div className="mt-12 flex flex-col items-center">
              <h2 className="text-3xl font-black text-white mb-2">Game Over!</h2>
              {submittingScore ? (
                <p className="text-avurudu-gold">Saving score to leaderboard...</p>
              ) : (
                <div className="flex flex-col gap-4 w-full">
                  <button
                    onClick={startGame}
                    className="px-8 py-4 bg-avurudu-red hover:bg-red-700 text-white font-bold rounded-xl shadow-lg transition"
                  >
                    PLAY AGAIN
                  </button>
                  <RewardAdButton onReward={() => setTimeLeft(5)} /> {/* 5s extra life */}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

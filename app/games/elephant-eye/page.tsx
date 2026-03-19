"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function ElephantEyePage() {
  const [blurred, setBlurred] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setBlurred(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!blurred || clicked) return;
    
    // Calculate distance from center (assuming eye is at center for simple demo)
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const distance = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));
    const accuracy = Math.max(0, 100 - (distance / 2));
    
    setScore(Math.round(accuracy));
    setClicked(true);
    setBlurred(false); // Reveal actual image
  };

  return (
    <div className="w-full flex flex-col items-center mt-8 text-center text-white">
      <h1 className="text-4xl font-black text-avurudu-brown drop-shadow-lg mb-2">Blindfold Elephant</h1>
      <p className="mb-8 text-white/80">Memorize the eye position! Image blurs in 5 seconds. Tap where the eye is.</p>
      
      <div 
        className="relative w-[300px] h-[300px] bg-white rounded-3xl shadow-2xl cursor-crosshair overflow-hidden border-8 border-white/20"
        onClick={handleClick}
      >
        <motion.div 
          className="absolute inset-0 flex items-center justify-center text-9xl bg-gray-200"
          animate={{ filter: blurred ? 'blur(20px)' : 'blur(0px)' }}
          transition={{ duration: 1 }}
        >
          🐘
        </motion.div>
        
        {clicked && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm flex-col">
            <div className="text-4xl font-bold text-avurudu-gold mb-2">Score: {score}/100</div>
            <button onClick={() => window.location.reload()} className="px-6 py-2 bg-white text-gray-900 rounded-full font-bold">Play Again</button>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import { supabase } from "../../../lib/supabase";

export default function QuizPage() {
  const [timeLeft, setTimeLeft] = useState(15);
  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  
  // Dummy questions since we don't have real DB seed data
  const questions = [
    { q: "What is the traditional sweet made of rice flour and treacle?", options: ["Kevum", "Kokis", "Aluwa", "Aasmi"], a: "Kevum" },
    { q: "Which bird's call marks the New Year?", options: ["Peacock", "Koha", "Parrot", "Crow"], a: "Koha" }
  ];

  useEffect(() => {
    if (timeLeft > 0 && currentQuestion < questions.length) {
      const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0) {
      setCurrentQuestion(prev => prev + 1);
      setTimeLeft(15);
    }
  }, [timeLeft, currentQuestion]);

  const handleAnswer = (selected: string) => {
    if (selected === questions[currentQuestion].a) {
      setScore(s => s + 10);
    }
    setCurrentQuestion(prev => prev + 1);
    setTimeLeft(15);
  };

  if (currentQuestion >= questions.length) {
    return (
      <div className="mt-12 text-center text-white">
        <h2 className="text-4xl font-bold mb-4">Quiz Completed!</h2>
        <p className="text-2xl">Final Score: {score}</p>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col items-center mt-8">
      <h1 className="text-4xl font-black text-avurudu-gold drop-shadow-lg mb-4 text-center">Avurudu Quiz</h1>
      
      <div className="w-full max-w-xl bg-white p-8 rounded-3xl shadow-2xl">
        <div className="flex justify-between items-center mb-6 border-b pb-4">
          <span className="text-gray-500 font-bold">Question {currentQuestion + 1} of {questions.length}</span>
          <span className="text-red-500 font-black text-xl">{timeLeft}s</span>
        </div>
        
        <h2 className="text-2xl font-bold text-gray-800 mb-6">{questions[currentQuestion].q}</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {questions[currentQuestion].options.map(opt => (
            <button
              key={opt}
              onClick={() => handleAnswer(opt)}
              className="p-4 rounded-xl border-2 border-avurudu-gold hover:bg-yellow-50 font-bold text-gray-700 transition"
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

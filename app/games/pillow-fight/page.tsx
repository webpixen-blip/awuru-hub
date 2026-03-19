import React from "react";
import PillowFight from "../../components/games/PillowFight";

export default function PillowFightPage() {
  return (
    <div className="w-full flex flex-col items-center">
      <h1 className="text-4xl font-black text-avurudu-gold drop-shadow-lg mb-2 text-center mt-4">
        Kotta Pora (Pillow Fight)
      </h1>
      <p className="text-white/80 mb-8 text-center max-w-lg">
        Tap as fast as you can to overpower your opponent and knock them off the beam! You have 10 seconds.
      </p>
      
      <div className="w-full max-w-3xl bg-white/10 p-4 md:p-8 rounded-3xl backdrop-blur-sm shadow-2xl border border-white/20">
        <PillowFight />
      </div>
    </div>
  );
}

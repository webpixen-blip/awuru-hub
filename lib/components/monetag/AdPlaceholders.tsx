"use client";

import React, { useEffect } from "react";

// In a real scenario, this relies on Monetag scripts loaded in layout.tsx
// Here we are providing wrappers to trigger them when games mount or end.

export function RewardAdButton({ onReward }: { onReward: () => void }) {
  const handleShowRewardAd = () => {
    // Simulated Ad Flow
    alert("[Simulated Monetag Reward Ad] Showing 15s video ad...");
    setTimeout(() => {
      alert("Reward granted! You have an extra life.");
      onReward();
    }, 2000);
  };

  return (
    <button
      onClick={handleShowRewardAd}
      className="mt-4 px-6 py-3 bg-avurudu-gold hover:bg-yellow-500 text-gray-900 font-bold rounded-full shadow-lg transition-transform hover:scale-105 flex items-center gap-2"
    >
      📺 Watch Ad for Retry
    </button>
  );
}

export function InterstitialAdTrigger({ show }: { show: boolean }) {
  useEffect(() => {
    if (show) {
      console.log("Triggering Monetag Interstitial Ad...");
      // Implementation depends on specific Zone ID integration from Monetag
    }
  }, [show]);

  return null;
}

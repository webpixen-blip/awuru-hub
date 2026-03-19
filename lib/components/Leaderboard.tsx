"use client";

import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

type ScoreEntry = {
  id: number;
  game_name: string;
  player_name: string;
  score: number;
  created_at: string;
};

export default function Leaderboard() {
  const [scores, setScores] = useState<ScoreEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchScores();

    // Subscribe to realtime changes in global_leaderboard
    const channel = supabase
      .channel("schema-db-changes")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "global_leaderboard",
        },
        (payload) => {
          console.log("New score inserted:", payload);
          setScores((prev) => {
            const newScores = [...prev, payload.new as ScoreEntry];
            return newScores.sort((a, b) => b.score - a.score).slice(0, 10);
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchScores = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("global_leaderboard")
      .select("*")
      .order("score", { ascending: false })
      .limit(10);

    if (error) {
      console.error("Error fetching scores:", error);
    } else if (data) {
      setScores(data);
    }
    setLoading(false);
  };

  if (loading) {
    return <div className="animate-pulse flex space-x-4 p-4"><div className="flex-1 space-y-4 py-1"><div className="h-4 bg-gray-200 rounded w-3/4"></div><div className="space-y-2"><div className="h-4 bg-gray-200 rounded"></div><div className="h-4 bg-gray-200 rounded w-5/6"></div></div></div></div>;
  }

  return (
    <div className="overflow-x-auto w-full">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-avurudu-gold/20 text-gray-700">
            <th className="p-4 font-semibold border-b border-gray-200">Rank</th>
            <th className="p-4 font-semibold border-b border-gray-200">Player</th>
            <th className="p-4 font-semibold border-b border-gray-200">Game</th>
            <th className="p-4 font-semibold border-b border-gray-200 text-right">Score</th>
          </tr>
        </thead>
        <tbody>
          {scores.length === 0 ? (
            <tr>
              <td colSpan={4} className="p-8 text-center text-gray-500">
                No scores yet. Be the first to play!
              </td>
            </tr>
          ) : (
            scores.map((score, index) => (
              <tr
                key={score.id}
                className="hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0"
              >
                <td className="p-4 font-bold text-gray-500">#{index + 1}</td>
                <td className="p-4 font-medium text-gray-900 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-avurudu-orange to-avurudu-red text-white flex items-center justify-center font-bold text-xs">
                    {score.player_name.charAt(0).toUpperCase()}
                  </div>
                  {score.player_name}
                </td>
                <td className="p-4 text-gray-600">
                  <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-semibold">
                     {score.game_name}
                  </span>
                </td>
                <td className="p-4 text-right font-bold text-avurudu-red">
                  {score.score.toLocaleString()}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

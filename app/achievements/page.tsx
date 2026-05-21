"use client";

import { motion } from "framer-motion";
import { Medal, Star, Shield, Zap, Lock, Unlock } from "lucide-react";
import { HoloCard } from "@/components/shared/HoloCard";
import { useStore } from "@/store/useStore";

const ALL_ACHIEVEMENTS = [
  { id: "first-login", title: "New Explorer", description: "Log into the Brain Games Arena.", icon: Star, color: "text-yellow-400" },
  { id: "memory-master", title: "Memory Master", description: "Complete a Memory Match game.", icon: Shield, color: "text-secondary" },
  { id: "math-whiz", title: "Math Whiz", description: "Score 10/10 in a Math quiz.", icon: Zap, color: "text-accent" },
  { id: "streak-3", title: "Consistency", description: "Maintain a 3-day streak.", icon: Medal, color: "text-orange-400" },
];

export default function AchievementsPage() {
  const { achievements } = useStore();

  return (
    <main className="flex-1 p-6 flex flex-col items-center">
      <div className="max-w-4xl w-full">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <Medal className="w-16 h-16 text-primary mx-auto mb-4" />
          <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            Achievement Room
          </h1>
          <p className="text-muted-foreground mt-2">Unlock badges by completing epic challenges!</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ALL_ACHIEVEMENTS.map((ach, idx) => {
            const isUnlocked = achievements.includes(ach.id) || ach.id === "first-login"; // first-login always unlocked for demo
            const Icon = ach.icon;

            return (
              <motion.div key={ach.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: idx * 0.1 }}>
                <HoloCard className={`flex items-center p-6 ${!isUnlocked && 'opacity-60 grayscale'}`} glowColor={isUnlocked ? "rgba(240,46,170,0.3)" : "rgba(255,255,255,0.05)"}>
                  <div className={`p-4 rounded-full mr-6 ${isUnlocked ? 'bg-white/10' : 'bg-black/40'}`}>
                    {isUnlocked ? <Icon className={`w-8 h-8 ${ach.color}`} /> : <Lock className="w-8 h-8 text-muted-foreground" />}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold flex items-center justify-between">
                      {ach.title}
                      {isUnlocked && <Unlock className="w-4 h-4 text-secondary ml-2" />}
                    </h3>
                    <p className="text-muted-foreground">{ach.description}</p>
                  </div>
                </HoloCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </main>
  );
}

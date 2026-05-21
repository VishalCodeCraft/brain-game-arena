"use client";

import { motion } from "framer-motion";
import { Trophy, Medal, Star } from "lucide-react";
import { HoloCard } from "@/components/shared/HoloCard";
import { useStore } from "@/store/useStore";

const MOCK_LEADERBOARD = [
  { name: "Alex SpaceWalker", xp: 15400, grade: 5 },
  { name: "Mia Neutron", xp: 14200, grade: 5 },
  { name: "Leo Galactic", xp: 12800, grade: 5 },
  { name: "Sam Cosmos", xp: 11500, grade: 5 },
  { name: "Zoe Stardust", xp: 10900, grade: 5 },
];

export default function LeaderboardPage() {
  const { xp, grade } = useStore();

  return (
    <main className="flex-1 p-6 pb-16 flex flex-col items-center relative">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-[100px] -z-10" />
      
      <div className="max-w-4xl w-full">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <Trophy className="w-16 h-16 text-yellow-400 mx-auto mb-4 drop-shadow-[0_0_15px_rgba(250,204,21,0.6)]" />
          <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-yellow-200">
            Galactic Leaderboard
          </h1>
          <p className="text-muted-foreground mt-2">Top explorers in Grade {grade || 5}</p>
        </motion.div>

        <div className="space-y-4">
          {MOCK_LEADERBOARD.map((user, idx) => (
            <motion.div
              key={user.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <HoloCard className="flex items-center justify-between p-4 px-8" glowColor="rgba(250,204,21,0.2)">
                <div className="flex items-center gap-6">
                  <div className="text-2xl font-black text-white/50 w-8">
                    #{idx + 1}
                  </div>
                  {idx === 0 && <Medal className="w-8 h-8 text-yellow-400" />}
                  {idx === 1 && <Medal className="w-8 h-8 text-gray-300" />}
                  {idx === 2 && <Medal className="w-8 h-8 text-amber-600" />}
                  {idx > 2 && <div className="w-8 h-8" />}
                  
                  <div className="text-xl font-bold">{user.name}</div>
                </div>
                
                <div className="flex items-center text-secondary font-bold text-lg">
                  <Star className="w-5 h-5 mr-2" />
                  {user.xp.toLocaleString()} XP
                </div>
              </HoloCard>
            </motion.div>
          ))}
          
          {/* Current User */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
             <div className="text-center text-sm text-muted-foreground my-4">...</div>
             <HoloCard className="flex items-center justify-between p-4 px-8 border-primary/50" glowColor="rgba(101,37,224,0.4)">
                <div className="flex items-center gap-6">
                  <div className="text-2xl font-black text-white/50 w-8">
                    #42
                  </div>
                  <div className="w-8 h-8" />
                  <div className="text-xl font-bold text-primary">You (Explorer)</div>
                </div>
                <div className="flex items-center text-secondary font-bold text-lg">
                  <Star className="w-5 h-5 mr-2" />
                  {xp.toLocaleString()} XP
                </div>
             </HoloCard>
          </motion.div>
        </div>
      </div>
    </main>
  );
}

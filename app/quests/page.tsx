"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Rocket, Brain, Calendar, ArrowRight } from "lucide-react";
import { HoloCard } from "@/components/shared/HoloCard";
import { useStore } from "@/store/useStore";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useRouter } from "next/navigation";
import confetti from "canvas-confetti";
import { useState } from "react";

const MOCK_QUESTS = [
  { id: 1, title: "Math Master", description: "Complete 1 Math Quiz", xp: 200, progress: 0, total: 1, icon: Brain },
  { id: 2, title: "Memory Champ", description: "Win a Memory Match Game", xp: 150, progress: 1, total: 1, icon: Rocket, completed: true },
  { id: 3, title: "Consistent Explorer", description: "Play 3 different games", xp: 300, progress: 1, total: 3, icon: Calendar },
];

export default function QuestsPage() {
  const router = useRouter();
  const { addXP, addCoins } = useStore();
  const [quests, setQuests] = useState(MOCK_QUESTS);

  const claimReward = (id: number, xp: number) => {
    setQuests(quests.map(q => q.id === id ? { ...q, claimed: true } : q));
    addXP(xp);
    addCoins(xp / 2);
    confetti({ particleCount: 100, spread: 60, origin: { y: 0.6 } });
  };

  return (
    <main className="flex-1 p-6 flex flex-col items-center pb-16">
      <div className="max-w-4xl w-full">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <Calendar className="w-16 h-16 text-primary mx-auto mb-4" />
          <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            Daily Quests
          </h1>
          <p className="text-muted-foreground mt-2">Complete these daily challenges to earn massive XP!</p>
        </motion.div>

        <div className="space-y-4">
          {quests.map((quest, idx) => {
            const Icon = quest.icon;
            const isDone = quest.progress >= quest.total;
            // @ts-ignore
            const isClaimed = quest.claimed;

            return (
              <motion.div key={quest.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.1 }}>
                <HoloCard className="flex flex-col md:flex-row md:items-center justify-between p-6" glowColor={isDone ? "rgba(11,216,214,0.3)" : "rgba(101,37,224,0.2)"}>
                  <div className="flex items-center gap-6 mb-4 md:mb-0">
                    <div className={`p-4 rounded-full ${isDone ? 'bg-secondary/20 text-secondary' : 'bg-primary/20 text-primary'}`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{quest.title}</h3>
                      <p className="text-muted-foreground">{quest.description}</p>
                      <div className="text-sm font-bold text-accent mt-1">Reward: {quest.xp} XP</div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end min-w-[200px]">
                    <div className="flex justify-between w-full mb-2 text-sm font-bold">
                      <span>Progress</span>
                      <span>{quest.progress} / {quest.total}</span>
                    </div>
                    <Progress value={(quest.progress / quest.total) * 100} className="h-2 w-full bg-white/10 mb-4" />
                    
                    {isDone ? (
                      isClaimed ? (
                        <Button disabled variant="outline" className="w-full border-secondary text-secondary">
                          <CheckCircle2 className="w-4 h-4 mr-2" /> Claimed
                        </Button>
                      ) : (
                        <Button className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground" onClick={() => claimReward(quest.id, quest.xp)}>
                          Claim Reward
                        </Button>
                      )
                    ) : (
                      <Button variant="secondary" className="w-full" onClick={() => router.push('/arena')}>
                        Play Now <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    )}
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

"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useStore } from "@/store/useStore";
import { HoloCard } from "@/components/shared/HoloCard";
import { Rocket, Brain, Calculator, Puzzle, Play } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

const icons: Record<string, any> = {
  brain: Brain,
  calculator: Calculator,
  puzzle: Puzzle,
};

export default function ArenaPage() {
  const [games, setGames] = useState<any[]>([]);
  const { grade } = useStore();
  const router = useRouter();

  useEffect(() => {
    if (grade) {
      fetch(`/data/games-g${grade}.json`)
        .then(res => res.json())
        .then(data => setGames(data))
        .catch(console.error);
    }
  }, [grade]);

  useEffect(() => {
    if (grade === null) {
      router.push("/grade-selection");
    }
  }, [grade, router]);

  if (grade === null) return null;

  return (
    <main className="flex-1 relative p-6 pb-16 sm:pb-0">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[150px] -z-10 animate-pulse" />
      
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="mb-12 text-center">
          <Rocket className="w-16 h-16 text-accent mx-auto mb-4 drop-shadow-[0_0_15px_rgba(240,46,170,0.8)]" />
          <h1 className="text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent">
            Brain Games Arena
          </h1>
          <p className="text-muted-foreground text-xl">
            Train your brain with epic challenges and earn XP!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {games.map((game, i) => {
            const Icon = icons[game.icon] || Rocket;
            return (
              <HoloCard key={game.id} delay={i * 0.15} className="flex flex-col h-full group hover:border-primary/50 transition-colors">
                <div className={`p-4 rounded-xl bg-gradient-to-br ${game.color} inline-block self-start mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold mb-2">{game.title}</h2>
                <div className="text-sm text-secondary font-semibold mb-4">Earn {game.xpReward} XP</div>
                <p className="text-muted-foreground flex-1 mb-6">
                  {game.description}
                </p>
                <Button 
                  className="w-full bg-primary hover:bg-primary/90 text-white shadow-[0_0_15px_rgba(101,37,224,0.4)]"
                  onClick={() => router.push(`/games/${game.id}`)}
                >
                  <Play className="w-4 h-4 mr-2" /> Play Now
                </Button>
              </HoloCard>
            );
          })}
        </div>
      </div>
    </main>
  );
}

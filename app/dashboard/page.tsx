"use client";

import { useStore } from "@/store/useStore";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Brain, Sparkles, Trophy, Rocket } from "lucide-react";
import { HoloCard } from "@/components/shared/HoloCard";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export default function Dashboard() {
  const { grade, xp, coins, level, streak, achievements } = useStore();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (grade === null) {
      router.push("/grade-selection");
    }
  }, [grade, router]);

  if (!mounted || grade === null) return null;

  const xpForNextLevel = level * 1000;
  const progressPercent = (xp / xpForNextLevel) * 100;

  return (
    <main className="min-h-screen relative p-4 sm:p-6 pb-16 sm:pb-0 overflow-x-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-primary/10 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 left-0 w-72 sm:w-96 h-72 sm:h-96 bg-secondary/10 rounded-full blur-[100px] -z-10" />

      <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8">

        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:justify-between sm:items-end border-b border-white/10 pb-4 sm:pb-6 gap-3">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-2xl sm:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
              Welcome Back, Explorer!
            </h1>
            <div className="flex items-center gap-3 mt-2 flex-wrap">
              <p className="text-muted-foreground text-sm sm:text-base">Level {level} •</p>
              <select
                value={grade}
                onChange={(e) => useStore.getState().setGrade(Number(e.target.value))}
                className="bg-white/10 border border-white/20 text-white text-sm rounded-lg focus:ring-primary focus:border-primary block p-1.5 backdrop-blur-md"
              >
                {[1,2,3,4,5,6,7,8].map(g => (
                  <option key={g} value={g} className="bg-black text-white">Grade {g}</option>
                ))}
              </select>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex gap-4 sm:gap-6 text-base sm:text-xl font-bold">
            <div className="flex items-center text-yellow-400">
              <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 mr-1.5 sm:mr-2" />
              {coins} Coins
            </div>
            <div className="flex items-center text-orange-400">
              <Trophy className="w-5 h-5 sm:w-6 sm:h-6 mr-1.5 sm:mr-2" />
              {streak}d Streak!
            </div>
          </motion.div>
        </header>

        {/* Top Level Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          <HoloCard className="md:col-span-2" delay={0.1}>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg sm:text-2xl font-bold flex items-center">
                <Rocket className="mr-2 sm:mr-3 text-secondary w-5 h-5 sm:w-6 sm:h-6" /> XP Progress
              </h2>
              <span className="text-muted-foreground text-sm">{xp} / {xpForNextLevel} XP</span>
            </div>
            <Progress value={progressPercent} className="h-3 sm:h-4 bg-white/5" />
          </HoloCard>

          <HoloCard delay={0.2} glowColor="rgba(240,46,170,0.3)">
            <div className="flex flex-col items-center justify-center h-full text-center py-2">
              <Brain className="w-10 h-10 sm:w-12 sm:h-12 text-primary mb-3 sm:mb-4" />
              <h3 className="text-lg sm:text-xl font-bold">AI Tutor Tip</h3>
              <p className="text-xs sm:text-sm text-muted-foreground mt-2">
                &quot;You&apos;re doing great! Try a memory game today to boost your recall.&quot;
              </p>
            </div>
          </HoloCard>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          <Button
            className="h-24 sm:h-32 text-base sm:text-xl rounded-2xl bg-gradient-to-br from-chart-1 to-chart-2 hover:opacity-90 shadow-lg touch-manipulation"
            onClick={() => router.push("/subjects")}
          >
            Subjects
          </Button>
          <Button
            className="h-24 sm:h-32 text-base sm:text-xl rounded-2xl bg-gradient-to-br from-primary to-accent hover:opacity-90 shadow-lg touch-manipulation"
            onClick={() => router.push("/arena")}
          >
            Brain Arena
          </Button>
          <Button
            className="h-24 sm:h-32 text-base sm:text-xl rounded-2xl bg-gradient-to-br from-chart-4 to-chart-5 hover:opacity-90 shadow-lg touch-manipulation"
            variant="secondary"
            onClick={() => router.push("/quests")}
          >
            Daily Quests
          </Button>
          <Button
            className="h-24 sm:h-32 text-base sm:text-xl rounded-2xl bg-gradient-to-br from-chart-3 to-primary hover:opacity-90 shadow-lg border-0 touch-manipulation"
            variant="outline"
            onClick={() => router.push("/achievements")}
          >
            Badges ({achievements.length})
          </Button>
        </div>

      </div>
    </main>
  );
}

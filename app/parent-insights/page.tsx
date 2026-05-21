"use client";

import { motion } from "framer-motion";
import { LineChart, Lock, CheckCircle2, AlertCircle, Clock, Star } from "lucide-react";
import { HoloCard } from "@/components/shared/HoloCard";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useStore } from "@/store/useStore";
import { Progress } from "@/components/ui/progress";

export default function ParentInsightsPage() {
  const router = useRouter();
  const { xp, grade, level, streak } = useStore();

  return (
    <main className="flex-1 p-6 flex flex-col items-center pb-16 relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[150px] -z-10" />
      
      <div className="max-w-5xl w-full">
        <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-6">
          <div className="flex items-center">
            <LineChart className="w-10 h-10 text-secondary mr-4" />
            <h1 className="text-3xl font-bold">Parent Insights Dashboard</h1>
          </div>
          <Button variant="outline" onClick={() => router.push('/settings')}>
            <Lock className="w-4 h-4 mr-2" /> Secure Area
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <HoloCard>
            <div className="text-muted-foreground mb-2 flex items-center"><Clock className="w-4 h-4 mr-2"/> Time Spent</div>
            <div className="text-3xl font-bold text-primary">2h 45m</div>
            <div className="text-sm text-green-400 mt-2">+15% from last week</div>
          </HoloCard>
          <HoloCard>
             <div className="text-muted-foreground mb-2 flex items-center"><Star className="w-4 h-4 mr-2"/> Total XP Earned</div>
             <div className="text-3xl font-bold text-accent">{xp.toLocaleString()} XP</div>
             <div className="text-sm text-muted-foreground mt-2">Level {level}</div>
          </HoloCard>
          <HoloCard>
             <div className="text-muted-foreground mb-2 flex items-center"><CheckCircle2 className="w-4 h-4 mr-2"/> Current Streak</div>
             <div className="text-3xl font-bold text-yellow-400">{streak} Days</div>
             <div className="text-sm text-muted-foreground mt-2">Awesome consistency!</div>
          </HoloCard>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <HoloCard glowColor="rgba(101,37,224,0.2)">
            <h2 className="text-2xl font-bold mb-6">Subject Mastery (Grade {grade})</h2>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-medium text-lg">Mathematics</span>
                  <span className="text-secondary font-bold">85%</span>
                </div>
                <Progress value={85} className="h-3 bg-white/10" />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-medium text-lg">Science</span>
                  <span className="text-secondary font-bold">92%</span>
                </div>
                <Progress value={92} className="h-3 bg-white/10" />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-medium text-lg">Logical Reasoning</span>
                  <span className="text-secondary font-bold">68%</span>
                </div>
                <Progress value={68} className="h-3 bg-white/10" />
              </div>
            </div>
          </HoloCard>

          <div className="space-y-6">
             <HoloCard className="border-l-4 border-l-green-400">
               <div className="flex">
                  <CheckCircle2 className="w-8 h-8 text-green-400 mr-4 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-bold">Strong Area: Science</h3>
                    <p className="text-muted-foreground">Your child is excelling in Science! They correctly answered 18 out of the last 20 questions.</p>
                  </div>
               </div>
             </HoloCard>

             <HoloCard className="border-l-4 border-l-yellow-400">
               <div className="flex">
                  <AlertCircle className="w-8 h-8 text-yellow-400 mr-4 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-bold">Needs Practice: Logical Reasoning</h3>
                    <p className="text-muted-foreground">Pattern recognition is currently a challenge. We recommend the "Pattern Recognition" game in the Arena.</p>
                  </div>
               </div>
             </HoloCard>
          </div>
        </div>

      </div>
    </main>
  );
}

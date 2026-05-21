"use client";

import { motion } from "framer-motion";
import { Brain, Rocket, Sparkles, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useStore } from "@/store/useStore";
import { HoloCard } from "@/components/shared/HoloCard";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

export default function Home() {
  const router = useRouter();
  const { grade } = useStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center p-4">
      {/* Dynamic Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-primary/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-secondary/20 rounded-full blur-[120px] animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center text-center space-y-12">
        
        {/* Floating AI Mascot / Logo */}
        <motion.div
          animate={{ y: [-10, 10, -10], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="relative"
        >
          <div className="absolute inset-0 bg-primary blur-3xl opacity-30 rounded-full" />
          <Brain className="w-24 h-24 text-primary relative z-10 drop-shadow-[0_0_15px_rgba(101,37,224,0.8)]" />
        </motion.div>

        {/* Hero Text */}
        <div className="space-y-6 max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent"
          >
            Welcome to the Future of Learning
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-muted-foreground"
          >
            Sharpen your mind with AI-powered brain games and epic challenges.
          </motion.p>
        </div>

        {/* Action Buttons */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-6 w-full justify-center max-w-md"
        >
          <Button 
            size="lg"
            className="group w-full text-lg h-16 rounded-2xl bg-primary hover:bg-primary/90 shadow-[0_0_20px_rgba(101,37,224,0.4)] transition-all"
            onClick={() => router.push(grade ? "/dashboard" : "/grade-selection")}
          >
            <Rocket className="mr-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            {grade ? "Resume Journey" : "Start Adventure"}
            <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-12">
          <HoloCard delay={0.6} glowColor="rgba(11,216,214,0.3)">
            <Sparkles className="w-8 h-8 text-secondary mb-4" />
            <h3 className="text-xl font-bold mb-2">Smart Challenges</h3>
            <p className="text-muted-foreground">Puzzles that adapt to your skill level.</p>
          </HoloCard>
          <HoloCard delay={0.7} glowColor="rgba(101,37,224,0.3)">
            <Brain className="w-8 h-8 text-primary mb-4" />
            <h3 className="text-xl font-bold mb-2">Brain Growth</h3>
            <p className="text-muted-foreground">Improve memory and logical thinking.</p>
          </HoloCard>
          <HoloCard delay={0.8} glowColor="rgba(240,46,170,0.3)">
            <Rocket className="w-8 h-8 text-accent mb-4" />
            <h3 className="text-xl font-bold mb-2">Epic Rewards</h3>
            <p className="text-muted-foreground">Earn XP, unlock badges, and level up!</p>
          </HoloCard>
        </div>

      </div>
    </main>
  );
}

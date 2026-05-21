"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useStore } from "@/store/useStore";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import confetti from "canvas-confetti";
import { ArrowLeft, Timer, Heart, Zap } from "lucide-react";
import { HoloCard } from "@/components/shared/HoloCard";

export default function MathSpeedGame() {
  const router = useRouter();
  const { grade, addXP, addCoins } = useStore();
  
  const [equation, setEquation] = useState({ q: "2 + 2", a: 4 });
  const [answer, setAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isGameOver, setIsGameOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const generateEquation = () => {
    const maxNum = (grade || 1) * 10;
    const isAddition = Math.random() > 0.5;
    const a = Math.floor(Math.random() * maxNum) + 1;
    const b = Math.floor(Math.random() * maxNum) + 1;
    
    if (isAddition) {
      setEquation({ q: `${a} + ${b}`, a: a + b });
    } else {
      const max = Math.max(a, b);
      const min = Math.min(a, b);
      setEquation({ q: `${max} - ${min}`, a: max - min });
    }
  };

  useEffect(() => {
    generateEquation();
    if (inputRef.current) inputRef.current.focus();
  }, []);

  useEffect(() => {
    if (timeLeft <= 0 || lives <= 0) {
      setIsGameOver(true);
      return;
    }
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, lives]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isGameOver) return;

    if (parseInt(answer) === equation.a) {
      setScore(s => s + 10);
      generateEquation();
      setAnswer("");
      // Add a little time back for correct answers
      setTimeLeft(t => Math.min(60, t + 2));
    } else {
      setLives(l => l - 1);
      setAnswer("");
    }
  };

  const handleGameOver = () => {
    const xpEarned = score * 2;
    addXP(xpEarned);
    addCoins(score);
    if (score > 50) {
      confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } });
    }
  };

  useEffect(() => {
    if (isGameOver) handleGameOver();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isGameOver]);

  return (
    <main className="flex-1 p-4 md:p-8 flex flex-col items-center justify-center min-h-[calc(100vh-64px)] pb-16 sm:pb-0 overflow-hidden relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-500/10 rounded-full blur-[150px] pointer-events-none -z-10" />

      <div className="w-full max-w-2xl absolute top-8 flex justify-between items-center px-4">
        <Button variant="ghost" onClick={() => router.push('/arena')} className="text-muted-foreground hover:text-white">
          <ArrowLeft className="mr-2 w-5 h-5" /> Arena
        </Button>
        <div className="flex gap-4">
          <div className="flex items-center text-red-500 font-bold bg-white/10 px-4 py-2 rounded-xl">
            {Array.from({ length: 3 }).map((_, i) => (
              <Heart key={i} className={`w-5 h-5 ml-1 ${i < lives ? "fill-red-500" : "text-gray-600 opacity-50"}`} />
            ))}
          </div>
          <div className={`flex items-center font-bold bg-white/10 px-4 py-2 rounded-xl ${timeLeft <= 10 ? 'text-red-500 animate-pulse' : 'text-primary'}`}>
            <Timer className="w-5 h-5 mr-2" />
            {timeLeft}s
          </div>
        </div>
      </div>

      {isGameOver ? (
        <HoloCard className="text-center w-full max-w-md p-10" glowColor="rgba(240,46,170,0.6)">
          <Zap className="w-20 h-20 text-accent mx-auto mb-6" />
          <h2 className="text-4xl font-extrabold mb-2">Time's Up!</h2>
          <p className="text-xl text-muted-foreground mb-6">Score: {score}</p>
          <div className="flex justify-center gap-4 mb-8">
             <div className="bg-white/10 px-4 py-2 rounded-lg font-bold text-secondary">+{score * 2} XP</div>
             <div className="bg-white/10 px-4 py-2 rounded-lg font-bold text-yellow-400">+{score} Coins</div>
          </div>
          <Button size="lg" className="w-full bg-primary" onClick={() => window.location.reload()}>Play Again</Button>
        </HoloCard>
      ) : (
        <div className="w-full max-w-md flex flex-col items-center">
          <motion.div
            key={equation.q}
            initial={{ scale: 0.5, opacity: 0, y: -50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            className="text-[80px] md:text-[100px] font-black tracking-tighter mb-8 drop-shadow-[0_0_20px_rgba(255,255,255,0.2)] text-white"
          >
            {equation.q}
          </motion.div>

          <form onSubmit={handleSubmit} className="w-full">
            <Input
              ref={inputRef}
              type="number"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="h-24 text-center text-5xl font-bold bg-white/10 border-white/20 rounded-2xl focus-visible:ring-primary focus-visible:ring-offset-0 focus-visible:border-primary placeholder:text-white/20"
              placeholder="="
              autoFocus
            />
            <Button type="submit" className="hidden">Submit</Button>
          </form>
          
          <div className="mt-8 text-2xl font-bold text-secondary">
            Score: {score}
          </div>
        </div>
      )}
    </main>
  );
}

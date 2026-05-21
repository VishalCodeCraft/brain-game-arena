"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/store/useStore";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import confetti from "canvas-confetti";
import { ArrowLeft, Hand, Trophy, Heart } from "lucide-react";
import { HoloCard } from "@/components/shared/HoloCard";

type FallingNumber = {
  id: number;
  value: number;
  x: number;
  speed: number;
};

export default function NumberCatchGame() {
  const router = useRouter();
  const { addXP, addCoins } = useStore();
  
  const [targetNumber, setTargetNumber] = useState(0);
  const [fallingNumbers, setFallingNumbers] = useState<FallingNumber[]>([]);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [isGameOver, setIsGameOver] = useState(false);
  const gameAreaRef = useRef<HTMLDivElement>(null);
  
  const generateTarget = () => {
    setTargetNumber(Math.floor(Math.random() * 10) + 1);
  };

  useEffect(() => {
    generateTarget();
  }, []);

  useEffect(() => {
    if (isGameOver) return;

    const interval = setInterval(() => {
      // Add a new falling number
      setFallingNumbers(prev => {
        if (prev.length > 3) return prev; // Max 3 on screen for young kids

        const isTarget = Math.random() > 0.6;
        const value = isTarget ? targetNumber : Math.floor(Math.random() * 10) + 1;
        const x = Math.random() * 80 + 10; // 10% to 90% width
        const speed = Math.random() * 4 + 8; // 8s to 12s — slow for Grade 1 kids

        return [...prev, { id: Date.now(), value, x, speed }];
      });
    }, 2800); // Slower spawn rate for young kids

    return () => clearInterval(interval);
  }, [isGameOver, targetNumber]);

  useEffect(() => {
    if (lives <= 0 && !isGameOver) {
      setIsGameOver(true);
    }
  }, [lives, isGameOver]);

  const handleCatch = (num: FallingNumber) => {
    if (isGameOver) return;

    if (num.value === targetNumber) {
      setScore(s => s + 10);
      confetti({ particleCount: 30, spread: 40, origin: { x: num.x / 100, y: 0.8 }, colors: ['#0BD8D6'] });
      
      if ('speechSynthesis' in window) {
         window.speechSynthesis.cancel();
         window.speechSynthesis.speak(new SpeechSynthesisUtterance("Good catch!"));
      }
      
      // Every 30 points, change target
      if ((score + 10) % 30 === 0) {
        generateTarget();
      }
    } else {
      setLives(l => l - 1);
      if ('speechSynthesis' in window) {
         window.speechSynthesis.cancel();
         window.speechSynthesis.speak(new SpeechSynthesisUtterance("Oops!"));
      }
    }

    setFallingNumbers(prev => prev.filter(n => n.id !== num.id));
  };

  const handleGameOver = () => {
    const xpEarned = score * 2;
    addXP(xpEarned);
    addCoins(Math.floor(score / 2));
    if (score > 50) {
      confetti({ particleCount: 200, spread: 100, origin: { y: 0.5 } });
    }
  };

  useEffect(() => {
    if (isGameOver) handleGameOver();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isGameOver]);

  return (
    <main className="flex-1 p-4 flex flex-col min-h-[calc(100vh-64px)] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-b from-primary/10 to-transparent pointer-events-none -z-10" />

      <div className="w-full flex flex-wrap justify-between items-center gap-2 z-10 p-2 sm:p-4 bg-background/80 backdrop-blur-md rounded-2xl border border-white/10 mb-4 shadow-md">
        <Button variant="ghost" onClick={() => router.push('/arena')} className="text-muted-foreground hover:text-white p-2">
          <ArrowLeft className="w-5 h-5" />
          <span className="hidden sm:inline ml-1">Arena</span>
        </Button>
        <div className="flex gap-2 sm:gap-4 items-center flex-wrap justify-center">
          <div className="text-lg sm:text-2xl font-black bg-white/10 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl border border-white/20">
            Catch <span className="text-primary text-xl sm:text-3xl">{targetNumber}</span>!
          </div>
          <div className="flex items-center text-red-500 font-bold bg-white/10 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl">
            {Array.from({ length: 3 }).map((_, i) => (
              <Heart key={i} className={`w-4 h-4 sm:w-5 sm:h-5 ml-1 ${i < lives ? "fill-red-500" : "text-gray-600 opacity-50"}`} />
            ))}
          </div>
          <div className="text-base sm:text-xl font-bold text-secondary">Score: {score}</div>
        </div>
      </div>

      {isGameOver ? (
        <div className="flex-1 flex items-center justify-center">
          <HoloCard className="text-center w-full max-w-md p-10" glowColor="rgba(240,46,170,0.6)">
            <Trophy className="w-20 h-20 text-yellow-400 mx-auto mb-6 drop-shadow-[0_0_15px_rgba(250,204,21,0.6)]" />
            <h2 className="text-4xl font-extrabold mb-2">Game Over!</h2>
            <p className="text-xl text-muted-foreground mb-6">Final Score: {score}</p>
            <div className="flex justify-center gap-4 mb-8">
               <div className="bg-white/10 px-4 py-2 rounded-lg font-bold text-secondary">+{score * 2} XP</div>
               <div className="bg-white/10 px-4 py-2 rounded-lg font-bold text-yellow-400">+{Math.floor(score/2)} Coins</div>
            </div>
            <Button size="lg" className="w-full bg-primary" onClick={() => window.location.reload()}>Play Again</Button>
          </HoloCard>
        </div>
      ) : (
        <div ref={gameAreaRef} className="flex-1 relative border-t-2 border-white/10 mt-4 overflow-hidden rounded-xl">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none" />
          
          <AnimatePresence>
            {fallingNumbers.map(num => (
              <motion.div
                key={num.id}
                initial={{ top: "-100px", left: `${num.x}%` }}
                animate={{ top: "120%" }}
                transition={{ duration: num.speed, ease: "linear" }}
                onAnimationComplete={() => {
                  setFallingNumbers(prev => prev.filter(n => n.id !== num.id));
                  if (num.value === targetNumber) {
                    setLives(l => l - 1); // Missed a target
                  }
                }}
                className="absolute"
                style={{ left: `${num.x}%` }}
              >
                <Button
                  onClick={() => handleCatch(num)}
                  className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full bg-white/10 hover:bg-white/20 active:bg-white/30 border-4 border-white/20 text-3xl sm:text-4xl md:text-5xl font-black shadow-[0_0_20px_rgba(11,216,214,0.3)] backdrop-blur-md flex items-center justify-center p-0 touch-manipulation"
                  variant="outline"
                >
                  {num.value}
                </Button>
              </motion.div>
            ))}
          </AnimatePresence>
          
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-30 pointer-events-none flex flex-col items-center">
            <Hand className="w-10 h-10 sm:w-12 sm:h-12 mb-2" />
            <p className="font-bold tracking-widest uppercase text-xs sm:text-base">Tap falling targets</p>
          </div>
        </div>
      )}
    </main>
  );
}

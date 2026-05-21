"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useStore } from "@/store/useStore";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import confetti from "canvas-confetti";
import { ArrowLeft, Brain } from "lucide-react";
import { HoloCard } from "@/components/shared/HoloCard";

const SHAPES = ["🔴", "🔵", "🟡", "🟢", "🔺", "🟦", "⭐", "🌙"];

export default function PatternRecognitionGame() {
  const router = useRouter();
  const { grade, addXP, addCoins } = useStore();
  
  const [pattern, setPattern] = useState<string[]>([]);
  const [options, setOptions] = useState<string[]>([]);
  const [correctAnswer, setCorrectAnswer] = useState("");
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);

  const generatePattern = () => {
    // Pick 2 random shapes to form a pattern like A B A B
    const available = [...SHAPES].sort(() => Math.random() - 0.5);
    const A = available[0];
    const B = available[1];
    const C = available[2];

    const patterns = [
      [A, B, A, B, A], // AB pattern
      [A, A, B, A, A], // AAB pattern
      [A, B, C, A, B], // ABC pattern
    ];

    const selectedPattern = patterns[Math.floor(Math.random() * Math.min(patterns.length, level))];
    const targetAns = selectedPattern[selectedPattern.length - 1];
    
    // Hide the last element
    const displayPattern = [...selectedPattern];
    displayPattern[displayPattern.length - 1] = "❓";

    setPattern(displayPattern);
    setCorrectAnswer(targetAns);

    // Generate options
    let opts = [targetAns];
    while(opts.length < 4) {
      const randShape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
      if(!opts.includes(randShape)) opts.push(randShape);
    }
    setOptions(opts.sort(() => Math.random() - 0.5));
  };

  useEffect(() => {
    generatePattern();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level]);

  const handleSelect = (opt: string) => {
    if (isGameOver) return;

    if (opt === correctAnswer) {
      setScore(s => s + 20);
      setLevel(l => l + 1);
      
      if (level >= 5) {
        setIsGameOver(true);
      }
    } else {
      setIsGameOver(true);
    }
  };

  const handleGameOver = () => {
    const xpEarned = score * 3;
    addXP(xpEarned);
    addCoins(score);
    if (score > 60) {
      confetti({ particleCount: 200, spread: 100, origin: { y: 0.5 } });
    }
  };

  useEffect(() => {
    if (isGameOver) handleGameOver();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isGameOver]);

  return (
    <main className="flex-1 p-4 md:p-8 flex flex-col items-center justify-center min-h-[calc(100vh-64px)] pb-16 relative">
      <div className="w-full max-w-2xl absolute top-8 flex justify-between items-center px-4">
        <Button variant="ghost" onClick={() => router.push('/arena')} className="text-muted-foreground hover:text-white">
          <ArrowLeft className="mr-2 w-5 h-5" /> Arena
        </Button>
        <div className="flex gap-4">
           <div className="bg-white/10 px-4 py-2 rounded-xl font-bold">Round {level}/5</div>
           <div className="bg-white/10 px-4 py-2 rounded-xl font-bold text-secondary">Score: {score}</div>
        </div>
      </div>

      {isGameOver ? (
        <HoloCard className="text-center w-full max-w-md p-10" glowColor="rgba(101,37,224,0.6)">
          <Brain className="w-20 h-20 text-primary mx-auto mb-6" />
          <h2 className="text-4xl font-extrabold mb-2">{level >= 5 ? "You Won!" : "Game Over"}</h2>
          <p className="text-xl text-muted-foreground mb-6">Final Score: {score}</p>
          <div className="flex justify-center gap-4 mb-8">
             <div className="bg-white/10 px-4 py-2 rounded-lg font-bold text-secondary">+{score * 3} XP</div>
             <div className="bg-white/10 px-4 py-2 rounded-lg font-bold text-yellow-400">+{score} Coins</div>
          </div>
          <Button size="lg" className="w-full bg-primary" onClick={() => window.location.reload()}>Play Again</Button>
        </HoloCard>
      ) : (
        <div className="w-full max-w-3xl flex flex-col items-center">
          <h2 className="text-2xl font-bold mb-12 text-center text-muted-foreground">What comes next in the sequence?</h2>
          
          <div className="flex justify-center gap-4 md:gap-8 mb-16">
            {pattern.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="w-16 h-16 md:w-24 md:h-24 bg-white/10 rounded-2xl flex items-center justify-center text-4xl md:text-6xl border border-white/20 shadow-lg"
              >
                {item}
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-2xl">
            {options.map((opt, i) => (
              <motion.div key={i} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  onClick={() => handleSelect(opt)}
                  className="w-full h-24 md:h-32 text-4xl md:text-5xl bg-white/5 border border-white/10 hover:bg-white/20 rounded-2xl"
                >
                  {opt}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}

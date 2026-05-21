"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/store/useStore";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import confetti from "canvas-confetti";
import { ArrowLeft, Search, Trophy } from "lucide-react";
import { HoloCard } from "@/components/shared/HoloCard";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export default function AlphabetHuntGame() {
  const router = useRouter();
  const { addXP, addCoins } = useStore();
  
  const [targetLetter, setTargetLetter] = useState("");
  const [grid, setGrid] = useState<string[]>([]);
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);

  const generateLevel = () => {
    const target = LETTERS[Math.floor(Math.random() * LETTERS.length)];
    setTargetLetter(target);
    
    // Choose distractor letters (similar looking if possible, but random for now)
    const availableDistractors = LETTERS.filter(l => l !== target);
    const distractor1 = availableDistractors[Math.floor(Math.random() * availableDistractors.length)];
    const distractor2 = availableDistractors[Math.floor(Math.random() * availableDistractors.length)];
    
    // Grid size increases with level: 2x2, 3x3, 4x4
    const size = Math.min(level + 1, 4);
    const totalCells = size * size;
    
    let newGrid = Array(totalCells).fill("");
    // Place one target
    const targetIdx = Math.floor(Math.random() * totalCells);
    newGrid[targetIdx] = target;
    
    // Fill rest with distractors
    for (let i = 0; i < totalCells; i++) {
      if (i !== targetIdx) {
        newGrid[i] = Math.random() > 0.5 ? distractor1 : distractor2;
      }
    }
    setGrid(newGrid);
  };

  useEffect(() => {
    generateLevel();
    // Announce target letter
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(`Find the letter ${targetLetter}`));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level]);

  const handleSelect = (letter: string) => {
    if (isGameOver) return;

    if (letter === targetLetter) {
      setScore(s => s + 10);
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 }, colors: ['#0BD8D6'] });
      
      if (level >= 5) {
        setIsGameOver(true);
      } else {
        setTimeout(() => setLevel(l => l + 1), 500);
      }
    } else {
      // Wrong choice, play sound or visual shake
      if ('speechSynthesis' in window) {
         window.speechSynthesis.speak(new SpeechSynthesisUtterance(`Oops, that is ${letter}. Find ${targetLetter}`));
      }
    }
  };

  const handleGameOver = () => {
    const xpEarned = score * 2;
    addXP(xpEarned);
    addCoins(score);
    confetti({ particleCount: 200, spread: 100, origin: { y: 0.5 } });
    if ('speechSynthesis' in window) {
       window.speechSynthesis.speak(new SpeechSynthesisUtterance(`Great job! You found all the letters!`));
    }
  };

  useEffect(() => {
    if (isGameOver) handleGameOver();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isGameOver]);

  const gridSizeClass = level === 1 ? "grid-cols-2" : level === 2 ? "grid-cols-3" : "grid-cols-4";

  return (
    <main className="flex-1 p-4 md:p-8 flex flex-col items-center justify-center min-h-[calc(100vh-64px)] pb-16 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] pointer-events-none -z-10" />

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
        <HoloCard className="text-center w-full max-w-md p-10" glowColor="rgba(11,216,214,0.6)">
          <Trophy className="w-20 h-20 text-yellow-400 mx-auto mb-6 drop-shadow-[0_0_15px_rgba(250,204,21,0.6)]" />
          <h2 className="text-4xl font-extrabold mb-2">You Won!</h2>
          <p className="text-xl text-muted-foreground mb-6">Alphabet Master</p>
          <div className="flex justify-center gap-4 mb-8">
             <div className="bg-white/10 px-4 py-2 rounded-lg font-bold text-secondary">+{score * 2} XP</div>
             <div className="bg-white/10 px-4 py-2 rounded-lg font-bold text-yellow-400">+{score} Coins</div>
          </div>
          <Button size="lg" className="w-full bg-primary" onClick={() => window.location.reload()}>Play Again</Button>
        </HoloCard>
      ) : (
        <div className="w-full max-w-xl flex flex-col items-center">
          <div className="mb-8 flex flex-col items-center text-center">
            <Search className="w-12 h-12 text-secondary mb-4 animate-bounce" />
            <h2 className="text-4xl md:text-5xl font-extrabold">
              Find the letter <span className="text-primary text-6xl">{targetLetter}</span>
            </h2>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={level}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.2 }}
              className={`grid grid-cols-1 ${gridSizeClass} gap-4 md:gap-8 w-full max-w-md aspect-square`}
            >
              {grid.map((letter, i) => (
                <motion.div key={`${level}-${i}`} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.9 }}>
                  <Button 
                    onClick={() => handleSelect(letter)}
                    className="w-full h-full text-5xl md:text-7xl font-black bg-white/10 border-2 border-white/20 hover:bg-white/20 hover:border-primary rounded-3xl shadow-lg"
                    variant="outline"
                  >
                    {letter}
                  </Button>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </main>
  );
}

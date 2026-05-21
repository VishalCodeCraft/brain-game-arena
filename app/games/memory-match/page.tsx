"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useStore } from "@/store/useStore";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import confetti from "canvas-confetti";
import { ArrowLeft, RefreshCw, Star } from "lucide-react";
import { HoloCard } from "@/components/shared/HoloCard";

const CARD_PAIRS = ["🚀", "👽", "🪐", "⭐", "☄️", "🛸", "🌙", "🌞"];

type Card = {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
};

export default function MemoryMatchGame() {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isWon, setIsWon] = useState(false);
  
  const { addXP, addCoins, unlockAchievement } = useStore();
  const router = useRouter();

  const initializeGame = () => {
    const shuffledCards = [...CARD_PAIRS, ...CARD_PAIRS]
      .sort(() => Math.random() - 0.5)
      .map((emoji, idx) => ({
        id: idx,
        emoji,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(shuffledCards);
    setFlippedIndices([]);
    setMoves(0);
    setIsWon(false);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  useEffect(() => {
    if (flippedIndices.length === 2) {
      const [firstIdx, secondIdx] = flippedIndices;
      if (cards[firstIdx].emoji === cards[secondIdx].emoji) {
        setCards(prev => {
          const newCards = [...prev];
          newCards[firstIdx].isMatched = true;
          newCards[secondIdx].isMatched = true;
          return newCards;
        });
        setFlippedIndices([]);
        
        // Check win condition
        if (cards.every((c, i) => c.isMatched || i === firstIdx || i === secondIdx)) {
          handleWin();
        }
      } else {
        setTimeout(() => {
          setCards(prev => {
            const newCards = [...prev];
            newCards[firstIdx].isFlipped = false;
            newCards[secondIdx].isFlipped = false;
            return newCards;
          });
          setFlippedIndices([]);
        }, 1000);
      }
    }
  }, [flippedIndices, cards]);

  const handleWin = () => {
    setIsWon(true);
    addXP(100);
    addCoins(50);
    unlockAchievement("memory-master");
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#6525E0', '#0BD8D6', '#F02EAA']
    });
  };

  const handleCardClick = (idx: number) => {
    if (flippedIndices.length === 2 || cards[idx].isFlipped || cards[idx].isMatched) return;

    setCards(prev => {
      const newCards = [...prev];
      newCards[idx].isFlipped = true;
      return newCards;
    });
    setFlippedIndices(prev => [...prev, idx]);
    
    if (flippedIndices.length === 1) {
      setMoves(m => m + 1);
    }
  };

  return (
    <main className="flex-1 p-4 md:p-8 flex flex-col items-center pb-16">
      <div className="w-full max-w-4xl flex justify-between items-center mb-8">
        <Button variant="ghost" onClick={() => router.push('/arena')} className="text-muted-foreground hover:text-white">
          <ArrowLeft className="mr-2 w-5 h-5" /> Back to Arena
        </Button>
        <div className="flex gap-4">
          <div className="text-xl font-bold bg-white/10 px-4 py-2 rounded-xl backdrop-blur-md">
            Moves: <span className="text-primary">{moves}</span>
          </div>
          <Button onClick={initializeGame} variant="outline" className="bg-transparent border-white/20">
            <RefreshCw className="mr-2 w-4 h-4" /> Reset
          </Button>
        </div>
      </div>

      {isWon ? (
        <HoloCard className="text-center max-w-md p-10" glowColor="rgba(240,46,170,0.6)">
          <Star className="w-20 h-20 text-accent mx-auto mb-6 animate-spin-slow" />
          <h2 className="text-4xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
            Victory!
          </h2>
          <p className="text-xl text-muted-foreground mb-6">
            You completed the game in {moves} moves.
          </p>
          <div className="flex justify-center gap-4 mb-8">
            <div className="bg-white/10 px-4 py-2 rounded-lg font-bold text-secondary">+100 XP</div>
            <div className="bg-white/10 px-4 py-2 rounded-lg font-bold text-yellow-400">+50 Coins</div>
          </div>
          <Button size="lg" className="w-full bg-primary" onClick={initializeGame}>
            Play Again
          </Button>
        </HoloCard>
      ) : (
        <div className="grid grid-cols-4 gap-3 md:gap-6 max-w-2xl w-full perspective-1000">
          {cards.map((card, idx) => (
            <motion.div
              key={card.id}
              className="relative w-full aspect-square cursor-pointer preserve-3d"
              onClick={() => handleCardClick(idx)}
              animate={{ rotateY: card.isFlipped || card.isMatched ? 180 : 0 }}
              transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
            >
              {/* Front of card (hidden when not flipped) */}
              <div className="absolute inset-0 backface-hidden rounded-xl border border-white/20 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-md flex items-center justify-center shadow-lg hover:bg-white/20 transition-colors">
                <div className="w-1/2 h-1/2 bg-primary/20 rounded-full" />
              </div>
              
              {/* Back of card (shows emoji when flipped) */}
              <div 
                className="absolute inset-0 backface-hidden rounded-xl bg-gradient-to-br from-primary/80 to-accent/80 flex items-center justify-center text-4xl md:text-6xl shadow-[0_0_20px_rgba(101,37,224,0.5)]"
                style={{ transform: "rotateY(180deg)" }}
              >
                {card.emoji}
              </div>
            </motion.div>
          ))}
        </div>
      )}
      
      {/* Required CSS for 3D flip effect */}
      <style dangerouslySetInnerHTML={{__html: `
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
      `}} />
    </main>
  );
}

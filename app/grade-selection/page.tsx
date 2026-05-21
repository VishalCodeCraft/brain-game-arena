"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useStore } from "@/store/useStore";
import { HoloCard } from "@/components/shared/HoloCard";
import { Sparkles, Star } from "lucide-react";
import { useState } from "react";

export default function GradeSelection() {
  const router = useRouter();
  const { setGrade } = useStore();
  const [hoveredGrade, setHoveredGrade] = useState<number | null>(null);

  const handleSelectGrade = (grade: number) => {
    setGrade(grade);
    // Add a tiny delay for animation before routing
    setTimeout(() => {
      router.push("/dashboard");
    }, 400);
  };

  return (
    <main className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center p-4 pb-16">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 bg-[url('/stars.svg')] opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center">
        
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12 space-y-4"
        >
          <div className="inline-flex items-center justify-center p-3 bg-secondary/20 rounded-full mb-4">
            <Sparkles className="w-8 h-8 text-secondary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            Select Your Grade Level
          </h1>
          <p className="text-muted-foreground text-lg">
            We will customize your learning universe based on your grade!
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 w-full">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((g, i) => (
            <motion.div
              key={g}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
            >
              <HoloCard
                className="cursor-pointer text-center group flex flex-col items-center justify-center h-40"
                glowColor={hoveredGrade === g ? "rgba(240,46,170,0.6)" : "rgba(101,37,224,0.2)"}
                onMouseEnter={() => setHoveredGrade(g)}
                onMouseLeave={() => setHoveredGrade(null)}
                onClick={() => handleSelectGrade(g)}
              >
                <motion.div
                  animate={{ rotate: hoveredGrade === g ? 180 : 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <Star className={`w-10 h-10 mb-4 transition-colors ${hoveredGrade === g ? 'text-accent' : 'text-muted-foreground group-hover:text-primary'}`} />
                </motion.div>
                <h2 className="text-2xl font-bold">Grade {g}</h2>
              </HoloCard>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}

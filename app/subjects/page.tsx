"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useStore } from "@/store/useStore";
import { HoloCard } from "@/components/shared/HoloCard";
import { BookOpen, Calculator, Microscope, Puzzle, Play } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

const icons: Record<string, any> = {
  calculator: Calculator,
  microscope: Microscope,
  puzzle: Puzzle,
};

export default function SubjectsPage() {
  const [subjects, setSubjects] = useState<any[]>([]);
  const { grade } = useStore();
  const router = useRouter();

  useEffect(() => {
    if (grade) {
      fetch(`/data/subjects-g${grade}.json`)
        .then(res => res.json())
        .then(data => setSubjects(data))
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
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] -z-10" />
      
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-10 text-center">
          <BookOpen className="w-12 h-12 text-primary mx-auto mb-4" />
          <h1 className="text-4xl font-bold mb-2">Subject Modules</h1>
          <p className="text-muted-foreground">Select a subject to start your Grade {grade} learning journey.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((sub, i) => {
            const Icon = icons[sub.icon] || BookOpen;
            return (
              <HoloCard key={sub.id} delay={i * 0.1} className="flex flex-col h-full">
                <div className={`p-4 rounded-xl bg-gradient-to-br ${sub.color} inline-block self-start mb-6 shadow-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold mb-2">{sub.name}</h2>
                <p className="text-muted-foreground flex-1 mb-6">
                  Master {sub.name.toLowerCase()} with interactive quizzes and smart challenges tailored for Grade {grade}.
                </p>
                <div className="flex gap-2">
                  {grade <= 3 && (
                    <Button 
                      className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                      onClick={() => router.push(`/learn/${sub.id}`)}
                    >
                      <BookOpen className="w-4 h-4 mr-2" /> Learn
                    </Button>
                  )}
                  <Button 
                    className="flex-1 bg-white/10 hover:bg-white/20 text-white border border-white/20"
                    onClick={() => router.push(`/quiz/${sub.id}`)}
                  >
                    <Play className="w-4 h-4 mr-2" /> Quiz
                  </Button>
                </div>
              </HoloCard>
            );
          })}
        </div>
      </div>
    </main>
  );
}

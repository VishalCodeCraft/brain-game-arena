"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/store/useStore";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import confetti from "canvas-confetti";
import { ArrowLeft, CheckCircle2, XCircle, Timer, Trophy } from "lucide-react";
import { HoloCard } from "@/components/shared/HoloCard";
import { Progress } from "@/components/ui/progress";

type Question = {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
};

export default function QuizPage() {
  const { subjectId } = useParams();
  const { grade, addXP, addCoins } = useStore();
  const router = useRouter();

  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    if (!grade) {
      router.push("/grade-selection");
      return;
    }

    // Load 10 random questions from the 200 we generated
    fetch(`/data/questions/${subjectId}-g${grade}.json`)
      .then(res => res.json())
      .then(data => {
        const unique = [];
        const seen = new Set();
        for (const item of data) {
           if (!seen.has(item.question)) {
              seen.add(item.question);
              unique.push(item);
           }
        }
        const shuffled = [...unique];
        for (let i = shuffled.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        setQuestions(shuffled.slice(0, Math.min(20, shuffled.length)));
      })
      .catch(console.error);
  }, [grade, subjectId, router]);

  useEffect(() => {
    if (isAnswered || isFinished || questions.length === 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleTimeOut();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentIndex, isAnswered, isFinished, questions]);

  const handleTimeOut = () => {
    setSelectedAnswer("timeout");
    setIsAnswered(true);
  };

  const handleAnswerSelect = (option: string) => {
    if (isAnswered) return;
    setSelectedAnswer(option);
    setIsAnswered(true);
    
    if (option === questions[currentIndex].correctAnswer) {
      setScore(s => s + 1);
      // Small confetti for correct answer
      confetti({
        particleCount: 50,
        spread: 40,
        origin: { y: 0.8 },
        colors: ['#0BD8D6', '#F02EAA']
      });
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(c => c + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
      setTimeLeft(15);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    setIsFinished(true);
    const xpGained = score * 20;
    const coinsGained = score * 10;
    addXP(xpGained);
    addCoins(coinsGained);

    if (score > 5) {
      confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#6525E0', '#0BD8D6', '#F02EAA']
      });
    }
  };

  if (questions.length === 0) {
    return <div className="flex-1 flex items-center justify-center">Loading AI Modules...</div>;
  }

  const currentQ = questions[currentIndex];
  const isCorrect = selectedAnswer === currentQ.correctAnswer;

  return (
    <main className="flex-1 p-4 md:p-8 flex flex-col items-center pb-16">
      <div className="w-full max-w-3xl flex justify-between items-center mb-8">
        <Button variant="ghost" onClick={() => router.push('/subjects')} className="text-muted-foreground hover:text-white">
          <ArrowLeft className="mr-2 w-5 h-5" /> Back to Subjects
        </Button>
        <div className="text-lg font-bold text-secondary">
          Question {currentIndex + 1} of {questions.length}
        </div>
      </div>

      {isFinished ? (
        <HoloCard className="text-center max-w-md w-full p-10" glowColor="rgba(101,37,224,0.6)">
          <Trophy className="w-24 h-24 text-yellow-400 mx-auto mb-6 drop-shadow-[0_0_15px_rgba(250,204,21,0.6)]" />
          <h2 className="text-4xl font-extrabold mb-4">Quiz Complete!</h2>
          <p className="text-xl text-muted-foreground mb-6">
            You scored {score} out of {questions.length}
          </p>
          <div className="flex justify-center gap-4 mb-8">
            <div className="bg-white/10 px-4 py-2 rounded-lg font-bold text-secondary">+{score * 20} XP</div>
            <div className="bg-white/10 px-4 py-2 rounded-lg font-bold text-yellow-400">+{score * 10} Coins</div>
          </div>
          <div className="flex gap-4">
            <Button className="w-full" variant="outline" onClick={() => window.location.reload()}>Try Again</Button>
            <Button className="w-full bg-primary" onClick={() => router.push('/dashboard')}>Dashboard</Button>
          </div>
        </HoloCard>
      ) : (
        <HoloCard className="w-full max-w-3xl flex flex-col" glowColor={isAnswered ? (isCorrect ? "rgba(11,216,214,0.4)" : "rgba(240,46,170,0.4)") : "rgba(101,37,224,0.2)"}>
          
          <div className="flex justify-between items-center mb-6">
            <div className="flex-1 mr-8">
              <Progress value={((currentIndex) / questions.length) * 100} className="h-2 bg-white/10" />
            </div>
            <div className={`flex items-center font-bold text-xl ${timeLeft <= 5 ? 'text-destructive animate-pulse' : 'text-primary'}`}>
              <Timer className="w-5 h-5 mr-2" />
              {timeLeft}s
            </div>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold mb-8">
            {currentQ.question}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {currentQ.options.map((option, idx) => {
              let btnClass = "h-16 text-lg justify-start px-6 border-white/10 bg-white/5 hover:bg-white/10";
              let icon = null;

              if (isAnswered) {
                if (option === currentQ.correctAnswer) {
                  btnClass = "h-16 text-lg justify-start px-6 bg-secondary/20 border-secondary text-secondary hover:bg-secondary/20 cursor-default";
                  icon = <CheckCircle2 className="w-5 h-5 ml-auto" />;
                } else if (option === selectedAnswer) {
                  btnClass = "h-16 text-lg justify-start px-6 bg-destructive/20 border-destructive text-destructive hover:bg-destructive/20 cursor-default";
                  icon = <XCircle className="w-5 h-5 ml-auto" />;
                } else {
                  btnClass = "h-16 text-lg justify-start px-6 opacity-50 cursor-default";
                }
              }

              return (
                <Button 
                  key={idx}
                  variant="outline"
                  className={btnClass}
                  onClick={() => handleAnswerSelect(option)}
                  disabled={isAnswered}
                >
                  <span className="flex-1 text-left">{option}</span>
                  {icon}
                </Button>
              );
            })}
          </div>

          <AnimatePresence>
            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-white/5 rounded-xl p-4 mb-6 border border-white/10"
              >
                <div className="font-bold mb-2 flex items-center">
                  {isCorrect ? <span className="text-secondary flex items-center"><CheckCircle2 className="mr-2 w-5 h-5"/> Correct!</span> : <span className="text-destructive flex items-center"><XCircle className="mr-2 w-5 h-5"/> Incorrect</span>}
                </div>
                <p className="text-muted-foreground">{currentQ.explanation}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {isAnswered && (
            <Button size="lg" className="w-full bg-primary h-14 text-lg" onClick={handleNext}>
              {currentIndex < questions.length - 1 ? "Next Question" : "Finish Quiz"}
            </Button>
          )}

        </HoloCard>
      )}
    </main>
  );
}

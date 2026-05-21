"use client";

import { motion } from "framer-motion";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Volume2 } from "lucide-react";
import { HoloCard } from "@/components/shared/HoloCard";
import { useStore } from "@/store/useStore";

const ALPHABET_CAPTIONS: Record<string, string> = {
  A: "A for Apple", B: "B for Ball", C: "C for Cat", D: "D for Dog",
  E: "E for Elephant", F: "F for Fish", G: "G for Goat", H: "H for Hat",
  I: "I for Ice Cream", J: "J for Juice", K: "K for Kite", L: "L for Lion",
  M: "M for Monkey", N: "N for Nest", O: "O for Orange", P: "P for Parrot",
  Q: "Q for Queen", R: "R for Rabbit", S: "S for Sun", T: "T for Tiger",
  U: "U for Umbrella", V: "V for Van", W: "W for Watch", X: "X for Xylophone",
  Y: "Y for Yak", Z: "Z for Zebra"
};

const HINDI_CAPTIONS: Record<string, string> = {
  "अ": "a (as in alive)", "आ": "aa (as in father)", "इ": "i (as in sit)", "ई": "ee (as in see)",
  "उ": "u (as in put)", "ऊ": "oo (as in boot)", "ऋ": "ri (as in ring)", "ए": "e (as in let)",
  "ऐ": "ai (as in bat)", "ओ": "o (as in go)", "औ": "au (as in cow)", "अं": "am", "अः": "ah",
  "क": "ka (pigeon)", "ख": "kha (rabbit)", "ग": "ga (cow)", "घ": "gha (house)", "ङ": "nga",
  "च": "cha (spoon)", "छ": "chha (umbrella)", "ज": "ja (ship)", "झ": "jha (flag)", "ञ": "nya",
  "ट": "ta (tomato)", "ठ": "tha", "ड": "da (drum)", "ढ": "dha (shield)", "ण": "na",
  "त": "ta (watermelon)", "थ": "tha (thermos)", "द": "da (ink)", "ध": "dha (bow)", "न": "na (tap)",
  "प": "pa (kite)", "फ": "pha (fruits)", "ब": "ba (duck)", "भ": "bha (bear)", "म": "ma (fish)",
  "य": "ya (yogi)", "र": "ra (chariot)", "ल": "la (boy)", "व": "va (forest)", 
  "श": "sha (turnip)", "ष": "sha (hexagon)", "स": "sa (snake)", "ह": "ha (elephant)",
  "क्ष": "ksha", "त्र": "tra", "ज्ञ": "gya"
};

const numberToWords = (n: number): string => {
  const ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
  const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
  if (n < 20) return ones[n];
  if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 !== 0 ? " " + ones[n % 10] : "");
  if (n < 400) return ones[Math.floor(n / 100)] + " Hundred" + (n % 100 !== 0 ? " and " + numberToWords(n % 100) : "");
  return n.toString();
};

export default function LearnPage() {
  const router = useRouter();
  const { subjectId } = useParams();
  const { grade } = useStore();

  const getLearningData = () => {
    if (subjectId === "numbers") {
      return Array.from({ length: 300 }, (_, i) => ({
        display: i + 1,
        caption: numberToWords(i + 1),
      }));
    }
    if (subjectId === "alphabets") {
      return "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((letter) => ({
        display: letter,
        caption: ALPHABET_CAPTIONS[letter] || letter,
      }));
    }
    if (subjectId === "hindi") {
      const chars = ["अ", "आ", "इ", "ई", "उ", "ऊ", "ऋ", "ए", "ऐ", "ओ", "औ", "अं", "अः", "क", "ख", "ग", "घ", "ङ", "च", "छ", "ज", "झ", "ञ", "ट", "ठ", "ड", "ढ", "ण", "त", "थ", "द", "ध", "न", "प", "फ", "ब", "भ", "म", "य", "र", "ल", "व", "श", "ष", "स", "ह", "क्ष", "त्र", "ज्ञ"];
      return chars.map((letter) => ({
        display: letter,
        caption: HINDI_CAPTIONS[letter] || letter,
      }));
    }
    if (subjectId === "english") {
      const words = [
        { w: "Cat", c: "A small furry pet." },
        { w: "Dog", c: "Man's best friend." },
        { w: "Sun", c: "The bright star in the sky." },
        { w: "Run", c: "To move very fast." },
        { w: "Jump", c: "To leap into the air." },
        { w: "Happy", c: "Feeling joy and smiling." },
        { w: "Apple", c: "A red or green fruit." },
        { w: "Book", c: "Pages with stories to read." },
        { w: "Tree", c: "A tall plant with leaves." },
        { w: "Car", c: "A vehicle with four wheels." }
      ];
      return words.map(item => ({
        display: item.w,
        caption: item.c
      }));
    }
    if (subjectId === "math" && grade && grade <= 3) {
      const tables = [];
      for (let i = 1; i <= 10; i++) {
        for (let j = 1; j <= 10; j++) {
          tables.push({
            display: `${i} × ${j} = ${i * j}`,
            caption: `${i} times ${j} equals ${i * j}`,
          });
        }
      }
      return tables;
    }
    return [];
  };

  const data = getLearningData();

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      if (subjectId === "hindi") utterance.lang = 'hi-IN';
      else utterance.lang = 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <main className="flex-1 p-4 md:p-8 flex flex-col items-center relative min-h-screen pb-24">
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/10 rounded-full blur-[150px] pointer-events-none -z-10" />

      <div className="w-full max-w-4xl flex items-center justify-between mb-8 sticky top-4 z-50 bg-background/80 backdrop-blur-md p-4 rounded-2xl border border-white/10 shadow-xl">
        <Button variant="ghost" onClick={() => router.push('/subjects')} className="text-muted-foreground hover:text-white">
          <ArrowLeft className="mr-2 w-5 h-5" /> Back to Subjects
        </Button>
        <div className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
          Scroll & Learn
        </div>
      </div>

      <div className="w-full max-w-3xl flex flex-col gap-6">
        {data.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
          >
            <HoloCard className="flex items-center p-6 md:p-8 justify-between group" glowColor="rgba(11,216,214,0.3)">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-8">
                <div className="w-32 h-32 md:w-40 md:h-40 bg-white/5 rounded-2xl flex items-center justify-center text-6xl md:text-[80px] font-black text-white shadow-inner border border-white/10">
                  {item.display}
                </div>
                <div className="flex flex-col justify-center text-center md:text-left h-full md:h-40">
                  <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-2">{item.caption}</h2>
                  <p className="text-muted-foreground">Tap the speaker to hear it!</p>
                </div>
              </div>
              
              <Button 
                size="icon" 
                className="w-16 h-16 rounded-full bg-primary hover:bg-primary/90 text-white shadow-[0_0_15px_rgba(101,37,224,0.5)] shrink-0 hidden md:flex"
                onClick={() => speak(subjectId === 'hindi' ? item.display.toString() : item.caption)}
              >
                <Volume2 className="w-8 h-8" />
              </Button>

              {/* Mobile audio button */}
              <Button 
                size="icon" 
                className="absolute top-4 right-4 w-12 h-12 rounded-full bg-primary hover:bg-primary/90 text-white shadow-md shrink-0 md:hidden"
                onClick={() => speak(subjectId === 'hindi' ? item.display.toString() : item.caption)}
              >
                <Volume2 className="w-6 h-6" />
              </Button>
            </HoloCard>
          </motion.div>
        ))}
      </div>
    </main>
  );
}

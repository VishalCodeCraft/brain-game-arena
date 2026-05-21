"use client";

import { motion } from "framer-motion";
import { Settings, Volume2, VolumeX, Moon, GraduationCap, LineChart } from "lucide-react";
import { HoloCard } from "@/components/shared/HoloCard";
import { Button } from "@/components/ui/button";
import { useStore } from "@/store/useStore";
import { useRouter } from "next/navigation";

export default function SettingsPage() {
  const { soundEnabled, toggleSound, grade, setGrade } = useStore();
  const router = useRouter();

  return (
    <main className="flex-1 p-6 pb-16 flex flex-col items-center">
      <div className="max-w-2xl w-full">
        <div className="flex items-center mb-8">
          <Settings className="w-10 h-10 text-primary mr-4" />
          <h1 className="text-4xl font-bold">Settings</h1>
        </div>

        <div className="space-y-6">
          <HoloCard>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <GraduationCap className="w-6 h-6 text-secondary mr-3" />
                <div>
                  <h3 className="text-xl font-bold">Current Grade</h3>
                  <p className="text-muted-foreground text-sm">Change your difficulty level.</p>
                </div>
              </div>
              <div className="text-2xl font-bold text-primary">Grade {grade}</div>
            </div>
            <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
              {[1,2,3,4,5,6,7,8].map(g => (
                <Button 
                  key={g} 
                  variant={grade === g ? "default" : "outline"}
                  onClick={() => setGrade(g)}
                  className={grade === g ? "bg-primary" : "bg-white/5 border-white/10"}
                >
                  {g}
                </Button>
              ))}
            </div>
          </HoloCard>

          <HoloCard>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                {soundEnabled ? <Volume2 className="w-6 h-6 text-accent mr-3" /> : <VolumeX className="w-6 h-6 text-muted-foreground mr-3" />}
                <div>
                  <h3 className="text-xl font-bold">Sound Effects</h3>
                  <p className="text-muted-foreground text-sm">Toggle UI and game sounds.</p>
                </div>
              </div>
              <Button 
                variant={soundEnabled ? "default" : "outline"}
                className={soundEnabled ? "bg-accent text-white" : "text-muted-foreground"}
                onClick={toggleSound}
              >
                {soundEnabled ? "Enabled" : "Disabled"}
              </Button>
            </div>
          </HoloCard>

          <HoloCard>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Moon className="w-6 h-6 text-primary mr-3" />
                <div>
                  <h3 className="text-xl font-bold">Theme</h3>
                  <p className="text-muted-foreground text-sm">The future is dark mode only.</p>
                </div>
              </div>
              <Button disabled variant="outline" className="opacity-50">Dark Mode</Button>
            </div>
          </HoloCard>

          <HoloCard glowColor="rgba(11,216,214,0.3)">
            <div className="flex flex-col items-center text-center p-4">
              <LineChart className="w-12 h-12 text-secondary mb-4" />
              <h3 className="text-xl font-bold mb-2">Parent Insights Dashboard</h3>
              <p className="text-muted-foreground mb-4">View detailed analytics and progress reports.</p>
              <Button className="w-full bg-secondary text-secondary-foreground" onClick={() => router.push('/parent-insights')}>
                Access Insights
              </Button>
            </div>
          </HoloCard>

        </div>
      </div>
    </main>
  );
}

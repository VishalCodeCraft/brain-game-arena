import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface GameState {
  grade: number | null;
  xp: number;
  coins: number;
  streak: number;
  level: number;
  soundEnabled: boolean;
  achievements: string[];
  setGrade: (grade: number) => void;
  addXP: (amount: number) => void;
  addCoins: (amount: number) => void;
  toggleSound: () => void;
  unlockAchievement: (id: string) => void;
}

export const useStore = create<GameState>()(
  persist(
    (set) => ({
      grade: null,
      xp: 0,
      coins: 0,
      streak: 1,
      level: 1,
      soundEnabled: true,
      achievements: [],
      
      setGrade: (grade) => set({ grade }),
      
      addXP: (amount) => set((state) => {
        const newXp = state.xp + amount;
        const newLevel = Math.floor(newXp / 1000) + 1; // 1000 XP per level
        return { xp: newXp, level: newLevel };
      }),
      
      addCoins: (amount) => set((state) => ({ coins: state.coins + amount })),
      
      toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
      
      unlockAchievement: (id) => set((state) => {
        if (!state.achievements.includes(id)) {
          return { achievements: [...state.achievements, id] };
        }
        return state;
      }),
    }),
    {
      name: 'brain-games-storage',
    }
  )
);

import { create } from "zustand";
import type { GameState, OpenResult, ProfessionType, Profession } from "./types";

interface GameStore extends GameState {
  setOpening: (v: boolean) => void;
  setResult: (r: OpenResult) => void;
  setDifficulty: (d: number) => void;
  setProfession: (p: ProfessionType | null) => void;
  setProfessions: (p: Profession[]) => void;
  setCurrentLevel: (level: number) => void;
  setCurrentInk: (ink: number) => void;
  levelUp: () => void;
  reset: () => void;
}

const initialState: GameState = {
  totalScore: 0,
  openCount: 0,
  history: [],
  isOpening: false,
  currentResult: null,
  difficulty: 1,
  profession: null,
  currentLevel: 1,
  currentInk: 0,
  professions: [],
};

export const useGameStore = create<GameStore>((set) => ({
  ...initialState,
  setOpening: (v) => set({ isOpening: v }),
  setResult: (r) =>
    set((s) => ({
      currentResult: r,
      totalScore: s.totalScore + r.score,
      openCount: s.openCount + 1,
      history: [r, ...s.history].slice(0, 20),
      currentInk: s.currentInk + r.ink_earned,
      isOpening: false,
    })),
  setDifficulty: (d) => set({ difficulty: d }),
  setProfession: (p) => set({ profession: p }),
  setProfessions: (p) => set({ professions: p }),
  setCurrentLevel: (level) => set({ currentLevel: level }),
  setCurrentInk: (ink) => set({ currentInk: ink }),
  levelUp: () =>
    set((s) => ({
      currentLevel: s.currentLevel + 1,
      currentInk: 0,
    })),
  reset: () => set(initialState),
}));

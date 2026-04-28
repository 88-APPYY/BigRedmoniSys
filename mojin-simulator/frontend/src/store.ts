import { create } from "zustand";
import type { GameState, OpenResult } from "./types";

interface GameStore extends GameState {
  setOpening: (v: boolean) => void;
  setResult: (r: OpenResult) => void;
  setDifficulty: (d: number) => void;
  reset: () => void;
}

const initialState: GameState = {
  totalScore: 0,
  openCount: 0,
  history: [],
  isOpening: false,
  currentResult: null,
  difficulty: 1,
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
      isOpening: false,
    })),
  setDifficulty: (d) => set({ difficulty: d }),
  reset: () => set(initialState),
}));

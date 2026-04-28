export type ItemRarity = "common" | "rare" | "epic" | "legendary";
export type TrapType = "none" | "collapse" | "poison_gas" | "guardian" | "curse";

export interface Item {
  id: string;
  name: string;
  rarity: ItemRarity;
  value: number;
  description: string;
  emoji: string;
}

export interface OpenResult {
  success: boolean;
  trap: TrapType;
  trap_message: string;
  items: Item[];
  score: number;
  survival: boolean;
  story: string;
}

export interface GameState {
  totalScore: number;
  openCount: number;
  history: OpenResult[];
  isOpening: boolean;
  currentResult: OpenResult | null;
  difficulty: number;
}

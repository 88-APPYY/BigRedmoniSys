export type ItemRarity = "common" | "rare" | "epic" | "legendary";
export type TrapType = "none" | "collapse" | "poison_gas" | "guardian" | "curse";
export type ProfessionType = "mojin" | "faqiu" | "banshan" | "xieling";
export type LevelType = "normal" | "reward";

export interface Item {
  id: string;
  name: string;
  rarity: ItemRarity;
  value: number;
  description: string;
  emoji: string;
}

export interface Profession {
  id: ProfessionType;
  name: string;
  description: string;
  emoji: string;
  survival_bonus: number;
  luck_bonus: number;
  special_ability: string;
  ability_description: string;
}

export interface LevelState {
  level: number;
  level_type: LevelType;
  base_difficulty: number;
  reward_multiplier: number;
  description: string;
  ink_required: number;
  ink_current: number;
}

export interface OpenResult {
  success: boolean;
  trap: TrapType;
  trap_message: string;
  items: Item[];
  score: number;
  survival: boolean;
  story: string;
  profession_bonus: string | null;
  level_info: LevelState | null;
  ink_earned: number;
  level_up: boolean;
}

export interface GameState {
  totalScore: number;
  openCount: number;
  history: OpenResult[];
  isOpening: boolean;
  currentResult: OpenResult | null;
  difficulty: number;
  profession: ProfessionType | null;
  currentLevel: number;
  currentInk: number;
  professions: Profession[];
}

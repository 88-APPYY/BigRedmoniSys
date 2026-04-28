import type { OpenResult, Profession, LevelState, ProfessionType } from "./types";

const BASE = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

export async function getProfessions(): Promise<Profession[]> {
  const res = await fetch(`${BASE}/professions`);
  if (!res.ok) throw new Error("获取职业列表失败");
  return res.json();
}

export async function getLevelInfo(level: number, currentInk: number): Promise<LevelState> {
  const res = await fetch(`${BASE}/level-info`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ level, current_ink: currentInk }),
  });
  if (!res.ok) throw new Error("获取关卡信息失败");
  return res.json();
}

export async function openCoffin(
  difficulty: number,
  profession: ProfessionType | null,
  currentLevel: number,
  currentInk: number
): Promise<OpenResult> {
  const res = await fetch(`${BASE}/open`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ 
      difficulty,
      profession: profession || undefined,
      current_level: currentLevel,
      current_ink: currentInk,
    }),
  });
  if (!res.ok) throw new Error("请求失败");
  return res.json();
}

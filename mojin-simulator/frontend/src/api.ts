import type { OpenResult } from "./types";

const BASE = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

export async function openCoffin(difficulty: number): Promise<OpenResult> {
  const res = await fetch(`${BASE}/open`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ difficulty }),
  });
  if (!res.ok) throw new Error("请求失败");
  return res.json();
}

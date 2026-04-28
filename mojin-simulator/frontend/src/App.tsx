import React from "react";
import { useGameStore } from "./store";
import { openCoffin, getProfessions } from "./api";
import CoffinBox from "./components/CoffinBox";
import ResultPanel from "./components/ResultPanel";
import DifficultySelector from "./components/DifficultySelector";
import ScoreBoard from "./components/ScoreBoard";
import ProfessionSelector from "./components/ProfessionSelector";
import LevelProgress from "./components/LevelProgress";

const PARTICLES = ["🕯️", "💀", "🦇", "🌙", "⚡", "🔮"];

export default function App() {
  const {
    isOpening, currentResult, difficulty, totalScore, openCount,
    profession, currentLevel, currentInk, professions,
    setOpening, setResult, setDifficulty, setProfession,
    setProfessions, levelUp, reset,
  } = useGameStore();

  const [error, setError] = React.useState<string | null>(null);
  const [showLevelUp, setShowLevelUp] = React.useState(false);

  React.useEffect(() => {
    async function loadProfessions() {
      try {
        const data = await getProfessions();
        setProfessions(data);
      } catch {
        console.log("Failed to load professions");
      }
    }
    if (professions.length === 0) {
      loadProfessions();
    }
  }, [professions.length, setProfessions]);

  React.useEffect(() => {
    if (currentResult?.level_up) {
      setShowLevelUp(true);
    }
  }, [currentResult]);

  async function handleOpen() {
    if (isOpening) return;
    setError(null);
    setOpening(true);
    try {
      await new Promise((r) => setTimeout(r, 1200));
      const result = await openCoffin(
        difficulty,
        profession,
        currentLevel,
        currentInk
      );
      setResult(result);
    } catch {
      setError("连接后端失败，请确认后端服务已启动");
      setOpening(false);
    }
  }

  function handleLevelUp() {
    levelUp();
    setShowLevelUp(false);
  }

  return (
    <div style={{ minHeight: "100vh", position: "relative", overflow: "hidden" }}>
      {PARTICLES.map((p, i) => (
        <div key={i} style={{
          position: "fixed",
          left: `${10 + i * 15}%`,
          top: `${20 + (i % 3) * 25}%`,
          fontSize: 20,
          opacity: 0.08,
          animation: `float ${4 + i}s ease-in-out infinite`,
          animationDelay: `${i * 0.5}s`,
          pointerEvents: "none",
          userSelect: "none",
        }}>{p}</div>
      ))}

      <div style={{
        maxWidth: 520,
        margin: "0 auto",
        padding: "32px 16px",
        display: "flex",
        flexDirection: "column",
        gap: 20,
        alignItems: "center",
      }}>
        <div style={{ textAlign: "center" }}>
          <h1 style={{
            fontSize: 28,
            color: "#d4a017",
            textShadow: "0 0 20px rgba(212,160,23,0.5)",
            letterSpacing: 6,
            marginBottom: 6,
          }}>
            摸金大逃杀
          </h1>
          <p style={{ color: "#5a4a2a", fontSize: 12, letterSpacing: 3 }}>
            ── 摸金校尉模拟器 ──
          </p>
        </div>

        <ScoreBoard totalScore={totalScore} openCount={openCount} onReset={reset} />

        <LevelProgress
          currentLevel={currentLevel}
          currentInk={currentInk}
          levelInfo={currentResult?.level_info || null}
          levelUp={showLevelUp}
          onLevelUp={handleLevelUp}
          disabled={isOpening}
        />

        <ProfessionSelector
          professions={professions}
          selected={profession}
          onChange={setProfession}
          disabled={isOpening}
        />

        <DifficultySelector value={difficulty} onChange={setDifficulty} disabled={isOpening} />

        <CoffinBox isOpening={isOpening} onClick={handleOpen} disabled={isOpening} />

        {error && (
          <div style={{
            color: "#c0392b", background: "#7b1a1a22",
            border: "1px solid #7b1a1a", borderRadius: 8,
            padding: "10px 16px", fontSize: 13, textAlign: "center",
          }}>
            ⚠️ {error}
          </div>
        )}

        {currentResult && !isOpening && (
          <ResultPanel result={currentResult} />
        )}

        {currentResult?.profession_bonus && (
          <div style={{
            background: "rgba(212, 160, 23, 0.1)",
            border: "1px solid #d4a017",
            borderRadius: 8,
            padding: "10px 16px",
            fontSize: 13,
            textAlign: "center",
            color: "#d4a017",
            fontWeight: "bold",
          }}>
            ✨ {currentResult.profession_bonus}
          </div>
        )}

        {currentResult && currentResult.ink_earned > 0 && (
          <div style={{
            background: "rgba(46, 204, 113, 0.1)",
            border: "1px solid #2ecc71",
            borderRadius: 8,
            padding: "8px 14px",
            fontSize: 12,
            textAlign: "center",
            color: "#2ecc71",
          }}>
            🖋️ 获得墨水：+{currentResult.ink_earned}
          </div>
        )}

        <p style={{ color: "#3a2a1a", fontSize: 11, textAlign: "center", letterSpacing: 2 }}>
          发财靠运气，逃命靠本事
        </p>
      </div>
    </div>
  );
}

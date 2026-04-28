import React from "react";

interface Props {
  totalScore: number;
  openCount: number;
  onReset: () => void;
}

export default function ScoreBoard({ totalScore, openCount, onReset }: Props) {
  return (
    <div style={{
      display: "flex",
      gap: 16,
      alignItems: "center",
      justifyContent: "center",
      flexWrap: "wrap",
    }}>
      <div style={{
        background: "#12121a",
        border: "1px solid #3a2a1a",
        borderRadius: 10,
        padding: "10px 20px",
        textAlign: "center",
      }}>
        <div style={{ color: "#6a5a3a", fontSize: 11 }}>累计收获</div>
        <div style={{ color: "#d4a017", fontSize: 20, fontWeight: "bold" }}>
          ¥{totalScore.toLocaleString()}
        </div>
      </div>

      <div style={{
        background: "#12121a",
        border: "1px solid #3a2a1a",
        borderRadius: 10,
        padding: "10px 20px",
        textAlign: "center",
      }}>
        <div style={{ color: "#6a5a3a", fontSize: 11 }}>开棺次数</div>
        <div style={{ color: "#e8d5a3", fontSize: 20, fontWeight: "bold" }}>
          {openCount} 次
        </div>
      </div>

      <button
        onClick={onReset}
        style={{
          background: "transparent",
          border: "1px solid #7b1a1a",
          borderRadius: 8,
          padding: "8px 16px",
          color: "#c0392b",
          cursor: "pointer",
          fontSize: 13,
          transition: "all 0.2s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "#7b1a1a33")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
      >
        重置记录
      </button>
    </div>
  );
}

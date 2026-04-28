import React from "react";

interface Props {
  isOpening: boolean;
  onClick: () => void;
  disabled: boolean;
}

export default function CoffinBox({ isOpening, onClick, disabled }: Props) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
      <div
        onClick={disabled ? undefined : onClick}
        style={{
          width: 200,
          height: 200,
          background: "linear-gradient(135deg, #1a0a00, #3a1a00)",
          border: `3px solid ${isOpening ? "#d4a017" : "#5a3a1a"}`,
          borderRadius: 16,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          cursor: disabled ? "not-allowed" : "pointer",
          transition: "all 0.3s",
          animation: isOpening ? "pulse-glow 0.8s infinite" : "none",
          position: "relative",
          overflow: "hidden",
          userSelect: "none",
        }}
      >
        {/* 棺椁纹饰 */}
        <div style={{
          position: "absolute", top: 8, left: 8, right: 8, height: 2,
          background: "linear-gradient(90deg, transparent, #d4a017, transparent)"
        }} />
        <div style={{
          position: "absolute", bottom: 8, left: 8, right: 8, height: 2,
          background: "linear-gradient(90deg, transparent, #d4a017, transparent)"
        }} />

        <span style={{ fontSize: 64, animation: isOpening ? "spin-slow 2s linear infinite" : "none" }}>
          {isOpening ? "🌀" : "⚰️"}
        </span>
        <span style={{
          marginTop: 8,
          fontSize: 14,
          color: "#d4a017",
          animation: isOpening ? "flicker 0.5s infinite" : "none",
        }}>
          {isOpening ? "开棺中..." : "点击开棺"}
        </span>
      </div>

      {/* 摸金符 */}
      <div style={{
        fontSize: 12,
        color: "#8a6a3a",
        letterSpacing: 4,
        textAlign: "center",
      }}>
        ✦ 摸金符已激活 ✦
      </div>
    </div>
  );
}

import React from "react";

const LEVELS = [
  { value: 1, label: "普通墓穴", desc: "陷阱少，宝物一般", emoji: "🪦" },
  { value: 2, label: "王侯陵寝", desc: "陷阱中等，宝物丰厚", emoji: "🏯" },
  { value: 3, label: "帝王地宫", desc: "九死一生，宝物无价", emoji: "👑" },
];

interface Props {
  value: number;
  onChange: (v: number) => void;
  disabled: boolean;
}

export default function DifficultySelector({ value, onChange, disabled }: Props) {
  return (
    <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
      {LEVELS.map((lv) => (
        <button
          key={lv.value}
          onClick={() => onChange(lv.value)}
          disabled={disabled}
          style={{
            background: value === lv.value
              ? "linear-gradient(135deg, #3a1a00, #5a2a00)"
              : "#12121a",
            border: `2px solid ${value === lv.value ? "#d4a017" : "#3a2a1a"}`,
            borderRadius: 10,
            padding: "10px 16px",
            cursor: disabled ? "not-allowed" : "pointer",
            color: value === lv.value ? "#d4a017" : "#8a7a5a",
            transition: "all 0.2s",
            textAlign: "center",
            minWidth: 110,
          }}
        >
          <div style={{ fontSize: 22 }}>{lv.emoji}</div>
          <div style={{ fontSize: 13, fontWeight: "bold", marginTop: 4 }}>{lv.label}</div>
          <div style={{ fontSize: 10, marginTop: 2, color: "#6a5a3a" }}>{lv.desc}</div>
        </button>
      ))}
    </div>
  );
}

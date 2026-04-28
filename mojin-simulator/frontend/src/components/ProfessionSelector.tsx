import React from "react";
import type { Profession, ProfessionType } from "../types";

interface Props {
  professions: Profession[];
  selected: ProfessionType | null;
  onChange: (p: ProfessionType | null) => void;
  disabled: boolean;
}

const formatBonus = (value: number): string => {
  if (value > 0) return `+${(value * 100).toFixed(0)}%`;
  if (value < 0) return `${(value * 100).toFixed(0)}%`;
  return "0%";
};

export default function ProfessionSelector({
  professions,
  selected,
  onChange,
  disabled,
}: Props) {
  if (professions.length === 0) {
    return (
      <div style={{
        background: "#12121a",
        border: "1px solid #3a2a1a",
        borderRadius: 10,
        padding: 16,
        textAlign: "center",
        color: "#6a5a3a",
        fontSize: 12,
      }}>
        加载职业数据中...
      </div>
    );
  }

  return (
    <div style={{ width: "100%" }}>
      <div style={{
        textAlign: "center",
        marginBottom: 12,
        color: "#d4a017",
        fontSize: 14,
        fontWeight: "bold",
        letterSpacing: 2,
      }}>
        选择职业
      </div>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: 10,
      }}>
        {professions.map((prof) => (
          <button
            key={prof.id}
            onClick={() => onChange(selected === prof.id ? null : prof.id)}
            disabled={disabled}
            style={{
              background: selected === prof.id
                ? "linear-gradient(135deg, #3a1a00, #5a2a00)"
                : "#12121a",
              border: `2px solid ${selected === prof.id ? "#d4a017" : "#3a2a1a"}`,
              borderRadius: 12,
              padding: 12,
              cursor: disabled ? "not-allowed" : "pointer",
              color: "#8a7a5a",
              transition: "all 0.2s",
              textAlign: "left",
              display: "flex",
              flexDirection: "column",
              gap: 6,
            }}
          >
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 2,
            }}>
              <span style={{ fontSize: 28 }}>{prof.emoji}</span>
              <div>
                <div style={{
                  fontSize: 14,
                  fontWeight: "bold",
                  color: selected === prof.id ? "#d4a017" : "#e8d5a3",
                }}>
                  {prof.name}
                </div>
                <div style={{
                  fontSize: 10,
                  color: "#6a5a3a",
                }}>
                  {prof.description}
                </div>
              </div>
            </div>
            
            <div style={{
              display: "flex",
              gap: 8,
              fontSize: 11,
              flexWrap: "wrap",
            }}>
              <span style={{
                background: prof.survival_bonus >= 0 ? "rgba(46, 204, 113, 0.1)" : "rgba(231, 76, 60, 0.1)",
                color: prof.survival_bonus >= 0 ? "#2ecc71" : "#e74c3c",
                padding: "2px 6px",
                borderRadius: 4,
              }}>
                生存 {formatBonus(prof.survival_bonus)}
              </span>
              <span style={{
                background: prof.luck_bonus >= 0 ? "rgba(46, 204, 113, 0.1)" : "rgba(231, 76, 60, 0.1)",
                color: prof.luck_bonus >= 0 ? "#2ecc71" : "#e74c3c",
                padding: "2px 6px",
                borderRadius: 4,
              }}>
                运气 {formatBonus(prof.luck_bonus)}
              </span>
            </div>

            <div style={{
              fontSize: 10,
              color: "#8a6a3a",
              borderTop: "1px solid #2a1a0a",
              paddingTop: 6,
              marginTop: 2,
            }}>
              <span style={{ color: "#d4a017", fontWeight: "bold" }}>
                {prof.special_ability}
              </span>
              ：{prof.ability_description}
            </div>
          </button>
        ))}
      </div>
      
      {!selected && (
        <div style={{
          textAlign: "center",
          marginTop: 10,
          fontSize: 11,
          color: "#6a5a3a",
        }}>
          提示：未选择职业将使用默认属性
        </div>
      )}
    </div>
  );
}

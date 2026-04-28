import React from "react";
import type { OpenResult, ItemRarity } from "../types";

const RARITY_COLORS: Record<ItemRarity, string> = {
  common: "#aaa",
  rare: "#4a9eff",
  epic: "#a855f7",
  legendary: "#f59e0b",
};

const RARITY_LABELS: Record<ItemRarity, string> = {
  common: "普通",
  rare: "稀有",
  epic: "史诗",
  legendary: "传说",
};

const TRAP_EMOJIS: Record<string, string> = {
  none: "",
  collapse: "💥",
  poison_gas: "☠️",
  guardian: "⚔️",
  curse: "🔮",
};

interface Props {
  result: OpenResult;
}

export default function ResultPanel({ result }: Props) {
  return (
    <div style={{
      background: "#12121a",
      border: `1px solid ${result.survival ? "#3a2a1a" : "#7b1a1a"}`,
      borderRadius: 12,
      padding: 20,
      animation: "fadeInUp 0.4s ease",
      maxWidth: 400,
      width: "100%",
    }}>
      {/* 故事叙述 */}
      <p style={{ color: "#8a7a5a", fontSize: 13, marginBottom: 12, fontStyle: "italic" }}>
        {result.story}
      </p>

      {/* 陷阱信息 */}
      {result.trap !== "none" && (
        <div style={{
          background: result.survival ? "rgba(180,100,0,0.15)" : "rgba(180,0,0,0.2)",
          border: `1px solid ${result.survival ? "#8a4a00" : "#7b1a1a"}`,
          borderRadius: 8,
          padding: "10px 14px",
          marginBottom: 12,
          fontSize: 13,
        }}>
          <span style={{ marginRight: 6 }}>{TRAP_EMOJIS[result.trap]}</span>
          {result.trap_message}
        </div>
      )}

      {/* 生死判定 */}
      <div style={{
        textAlign: "center",
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 14,
        color: result.survival ? "#d4a017" : "#c0392b",
        textShadow: `0 0 20px ${result.survival ? "#d4a017" : "#c0392b"}`,
      }}>
        {result.survival ? "✅ 成功逃脱！" : "💀 命丧黄泉"}
      </div>

      {/* 物品列表 */}
      {result.items.length > 0 ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {result.items.map((item, i) => (
            <div key={i} style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              background: "#1a1a24",
              borderRadius: 8,
              padding: "8px 12px",
              border: `1px solid ${RARITY_COLORS[item.rarity]}44`,
            }}>
              <span style={{ fontSize: 24 }}>{item.emoji}</span>
              <div style={{ flex: 1 }}>
                <div style={{ color: RARITY_COLORS[item.rarity], fontSize: 14, fontWeight: "bold" }}>
                  {item.name}
                  <span style={{
                    marginLeft: 6, fontSize: 10,
                    background: `${RARITY_COLORS[item.rarity]}22`,
                    border: `1px solid ${RARITY_COLORS[item.rarity]}`,
                    borderRadius: 4, padding: "1px 5px",
                  }}>
                    {RARITY_LABELS[item.rarity]}
                  </span>
                </div>
                <div style={{ color: "#6a5a3a", fontSize: 11 }}>{item.description}</div>
              </div>
              <div style={{ color: "#d4a017", fontSize: 13, whiteSpace: "nowrap" }}>
                ¥{item.value.toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ textAlign: "center", color: "#5a4a2a", padding: 16 }}>
          空手而归...
        </div>
      )}

      {/* 本次得分 */}
      {result.score > 0 && (
        <div style={{
          marginTop: 14, textAlign: "right",
          color: "#d4a017", fontSize: 16,
          borderTop: "1px solid #2a1a0a", paddingTop: 10,
        }}>
          本次收获：<strong>¥{result.score.toLocaleString()}</strong>
        </div>
      )}
    </div>
  );
}

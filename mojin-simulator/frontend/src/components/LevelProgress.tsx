import React from "react";
import type { LevelState } from "../types";

interface Props {
  currentLevel: number;
  currentInk: number;
  levelInfo: LevelState | null;
  levelUp: boolean;
  onLevelUp: () => void;
  disabled: boolean;
}

export default function LevelProgress({
  currentLevel,
  currentInk,
  levelInfo,
  levelUp,
  onLevelUp,
  disabled,
}: Props) {
  const inkRequired = levelInfo?.ink_required ?? currentLevel * 100;
  const inkProgress = Math.min(100, (currentInk / inkRequired) * 100);
  const isRewardLevel = levelInfo?.level_type === "reward";
  const rewardMultiplier = levelInfo?.reward_multiplier ?? 1;

  return (
    <div style={{ width: "100%" }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 8,
      }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}>
          <span style={{
            fontSize: 20,
          }}>
            {isRewardLevel ? "🎁" : "🏛️"}
          </span>
          <div>
            <div style={{
              color: "#d4a017",
              fontSize: 14,
              fontWeight: "bold",
            }}>
              第 {currentLevel} 关
            </div>
            <div style={{
              color: "#6a5a3a",
              fontSize: 11,
            }}>
              {levelInfo?.description || "未知古墓"}
            </div>
          </div>
        </div>

        {isRewardLevel && (
          <div style={{
            background: "rgba(212, 160, 23, 0.15)",
            border: "1px solid #d4a017",
            borderRadius: 8,
            padding: "4px 10px",
            color: "#d4a017",
            fontSize: 12,
            fontWeight: "bold",
          }}>
            💰 奖励关卡 x{rewardMultiplier}
          </div>
        )}
      </div>

      <div style={{
        background: "#12121a",
        border: "1px solid #3a2a1a",
        borderRadius: 10,
        padding: 12,
      }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 8,
        }}>
          <span style={{
            color: "#8a7a5a",
            fontSize: 12,
          }}>
            🖋️ 墨水进度
          </span>
          <span style={{
            color: "#d4a017",
            fontSize: 12,
            fontWeight: "bold",
          }}>
            {currentInk} / {inkRequired}
          </span>
        </div>

        <div style={{
          width: "100%",
          height: 12,
          background: "#1a1a24",
          borderRadius: 6,
          overflow: "hidden",
          position: "relative",
        }}>
          <div style={{
            width: `${inkProgress}%`,
            height: "100%",
            background: inkProgress >= 100
              ? "linear-gradient(90deg, #2ecc71, #27ae60)"
              : "linear-gradient(90deg, #d4a017, #b8860b)",
            borderRadius: 6,
            transition: "width 0.3s ease",
          }} />
        </div>

        {inkProgress >= 100 && (
          <div style={{
            marginTop: 10,
            display: "flex",
            justifyContent: "center",
          }}>
            <button
              onClick={onLevelUp}
              disabled={disabled}
              style={{
                background: "linear-gradient(135deg, #2ecc71, #27ae60)",
                border: "none",
                borderRadius: 8,
                padding: "8px 20px",
                color: "white",
                fontSize: 13,
                fontWeight: "bold",
                cursor: disabled ? "not-allowed" : "pointer",
                transition: "all 0.2s",
                boxShadow: "0 0 15px rgba(46, 204, 113, 0.4)",
              }}
            >
              ⬆️ 进入下一关
            </button>
          </div>
        )}

        {levelUp && inkProgress >= 100 && (
          <div style={{
            marginTop: 8,
            textAlign: "center",
            color: "#2ecc71",
            fontSize: 12,
            fontWeight: "bold",
          }}>
            ✨ 恭喜升级！准备挑战更高难度！
          </div>
        )}
      </div>

      <div style={{
        marginTop: 10,
        display: "flex",
        justifyContent: "space-between",
        fontSize: 10,
        color: "#6a5a3a",
      }}>
        <span>提示：每5关会出现奖励关卡</span>
        <span>难度等级：{levelInfo?.base_difficulty ?? 1}</span>
      </div>
    </div>
  );
}

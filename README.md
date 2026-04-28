# 🏺 摸金大逃杀模拟器

一个基于多技术栈的摸金校尉主题游戏模拟器，模拟古墓探险开棺的刺激体验。

## 🎮 游戏特色

- **三种难度**：普通墓穴、王侯陵寝、帝王地宫
- **随机陷阱**：坍塌、毒气、守卫、诅咒
- **稀有度系统**：普通、稀有、史诗、传说四个等级
- **生死判定**：触发陷阱后有概率逃生
- **实时计分**：累计收获和开棺次数统计

## 🛠️ 技术栈

### 前端
- React 18 + TypeScript
- Vite 5
- Zustand (状态管理)
- 原生 CSS 动画

### 后端
- Python 3.12
- FastAPI
- WebSocket 支持
- Pydantic 数据验证

### 容器化
- Docker
- Docker Compose

## 🚀 快速开始

### 使用 Docker Compose（推荐）

```bash
# 启动所有服务
docker-compose up --build

# 访问游戏
# 前端: http://localhost:5173
# 后端 API: http://localhost:8000
```

### 手动启动

#### 后端
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

#### 前端
```bash
cd frontend
npm install
npm run dev
```

## 📖 游戏规则

1. 选择墓穴难度（难度越高，陷阱越多，但宝物也越珍贵）
2. 点击棺椁开始摸金
3. 可能触发陷阱：
   - 💥 墓室坍塌
   - ☠️ 毒气弥漫
   - ⚔️ 守卫复活
   - 🔮 古老诅咒
4. 触发陷阱后有概率逃生
5. 成功逃脱可获得宝物和分数

## 🎯 物品稀有度

- **普通** (灰色)：铜钱、陶俑、铜镜
- **稀有** (蓝色)：玉环、青铜剑、珍珠项链
- **史诗** (紫色)：黄金面具、帛书
- **传说** (金色)：龙纹玉玺、金棺椁碎片

## 📡 API 接口

### POST /open
开启棺椁

请求体：
```json
{
  "difficulty": 1  // 1-3
}
```

响应：
```json
{
  "success": true,
  "trap": "none",
  "trap_message": "风平浪静，墓室安然无恙",
  "items": [...],
  "score": 1200,
  "survival": true,
  "story": "你点燃摸金符，借着烛光缓缓推开棺椁……"
}
```

### WebSocket /ws/open
实时开棺体验（可选）

## 🎨 界面预览

- 古墓风格暗色主题
- 金色点缀和发光效果
- 流畅的动画过渡
- 响应式设计

## 📝 开发说明

### 项目结构
```
mojin-simulator/
├── backend/              # Python FastAPI 后端
│   ├── game/
│   │   └── engine.py    # 游戏逻辑引擎
│   ├── main.py          # API 入口
│   └── Dockerfile
├── frontend/            # React 前端
│   ├── src/
│   │   ├── components/  # UI 组件
│   │   ├── store.ts     # Zustand 状态
│   │   └── App.tsx
│   └── Dockerfile
└── docker-compose.yml   # 容器编排
```

### 扩展建议

- 添加更多物品和陷阱类型
- 实现排行榜系统
- 增加音效和背景音乐
- 添加成就系统
- 支持多人对战模式

## 📄 许可证

MIT License

---

**摸金校尉口诀**：人点烛，鬼吹灯，发财靠运气，逃命靠本事！

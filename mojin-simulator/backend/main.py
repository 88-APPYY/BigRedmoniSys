import os
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from game.engine import simulate_open, ITEMS_POOL

app = FastAPI(title="摸金大逃杀模拟器 API")

cors_origin = os.getenv("CORS_ORIGIN", "http://localhost:5173")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[cors_origin, "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class OpenRequest(BaseModel):
    difficulty: int = 1  # 1-3

@app.get("/")
def root():
    return {"message": "摸金大逃杀模拟器后端运行中 🏺"}

@app.get("/items")
def get_items():
    return ITEMS_POOL

@app.post("/open")
def open_coffin(req: OpenRequest):
    difficulty = max(1, min(3, req.difficulty))
    result = simulate_open(difficulty)
    return result

# WebSocket 实时开棺体验
@app.websocket("/ws/open")
async def ws_open(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            data = await websocket.receive_json()
            difficulty = int(data.get("difficulty", 1))
            difficulty = max(1, min(3, difficulty))
            result = simulate_open(difficulty)
            await websocket.send_json(result.model_dump())
    except WebSocketDisconnect:
        pass

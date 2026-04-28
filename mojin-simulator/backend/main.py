import os
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
from game.engine import (
    simulate_open, 
    ITEMS_POOL, 
    PROFESSIONS, 
    ProfessionType,
    calculate_level_state,
)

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
    difficulty: int = 1
    profession: Optional[str] = None
    current_level: int = 1
    current_ink: int = 0

class LevelInfoRequest(BaseModel):
    level: int
    current_ink: int = 0

@app.get("/")
def root():
    return {"message": "摸金大逃杀模拟器后端运行中 🏺"}

@app.get("/items")
def get_items():
    return ITEMS_POOL

@app.get("/professions")
def get_professions():
    return PROFESSIONS

@app.post("/level-info")
def get_level_info(req: LevelInfoRequest):
    return calculate_level_state(req.level, req.current_ink)

@app.post("/open")
def open_coffin(req: OpenRequest):
    difficulty = max(1, min(3, req.difficulty))
    profession_type = None
    if req.profession:
        try:
            profession_type = ProfessionType(req.profession)
        except ValueError:
            profession_type = None
    
    result = simulate_open(
        difficulty=difficulty,
        profession_type=profession_type,
        current_level=req.current_level,
        current_ink=req.current_ink,
    )
    return result

@app.websocket("/ws/open")
async def ws_open(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            data = await websocket.receive_json()
            difficulty = int(data.get("difficulty", 1))
            difficulty = max(1, min(3, difficulty))
            
            profession_type = None
            if data.get("profession"):
                try:
                    profession_type = ProfessionType(data.get("profession"))
                except ValueError:
                    profession_type = None
            
            current_level = int(data.get("current_level", 1))
            current_ink = int(data.get("current_ink", 0))
            
            result = simulate_open(
                difficulty=difficulty,
                profession_type=profession_type,
                current_level=current_level,
                current_ink=current_ink,
            )
            await websocket.send_json(result.model_dump())
    except WebSocketDisconnect:
        pass

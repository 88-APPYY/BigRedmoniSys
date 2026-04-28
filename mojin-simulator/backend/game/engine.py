import random
from enum import Enum
from typing import Optional
from pydantic import BaseModel

class ItemRarity(str, Enum):
    COMMON = "common"
    RARE = "rare"
    EPIC = "epic"
    LEGENDARY = "legendary"

class Item(BaseModel):
    id: str
    name: str
    rarity: ItemRarity
    value: int
    description: str
    emoji: str

class TrapType(str, Enum):
    NONE = "none"
    COLLAPSE = "collapse"
    POISON_GAS = "poison_gas"
    GUARDIAN = "guardian"
    CURSE = "curse"

class OpenResult(BaseModel):
    success: bool
    trap: TrapType
    trap_message: str
    items: list[Item]
    score: int
    survival: bool
    story: str

# 物品库
ITEMS_POOL: list[Item] = [
    Item(id="bronze_coin", name="汉代铜钱", rarity=ItemRarity.COMMON, value=100, description="普通汉代铜钱，市场上随处可见", emoji="🪙"),
    Item(id="jade_ring", name="玉环", rarity=ItemRarity.RARE, value=800, description="温润如玉，品相完好", emoji="💍"),
    Item(id="gold_mask", name="黄金面具", rarity=ItemRarity.EPIC, value=5000, description="古墓主人生前所戴，工艺精湛", emoji="🎭"),
    Item(id="dragon_seal", name="龙纹玉玺", rarity=ItemRarity.LEGENDARY, value=50000, description="传说中的镇墓之宝，价值连城", emoji="🐉"),
    Item(id="bronze_sword", name="青铜剑", rarity=ItemRarity.RARE, value=1200, description="锋利依旧，历经千年", emoji="⚔️"),
    Item(id="silk_scroll", name="帛书", rarity=ItemRarity.EPIC, value=8000, description="记载失传秘术的古代帛书", emoji="📜"),
    Item(id="pottery", name="陶俑", rarity=ItemRarity.COMMON, value=200, description="陪葬陶俑，造型古朴", emoji="🏺"),
    Item(id="pearl_necklace", name="珍珠项链", rarity=ItemRarity.RARE, value=2000, description="南海珍珠串成，光泽依旧", emoji="📿"),
    Item(id="golden_coffin", name="金棺椁碎片", rarity=ItemRarity.LEGENDARY, value=30000, description="极为罕见的金棺残片", emoji="⚰️"),
    Item(id="bronze_mirror", name="铜镜", rarity=ItemRarity.COMMON, value=300, description="古代铜镜，背面有精美纹饰", emoji="🪞"),
]

TRAP_MESSAGES = {
    TrapType.NONE: "风平浪静，墓室安然无恙",
    TrapType.COLLAPSE: "轰隆！墓室顶部突然坍塌，碎石四飞！",
    TrapType.POISON_GAS: "嘶——一股刺鼻的毒气从棺椁缝隙中涌出！",
    TrapType.GUARDIAN: "哗啦！四周的兵马俑突然活了过来，向你冲来！",
    TrapType.CURSE: "诡异的红光笼罩全身，古老的诅咒被触发了！",
}

STORIES = [
    "你点燃摸金符，借着烛光缓缓推开棺椁……",
    "黑暗中，你的手触碰到了冰凉的棺盖，深吸一口气……",
    "摸金校尉的传承在你手中，今夜，你将揭开这座千年古墓的秘密……",
    "棺椁上的封印在你的摸金符下缓缓松动，历史的气息扑面而来……",
    "你在东南角点上蜡烛，按照寻龙诀的指引，开始摸金……",
]

def simulate_open(difficulty: int = 1) -> OpenResult:
    """
    模拟开棺
    difficulty: 1-3，越高陷阱概率越大，但宝物也越丰厚
    """
    # 陷阱概率随难度增加
    trap_chance = 0.15 * difficulty
    trap_triggered = random.random() < trap_chance

    trap = TrapType.NONE
    survival = True

    if trap_triggered:
        trap = random.choice([t for t in TrapType if t != TrapType.NONE])
        # 生存概率
        survival_chance = max(0.3, 0.85 - difficulty * 0.15)
        survival = random.random() < survival_chance

    # 根据难度决定物品数量和稀有度权重
    item_count = random.randint(1, 2 + difficulty)
    rarity_weights = {
        1: [0.60, 0.28, 0.10, 0.02],
        2: [0.45, 0.32, 0.18, 0.05],
        3: [0.30, 0.35, 0.25, 0.10],
    }
    weights = rarity_weights.get(difficulty, rarity_weights[1])

    rarities = [ItemRarity.COMMON, ItemRarity.RARE, ItemRarity.EPIC, ItemRarity.LEGENDARY]

    found_items: list[Item] = []
    if survival or not trap_triggered:
        for _ in range(item_count):
            chosen_rarity = random.choices(rarities, weights=weights, k=1)[0]
            pool = [i for i in ITEMS_POOL if i.rarity == chosen_rarity]
            if pool:
                found_items.append(random.choice(pool))

    score = sum(i.value for i in found_items)
    if not survival:
        score = 0

    return OpenResult(
        success=survival and len(found_items) > 0,
        trap=trap,
        trap_message=TRAP_MESSAGES[trap],
        items=found_items,
        score=score,
        survival=survival,
        story=random.choice(STORIES),
    )

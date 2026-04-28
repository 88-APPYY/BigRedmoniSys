import random
from enum import Enum
from typing import Optional
from pydantic import BaseModel

class ProfessionType(str, Enum):
    MOJIN = "mojin"
    FAQIU = "faqiu"
    BANSHAN = "banshan"
    XIELING = "xieling"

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

class Profession(BaseModel):
    id: ProfessionType
    name: str
    description: str
    emoji: str
    survival_bonus: float
    luck_bonus: float
    special_ability: str
    ability_description: str

PROFESSIONS: list[Profession] = [
    Profession(
        id=ProfessionType.MOJIN,
        name="摸金校尉",
        description="精通寻龙诀，擅长辨别古墓位置和机关",
        emoji="🗡️",
        survival_bonus=0.10,
        luck_bonus=0.05,
        special_ability="寻龙诀",
        ability_description="陷阱触发时，有30%概率完全规避陷阱",
    ),
    Profession(
        id=ProfessionType.FAQIU,
        name="发丘中郎将",
        description="官盗出身，有发丘印护身，正气凛然",
        emoji="🏛️",
        survival_bonus=0.15,
        luck_bonus=0.00,
        special_ability="发丘印",
        ability_description="诅咒类陷阱伤害减半，生存概率+15%",
    ),
    Profession(
        id=ProfessionType.BANSHAN,
        name="搬山道人",
        description="使用搬山分甲术，擅长破解机关，身手敏捷",
        emoji="☯️",
        survival_bonus=0.05,
        luck_bonus=0.10,
        special_ability="分甲术",
        ability_description="获得稀有物品概率提升10%，高价值物品更容易出现",
    ),
    Profession(
        id=ProfessionType.XIELING,
        name="卸岭力士",
        description="力大无穷，擅长破坏，人多势众",
        emoji="💪",
        survival_bonus=0.20,
        luck_bonus=-0.05,
        special_ability="力破千军",
        ability_description="陷阱伤害大幅降低，但物品稀有度略降，收获更稳定",
    ),
]

class LevelType(str, Enum):
    NORMAL = "normal"
    REWARD = "reward"

class LevelState(BaseModel):
    level: int
    level_type: LevelType
    base_difficulty: int
    reward_multiplier: float
    description: str
    ink_required: int
    ink_current: int

class OpenResult(BaseModel):
    success: bool
    trap: TrapType
    trap_message: str
    items: list[Item]
    score: int
    survival: bool
    story: str
    profession_bonus: Optional[str] = None
    level_info: Optional[LevelState] = None
    ink_earned: int = 0
    level_up: bool = False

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

LEVEL_DESCRIPTIONS = {
    1: "战国古墓 - 初探",
    2: "战国古墓 - 深入",
    3: "汉代王陵 - 外围",
    4: "汉代王陵 - 主室",
    5: "唐代地宫 - 入口",
    6: "唐代地宫 - 甬道",
    7: "宋代皇陵 - 外围",
    8: "宋代皇陵 - 地宫",
    9: "明代帝陵 - 神道",
    10: "明代帝陵 - 玄宫",
}

def get_level_description(level: int) -> str:
    return LEVEL_DESCRIPTIONS.get(level, f"未知古墓 - 第{level}层")

def get_profession(profession_type: ProfessionType) -> Optional[Profession]:
    for p in PROFESSIONS:
        if p.id == profession_type:
            return p
    return None

def calculate_level_state(level: int, ink_current: int) -> LevelState:
    base_level = min(level, 10)
    ink_required = base_level * 100
    level_type = LevelType.NORMAL
    reward_multiplier = 1.0
    
    if level % 5 == 0 and level > 0:
        level_type = LevelType.REWARD
        reward_multiplier = 2.0
        ink_required = int(ink_required * 0.7)
    
    base_difficulty = min(3, (base_level + 1) // 2)
    
    return LevelState(
        level=level,
        level_type=level_type,
        base_difficulty=base_difficulty,
        reward_multiplier=reward_multiplier,
        description=get_level_description(level),
        ink_required=ink_required,
        ink_current=ink_current,
    )

def calculate_ink_earned(survival: bool, score: int, level: int, level_type: LevelType) -> int:
    if not survival:
        return 0
    
    base_ink = 10 + (score // 100)
    level_bonus = level * 2
    
    if level_type == LevelType.REWARD:
        base_ink = int(base_ink * 1.5)
    
    return base_ink + level_bonus

def apply_profession_rarity_weights(
    base_weights: list[float],
    luck_bonus: float
) -> list[float]:
    if luck_bonus == 0:
        return base_weights
    
    common, rare, epic, legendary = base_weights
    
    if luck_bonus > 0:
        shift = luck_bonus * 0.5
        common = max(0.10, common - shift)
        rare = rare + shift * 0.4
        epic = epic + shift * 0.35
        legendary = legendary + shift * 0.25
    else:
        shift = abs(luck_bonus) * 0.5
        common = min(0.80, common + shift)
        rare = max(0.10, rare - shift * 0.4)
        epic = max(0.05, epic - shift * 0.35)
        legendary = max(0.01, legendary - shift * 0.25)
    
    total = common + rare + epic + legendary
    return [common/total, rare/total, epic/total, legendary/total]

def simulate_open(
    difficulty: int = 1,
    profession_type: Optional[ProfessionType] = None,
    current_level: int = 1,
    current_ink: int = 0,
) -> OpenResult:
    """
    模拟开棺
    difficulty: 1-3，越高陷阱概率越大，但宝物也越丰厚
    profession_type: 职业类型，影响生存和运气
    current_level: 当前关卡
    current_ink: 当前墨水值
    """
    profession = get_profession(profession_type) if profession_type else None
    level_state = calculate_level_state(current_level, current_ink)
    
    effective_difficulty = max(1, min(3, difficulty + (level_state.base_difficulty - 1)))
    
    trap_chance = 0.15 * effective_difficulty
    trap_triggered = random.random() < trap_chance
    
    trap = TrapType.NONE
    survival = True
    profession_bonus = None
    
    if trap_triggered and profession:
        if profession.id == ProfessionType.MOJIN:
            if random.random() < 0.30:
                trap_triggered = False
                profession_bonus = "寻龙诀发动！成功规避了陷阱！"
    
    if trap_triggered:
        trap = random.choice([t for t in TrapType if t != TrapType.NONE])
        
        base_survival_chance = max(0.3, 0.85 - effective_difficulty * 0.15)
        
        if profession:
            survival_bonus = profession.survival_bonus
            
            if profession.id == ProfessionType.FAQIU and trap == TrapType.CURSE:
                survival_bonus += 0.10
                profession_bonus = "发丘印护身！诅咒伤害减半！"
            
            base_survival_chance = min(0.95, base_survival_chance + survival_bonus)
        
        survival = random.random() < base_survival_chance
    
    item_count = random.randint(1, 2 + effective_difficulty)
    
    if level_state.level_type == LevelType.REWARD:
        item_count = random.randint(2, 4 + effective_difficulty)
    
    rarity_weights = {
        1: [0.60, 0.28, 0.10, 0.02],
        2: [0.45, 0.32, 0.18, 0.05],
        3: [0.30, 0.35, 0.25, 0.10],
    }
    base_weights = rarity_weights.get(effective_difficulty, rarity_weights[1])
    
    if profession:
        base_weights = apply_profession_rarity_weights(base_weights, profession.luck_bonus)
        if profession.id == ProfessionType.BANSHAN and profession.luck_bonus > 0:
            profession_bonus = "分甲术生效！稀有物品概率提升！"
    
    rarities = [ItemRarity.COMMON, ItemRarity.RARE, ItemRarity.EPIC, ItemRarity.LEGENDARY]
    
    found_items: list[Item] = []
    if survival or not trap_triggered:
        for _ in range(item_count):
            chosen_rarity = random.choices(rarities, weights=base_weights, k=1)[0]
            pool = [i for i in ITEMS_POOL if i.rarity == chosen_rarity]
            if pool:
                found_items.append(random.choice(pool))
    
    score = sum(i.value for i in found_items)
    if level_state.level_type == LevelType.REWARD:
        score = int(score * level_state.reward_multiplier)
    
    if not survival:
        score = 0
    
    ink_earned = calculate_ink_earned(survival, score, current_level, level_state.level_type)
    new_ink = current_ink + ink_earned
    level_up = new_ink >= level_state.ink_required
    
    return OpenResult(
        success=survival and len(found_items) > 0,
        trap=trap,
        trap_message=TRAP_MESSAGES[trap],
        items=found_items,
        score=score,
        survival=survival,
        story=random.choice(STORIES),
        profession_bonus=profession_bonus,
        level_info=level_state,
        ink_earned=ink_earned,
        level_up=level_up,
    )

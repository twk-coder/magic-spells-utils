/**
 * 🧙‍♂️ Magic Spells - 魔法咒语工具库
 * 让你的代码充满魔法！✨
 */

// 魔法元素库
const MAGIC_ELEMENTS = {
  colors: ["🔴", "🟠", "🟡", "🟢", "🔵", "🟣", "🟤", "⚫", "⚪"],
  emojis: ["✨", "🌟", "💫", "⭐", "🌈", "🦄", "🎭", "🎪", "🎨", "🎯"],
  spells: [
    "Abracadabra",
    "Hocus Pocus",
    "Sim Sala Bim",
    "Bibbidi Bobbidi Boo",
    "Expelliarmus",
    "Wingardium Leviosa",
  ],
  magicalWords: [
    "enchanted",
    "mystical",
    "magical",
    "spellbinding",
    "bewitching",
    "enchanting",
    "mysterious",
    "fantastic",
  ],
  creatures: [
    "dragon",
    "unicorn",
    "phoenix",
    "fairy",
    "wizard",
    "witch",
    "elf",
    "gnome",
    "troll",
    "goblin",
  ],
  potions: [
    "love potion",
    "strength elixir",
    "wisdom brew",
    "speed serum",
    "luck tonic",
    "dream potion",
  ],
};

/**
 * 🎨 生成彩虹文本
 * @param {string} text 要装饰的文本
 * @param {string} style 样式 ('rainbow', 'sparkle', 'magic')
 * @returns {string} 装饰后的文本
 */
function rainbowText(text, style = "rainbow") {
  const colors = {
    rainbow: ["🔴", "🟠", "🟡", "🟢", "🔵", "🟣"],
    sparkle: ["✨", "🌟", "💫", "⭐"],
    magic: ["🦄", "🌈", "🎭", "🎪"],
  };

  const selectedColors = colors[style] || colors.rainbow;
  return (
    text
      .split("")
      .map((char, index) => {
        if (char === " ") return char;
        return selectedColors[index % selectedColors.length] + char;
      })
      .join("") + "✨"
  );
}

/**
 * 🧪 生成魔法药水配方
 * @param {number} ingredients 配料数量 (默认3-5个)
 * @returns {string} 魔法药水配方
 */
function createPotion(ingredients = Math.floor(Math.random() * 3) + 3) {
  const allIngredients = [
    "dragon scales",
    "unicorn tears",
    "phoenix feathers",
    "fairy dust",
    "moonlight",
    "starlight",
    "rainbow essence",
    "thunderbolt",
    "crystal shards",
    "magic mushrooms",
    "enchanted roses",
    "golden apples",
  ];

  const selectedIngredients = [];
  for (let i = 0; i < ingredients; i++) {
    const ingredient =
      allIngredients[Math.floor(Math.random() * allIngredients.length)];
    if (!selectedIngredients.includes(ingredient)) {
      selectedIngredients.push(ingredient);
    }
  }

  const potionName =
    MAGIC_ELEMENTS.potions[
      Math.floor(Math.random() * MAGIC_ELEMENTS.potions.length)
    ];
  const creature =
    MAGIC_ELEMENTS.creatures[
      Math.floor(Math.random() * MAGIC_ELEMENTS.creatures.length)
    ];

  return `🧪 ${potionName.toUpperCase()} 🧪
Ingredients: ${selectedIngredients.join(", ")}
Brewed by: ${creature} 🧙‍♂️
Effect: ${
    MAGIC_ELEMENTS.magicalWords[
      Math.floor(Math.random() * MAGIC_ELEMENTS.magicalWords.length)
    ]
  } powers! ✨`;
}

/**
 * 🎭 生成魔法咒语
 * @param {string} purpose 咒语用途 ('heal', 'protect', 'transform', 'summon')
 * @returns {string} 魔法咒语
 */
function castSpell(purpose = "general") {
  const spells = {
    heal: ["Healicus Maximus", "Sanctus Curatio", "Vita Restorata"],
    protect: ["Protego Totalum", "Shieldius Maximus", "Guardian Spirit"],
    transform: ["Morphus Changeus", "Transfiguratus", "Shape Shift"],
    summon: ["Evocatus Spiritus", "Summonus Creatura", "Call Forth"],
    general: MAGIC_ELEMENTS.spells,
  };

  const selectedSpells = spells[purpose] || spells.general;
  const spell =
    selectedSpells[Math.floor(Math.random() * selectedSpells.length)];
  const emoji =
    MAGIC_ELEMENTS.emojis[
      Math.floor(Math.random() * MAGIC_ELEMENTS.emojis.length)
    ];

  return `${emoji} ${spell.toUpperCase()} ${emoji}\n*Waves magic wand* ✨`;
}

/**
 * 🦄 生成魔法生物
 * @returns {object} 魔法生物信息
 */
function summonCreature() {
  const creature =
    MAGIC_ELEMENTS.creatures[
      Math.floor(Math.random() * MAGIC_ELEMENTS.creatures.length)
    ];
  const adjectives = [
    "ancient",
    "mystical",
    "powerful",
    "gentle",
    "wise",
    "playful",
    "majestic",
  ];
  const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
  const emoji =
    MAGIC_ELEMENTS.emojis[
      Math.floor(Math.random() * MAGIC_ELEMENTS.emojis.length)
    ];

  return {
    name: `${adjective} ${creature}`,
    emoji: emoji,
    power:
      MAGIC_ELEMENTS.magicalWords[
        Math.floor(Math.random() * MAGIC_ELEMENTS.magicalWords.length)
      ],
    greeting: `Greetings! I am a ${adjective} ${creature}! ${emoji} My power is ${
      MAGIC_ELEMENTS.magicalWords[
        Math.floor(Math.random() * MAGIC_ELEMENTS.magicalWords.length)
      ]
    }!`,
  };
}

/**
 * 🌟 生成魔法进度条
 * @param {number} progress 进度 (0-100)
 * @param {string} label 标签
 * @returns {string} 魔法进度条
 */
function magicProgress(progress, label = "Magic Loading") {
  const filled = Math.floor(progress / 10);
  const empty = 10 - filled;

  const progressBar = "🟩".repeat(filled) + "⬜".repeat(empty);
  const sparkle = progress === 100 ? "✨" : "🌟";

  return `${sparkle} ${label}: [${progressBar}] ${progress}% ${sparkle}`;
}

/**
 * 🎪 生成魔法笑话
 * @returns {string} 魔法笑话
 */
function magicJoke() {
  const jokes = [
    "Why don't wizards ever get cold? Because they have dragon breath! 🔥",
    "What do you call a wizard who can't spell? A typo! 📝",
    "Why did the unicorn go to therapy? It had too many horn-amental issues! 🦄",
    "What's a witch's favorite type of music? Spell music! 🎵",
    "Why don't dragons ever win at poker? Because they always breathe fire when they have a good hand! 🃏",
    "What do you call a magical dog? A labracadabrador! 🐕",
    "Why did the fairy go to the doctor? She had a little bit of the pixie! 🧚‍♀️",
    "What's a wizard's favorite type of tea? Chai-romancy! ☕",
  ];

  return jokes[Math.floor(Math.random() * jokes.length)];
}

/**
 * 🎨 生成魔法用户名
 * @param {string} baseName 基础名称
 * @returns {string} 魔法用户名
 */
function magicUsername(baseName = "") {
  const prefixes = ["Magic", "Mystic", "Enchanted", "Spellbound", "Fantasy"];
  const suffixes = ["Wizard", "Sorcerer", "Mage", "Enchanter", "Conjurer"];
  const adjectives = ["Crystal", "Star", "Moon", "Rainbow", "Golden", "Silver"];

  if (!baseName) {
    baseName =
      MAGIC_ELEMENTS.creatures[
        Math.floor(Math.random() * MAGIC_ELEMENTS.creatures.length)
      ];
  }

  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
  const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];

  const formats = [
    `${prefix}${baseName}`,
    `${baseName}The${suffix}`,
    `${adjective}${baseName}`,
    `${baseName}${suffix}`,
    `${prefix}${adjective}`,
  ];

  return formats[Math.floor(Math.random() * formats.length)];
}

/**
 * 🌈 生成魔法密码
 * @param {number} length 密码长度
 * @param {boolean} includeEmojis 是否包含emoji
 * @returns {string} 魔法密码
 */
function magicPassword(length = 12, includeEmojis = true) {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";
  const emojis = "✨🌟💫⭐🌈🦄🎭🎪🎨🎯🔮🧙‍♂️🧚‍♀️🦉🐉";

  let password = "";
  const charLength = includeEmojis ? Math.floor(length * 0.7) : length;

  for (let i = 0; i < charLength; i++) {
    if (Math.random() < 0.3) {
      password += symbols[Math.floor(Math.random() * symbols.length)];
    } else {
      password += chars[Math.floor(Math.random() * chars.length)];
    }
  }

  if (includeEmojis && length > charLength) {
    for (let i = 0; i < length - charLength; i++) {
      password += emojis[Math.floor(Math.random() * emojis.length)];
    }
  }

  return password
    .split("")
    .sort(() => Math.random() - 0.5)
    .join("");
}

/**
 * 🎲 魔法骰子
 * @param {number} sides 骰子面数
 * @param {number} count 骰子数量
 * @returns {object} 掷骰子结果
 */
function magicDice(sides = 6, count = 1) {
  const results = [];
  let total = 0;

  for (let i = 0; i < count; i++) {
    const roll = Math.floor(Math.random() * sides) + 1;
    results.push(roll);
    total += roll;
  }

  const emoji = results.every((r) => r === sides)
    ? "🎉"
    : results.every((r) => r === 1)
    ? "😱"
    : "🎲";

  return {
    rolls: results,
    total: total,
    average: Math.round((total / count) * 100) / 100,
    emoji: emoji,
    message: `${emoji} Rolled ${results.join(", ")} (Total: ${total}) ${emoji}`,
  };
}

/**
 * 🔮 魔法占卜
 * @param {string} question 问题
 * @returns {string} 占卜结果
 */
function fortuneTelling(question = "What does the future hold?") {
  const fortunes = [
    "The stars align in your favor! ✨ Great success awaits you.",
    "A mystical journey lies ahead! 🌟 Adventure calls your name.",
    "The crystal ball shows wisdom! 🔮 Knowledge will guide your path.",
    "Magic surrounds you! 🦄 Trust in your inner power.",
    "The future is bright! 🌈 Joy and happiness await.",
    "Mysterious forces are at work! 🌙 Trust the process.",
    "Your dreams will manifest! 💫 Believe in the impossible.",
    "Ancient wisdom guides you! 🧙‍♂️ Listen to your intuition.",
  ];

  const fortune = fortunes[Math.floor(Math.random() * fortunes.length)];
  return `🔮 ${question}\n\n${fortune}`;
}

/**
 * 🏰 生成魔法城堡
 * @returns {string} 魔法城堡描述
 */
function magicCastle() {
  const castleTypes = [
    "ancient fortress",
    "crystal palace",
    "floating tower",
    "enchanted mansion",
    "mystical keep",
  ];
  const locations = ["clouds", "forest", "mountains", "ocean", "volcano"];
  const features = [
    "talking portraits",
    "flying stairs",
    "magic gardens",
    "crystal windows",
    "enchanted library",
  ];

  const type = castleTypes[Math.floor(Math.random() * castleTypes.length)];
  const location = locations[Math.floor(Math.random() * locations.length)];
  const feature = features[Math.floor(Math.random() * features.length)];

  return `🏰 Welcome to the ${type}! Located in the ${location}, this magical dwelling features ${feature} and is guarded by ancient spells! ✨`;
}

/**
 * ⚡ 生成魔法能量等级
 * @param {string} name 魔法师名称
 * @returns {object} 能量等级信息
 */
function magicPowerLevel(name = "Unknown Wizard") {
  const levels = [
    "Novice",
    "Apprentice",
    "Journeyman",
    "Adept",
    "Expert",
    "Master",
    "Grandmaster",
    "Archmage",
  ];
  const elements = [
    "Fire",
    "Water",
    "Earth",
    "Air",
    "Lightning",
    "Ice",
    "Shadow",
    "Light",
  ];
  const level = levels[Math.floor(Math.random() * levels.length)];
  const element = elements[Math.floor(Math.random() * elements.length)];
  const power = Math.floor(Math.random() * 100) + 1;

  return {
    name: name,
    level: level,
    element: element,
    power: power,
    description: `${name} is a ${level} of ${element} magic with ${power}% power level! ⚡`,
  };
}

/**
 * 🎭 生成魔法面具
 * @returns {string} 魔法面具描述
 */
function magicMask() {
  const maskTypes = [
    "dragon",
    "phoenix",
    "wolf",
    "owl",
    "butterfly",
    "lion",
    "eagle",
    "snake",
  ];
  const powers = [
    "night vision",
    "shape shifting",
    "mind reading",
    "invisibility",
    "super strength",
    "flight",
    "healing",
    "elemental control",
  ];
  const material = [
    "enchanted silver",
    "crystal",
    "living wood",
    "dragon scale",
    "phoenix feather",
    "moonstone",
  ];

  const type = maskTypes[Math.floor(Math.random() * maskTypes.length)];
  const power = powers[Math.floor(Math.random() * powers.length)];
  const mat = material[Math.floor(Math.random() * material.length)];

  return `🎭 ${
    type.charAt(0).toUpperCase() + type.slice(1)
  } Mask of Power! Crafted from ${mat}, it grants the wearer ${power}! ✨`;
}

/**
 * 🌙 生成月相魔法
 * @returns {string} 月相魔法效果
 */
function moonPhaseMagic() {
  const phases = [
    "New Moon",
    "Waxing Crescent",
    "First Quarter",
    "Waxing Gibbous",
    "Full Moon",
    "Waning Gibbous",
    "Last Quarter",
    "Waning Crescent",
  ];
  const effects = [
    "enhanced healing",
    "increased intuition",
    "stronger spells",
    "better luck",
    "heightened senses",
    "dream magic",
    "shadow control",
    "new beginnings",
  ];

  const phase = phases[Math.floor(Math.random() * phases.length)];
  const effect = effects[Math.floor(Math.random() * effects.length)];

  return `🌙 The ${phase} grants ${effect}! Use this celestial energy wisely, young mage! ✨`;
}

/**
 * 🔥 生成元素魔法
 * @param {string} element 元素类型 ('fire', 'water', 'earth', 'air', 'lightning', 'ice')
 * @returns {string} 元素魔法咒语
 */
function elementMagic(element = "random") {
  const elements = {
    fire: {
      emoji: "🔥",
      spells: ["Fireball", "Flame Shield", "Dragon Breath"],
      effects: "burning and destruction",
    },
    water: {
      emoji: "💧",
      spells: ["Tidal Wave", "Healing Rain", "Ice Prison"],
      effects: "healing and flow",
    },
    earth: {
      emoji: "🌍",
      spells: ["Earthquake", "Stone Skin", "Plant Growth"],
      effects: "strength and stability",
    },
    air: {
      emoji: "💨",
      spells: ["Wind Blast", "Levitation", "Tornado"],
      effects: "speed and freedom",
    },
    lightning: {
      emoji: "⚡",
      spells: ["Lightning Bolt", "Storm Call", "Electric Shield"],
      effects: "power and energy",
    },
    ice: {
      emoji: "❄️",
      spells: ["Ice Shard", "Frozen Ground", "Blizzard"],
      effects: "control and preservation",
    },
  };

  if (element === "random") {
    const elementKeys = Object.keys(elements);
    element = elementKeys[Math.floor(Math.random() * elementKeys.length)];
  }

  const elementData = elements[element] || elements.fire;
  const spell =
    elementData.spells[Math.floor(Math.random() * elementData.spells.length)];

  return `${elementData.emoji} ${spell} - Channel the power of ${element} for ${elementData.effects}! ⚡`;
}

/**
 * 🎵 生成魔法音乐
 * @returns {object} 魔法音乐信息
 */
function magicMusic() {
  const instruments = [
    "enchanted harp",
    "crystal flute",
    "magic violin",
    "thunder drum",
    "whisper flute",
    "star guitar",
  ];
  const melodies = [
    "healing lullaby",
    "battle anthem",
    "peace harmony",
    "storm symphony",
    "dream waltz",
    "courage march",
  ];
  const effects = [
    "calms the soul",
    "boosts courage",
    "heals wounds",
    "summons spirits",
    "controls weather",
    "enchants objects",
  ];

  const instrument =
    instruments[Math.floor(Math.random() * instruments.length)];
  const melody = melodies[Math.floor(Math.random() * melodies.length)];
  const effect = effects[Math.floor(Math.random() * effects.length)];

  return {
    instrument: instrument,
    melody: melody,
    effect: effect,
    description: `🎵 Playing the ${instrument}, the ${melody} ${effect}! ✨`,
  };
}

/**
 * 🌟 生成星座魔法
 * @returns {string} 星座魔法描述
 */
function zodiacMagic() {
  const signs = [
    "Aries",
    "Taurus",
    "Gemini",
    "Cancer",
    "Leo",
    "Virgo",
    "Libra",
    "Scorpio",
    "Sagittarius",
    "Capricorn",
    "Aquarius",
    "Pisces",
  ];
  const powers = [
    "leadership",
    "stability",
    "communication",
    "intuition",
    "creativity",
    "analytical thinking",
    "balance",
    "transformation",
    "adventure",
    "ambition",
    "innovation",
    "empathy",
  ];
  const emojis = [
    "♈",
    "♉",
    "♊",
    "♋",
    "♌",
    "♍",
    "♎",
    "♏",
    "♐",
    "♑",
    "♒",
    "♓",
  ];

  const sign = signs[Math.floor(Math.random() * signs.length)];
  const power = powers[Math.floor(Math.random() * powers.length)];
  const emoji = emojis[Math.floor(Math.random() * emojis.length)];

  return `${emoji} The constellation ${sign} blesses you with enhanced ${power}! Look to the stars for guidance! ✨`;
}

/**
 * 🍀 生成幸运魔法
 * @returns {string} 幸运魔法效果
 */
function luckMagic() {
  const luckTypes = [
    "good fortune",
    "bad luck reversal",
    "chance enhancement",
    "serendipity boost",
    "opportunity magnet",
  ];
  const sources = [
    "four-leaf clover",
    "lucky horseshoe",
    "rabbit foot",
    "lucky coin",
    "magic dice",
  ];
  const duration = [
    "24 hours",
    "one week",
    "one month",
    "until next full moon",
    "permanent",
  ];

  const type = luckTypes[Math.floor(Math.random() * luckTypes.length)];
  const source = sources[Math.floor(Math.random() * sources.length)];
  const dur = duration[Math.floor(Math.random() * duration.length)];

  return `🍀 Your ${source} grants ${type} for ${dur}! Fortune favors the brave! ✨`;
}

/**
 * 🧪 生成魔法实验
 * @returns {string} 魔法实验结果
 */
function magicExperiment() {
  const experiments = [
    "potion mixing",
    "spell combination",
    "element fusion",
    "creature enhancement",
    "portal creation",
  ];
  const results = [
    "spectacular success",
    "unexpected side effects",
    "complete failure",
    "partial success",
    "wild magic surge",
  ];
  const outcomes = [
    "new spell discovered",
    "temporary powers gained",
    "reality slightly altered",
    "localized weather change",
    "animals can now speak",
  ];

  const experiment =
    experiments[Math.floor(Math.random() * experiments.length)];
  const result = results[Math.floor(Math.random() * results.length)];
  const outcome = outcomes[Math.floor(Math.random() * outcomes.length)];

  return `🧪 Your ${experiment} resulted in ${result}! Outcome: ${outcome}! ✨`;
}

/**
 * 🎨 生成魔法艺术
 * @returns {string} 魔法艺术作品
 */
function magicArt() {
  const mediums = [
    "enchanted paint",
    "crystal brush",
    "lightning pen",
    "shadow ink",
    "starlight chalk",
  ];
  const subjects = [
    "dragon portrait",
    "unicorn landscape",
    "wizard tower",
    "fairy dance",
    "phoenix rising",
  ];
  const effects = [
    "paintings come to life",
    "colors shift with mood",
    "art glows in moonlight",
    "viewers feel emotions",
    "creates portal to scene",
  ];

  const medium = mediums[Math.floor(Math.random() * mediums.length)];
  const subject = subjects[Math.floor(Math.random() * subjects.length)];
  const effect = effects[Math.floor(Math.random() * effects.length)];

  return `🎨 Using ${medium}, you create a ${subject} that ${effect}! Art is magic! ✨`;
}

/**
 * 🍯 生成魔法蜂蜜
 * @returns {string} 魔法蜂蜜效果
 */
function magicHoney() {
  const types = [
    "golden nectar",
    "crystal honey",
    "moonlight dew",
    "star syrup",
    "rainbow honey",
  ];
  const sources = [
    "enchanted beehive",
    "fairy garden",
    "dragon flowers",
    "unicorn meadow",
    "magic orchard",
  ];
  const effects = [
    "instant healing",
    "wisdom boost",
    "youth restoration",
    "language learning",
    "dream enhancement",
  ];

  const type = types[Math.floor(Math.random() * types.length)];
  const source = sources[Math.floor(Math.random() * sources.length)];
  const effect = effects[Math.floor(Math.random() * effects.length)];

  return `🍯 This ${type} from the ${source} provides ${effect}! Sweet magic! ✨`;
}

/**
 * 🌊 生成潮汐魔法
 * @returns {string} 潮汐魔法效果
 */
function tideMagic() {
  const tides = [
    "high tide",
    "low tide",
    "spring tide",
    "neap tide",
    "king tide",
  ];
  const effects = [
    "enhanced water magic",
    "revealed secrets",
    "hidden treasures",
    "stronger currents",
    "calm waters",
  ];
  const creatures = ["merfolk", "sea serpents", "dolphins", "whales", "kraken"];

  const tide = tides[Math.floor(Math.random() * tides.length)];
  const effect = effects[Math.floor(Math.random() * effects.length)];
  const creature = creatures[Math.floor(Math.random() * creatures.length)];

  return `🌊 The ${tide} brings ${effect}! The ${creature} sing their ancient songs! ✨`;
}

/**
 * 🎪 生成魔法马戏团
 * @returns {string} 魔法马戏团表演
 */
function magicCircus() {
  const performers = [
    "flying trapeze artists",
    "fire-breathing dragons",
    "dancing unicorns",
    "juggling wizards",
    "tightrope-walking fairies",
  ];
  const acts = [
    "death-defying stunts",
    "impossible feats",
    "gravity-defying moves",
    "magic tricks",
    "animal training",
  ];
  const audiences = [
    "amazed crowds",
    "enchanted children",
    "bewildered adults",
    "magical creatures",
    "royal courts",
  ];

  const performer = performers[Math.floor(Math.random() * performers.length)];
  const act = acts[Math.floor(Math.random() * acts.length)];
  const audience = audiences[Math.floor(Math.random() * audiences.length)];

  return `🎪 The ${performer} perform ${act} to ${audience}! Welcome to the greatest show on Earth and beyond! ✨`;
}

/**
 * 🌸 生成季节魔法
 * @param {string} season 季节 ('spring', 'summer', 'autumn', 'winter', 'random')
 * @returns {string} 季节魔法效果
 */
function seasonMagic(season = "random") {
  const seasons = {
    spring: {
      emoji: "🌸",
      magic: "renewal and growth",
      spells: ["Flower Bloom", "Seed Growth", "Rain Dance"],
    },
    summer: {
      emoji: "☀️",
      magic: "energy and vitality",
      spells: ["Sun Beam", "Heat Wave", "Harvest Blessing"],
    },
    autumn: {
      emoji: "🍂",
      magic: "change and harvest",
      spells: ["Leaf Fall", "Wind Gust", "Fruit Ripen"],
    },
    winter: {
      emoji: "❄️",
      magic: "rest and reflection",
      spells: ["Snow Fall", "Ice Crystal", "Silent Night"],
    },
  };

  if (season === "random") {
    const seasonKeys = Object.keys(seasons);
    season = seasonKeys[Math.floor(Math.random() * seasonKeys.length)];
  }

  const seasonData = seasons[season] || seasons.spring;
  const spell =
    seasonData.spells[Math.floor(Math.random() * seasonData.spells.length)];

  return `${seasonData.emoji} The magic of ${season} brings ${seasonData.magic}! Cast ${spell}! ✨`;
}

/**
 * 🎯 生成魔法目标
 * @param {string} goal 目标类型 ('adventure', 'knowledge', 'power', 'peace', 'love', 'random')
 * @returns {string} 魔法目标描述
 */
function magicGoal(goal = "random") {
  const goals = {
    adventure: {
      emoji: "🗺️",
      description: "seeking new horizons and exciting quests",
      reward: "treasure and experience",
    },
    knowledge: {
      emoji: "📚",
      description: "pursuing wisdom and understanding",
      reward: "ancient secrets and spells",
    },
    power: {
      emoji: "⚡",
      description: "mastering magical abilities",
      reward: "enhanced magical prowess",
    },
    peace: {
      emoji: "🕊️",
      description: "bringing harmony to the world",
      reward: "inner tranquility and balance",
    },
    love: {
      emoji: "💕",
      description: "finding true connection",
      reward: "eternal companionship and joy",
    },
  };

  if (goal === "random") {
    const goalKeys = Object.keys(goals);
    goal = goalKeys[Math.floor(Math.random() * goalKeys.length)];
  }

  const goalData = goals[goal] || goals.adventure;

  return `${goalData.emoji} Your magical quest: ${goalData.description}! Success brings ${goalData.reward}! ✨`;
}

/**
 * 🔮 生成魔法预言
 * @returns {string} 魔法预言
 */
function magicProphecy() {
  const beginnings = [
    "When the stars align",
    "In the darkest hour",
    "As the moon rises",
    "When ancient powers stir",
    "In the time of change",
  ];
  const events = [
    "a hero will rise",
    "magic will return",
    "old enemies will unite",
    "new alliances will form",
    "secrets will be revealed",
  ];
  const outcomes = [
    "and peace will reign",
    "and darkness will fall",
    "and hope will shine",
    "and wisdom will prevail",
    "and legends will be born",
  ];

  const beginning = beginnings[Math.floor(Math.random() * beginnings.length)];
  const event = events[Math.floor(Math.random() * events.length)];
  const outcome = outcomes[Math.floor(Math.random() * outcomes.length)];

  return `🔮 ${beginning}, ${event}, ${outcome}! The prophecy speaks! ✨`;
}

/**
 * 🌈 生成彩虹桥
 * @returns {string} 彩虹桥描述
 */
function rainbowBridge() {
  const destinations = [
    "fairy realm",
    "cloud city",
    "crystal palace",
    "star kingdom",
    "mystical garden",
  ];
  const guardians = [
    "rainbow spirits",
    "color guardians",
    "bridge keepers",
    "celestial beings",
    "light entities",
  ];
  const purposes = [
    "seeking wisdom",
    "finding love",
    "gaining power",
    "healing wounds",
    "discovering truth",
  ];

  const destination =
    destinations[Math.floor(Math.random() * destinations.length)];
  const guardian = guardians[Math.floor(Math.random() * guardians.length)];
  const purpose = purposes[Math.floor(Math.random() * purposes.length)];

  return `🌈 The rainbow bridge appears, leading to the ${destination}! The ${guardian} welcome those ${purpose}! ✨`;
}

/**
 * 🎭 生成魔法戏剧
 * @returns {string} 魔法戏剧表演
 */
function magicDrama() {
  const plays = [
    "The Wizard's Dilemma",
    "Dragon and the Princess",
    "The Enchanted Forest",
    "Phoenix Rising",
    "The Last Unicorn",
  ];
  const roles = [
    "tragic hero",
    "wise mentor",
    "mysterious stranger",
    "brave princess",
    "noble knight",
  ];
  const themes = [
    "love conquers all",
    "power corrupts",
    "wisdom guides",
    "courage triumphs",
    "hope endures",
  ];

  const play = plays[Math.floor(Math.random() * plays.length)];
  const role = roles[Math.floor(Math.random() * roles.length)];
  const theme = themes[Math.floor(Math.random() * themes.length)];

  return `🎭 Tonight\'s performance: "${play}"! You play the ${role} in a tale where ${theme}! ✨`;
}

/**
 * 🍄 生成魔法蘑菇
 * @returns {string} 魔法蘑菇效果
 */
function magicMushroom() {
  const types = [
    "glowing cap",
    "floating spore",
    "singing shroom",
    "dancing fungus",
    "wisdom mushroom",
  ];
  const sizes = ["tiny", "giant", "towering", "miniature", "colossal"];
  const effects = [
    "size alteration",
    "enhanced senses",
    "temporary flight",
    "animal communication",
    "dream walking",
  ];

  const type = types[Math.floor(Math.random() * types.length)];
  const size = sizes[Math.floor(Math.random() * sizes.length)];
  const effect = effects[Math.floor(Math.random() * effects.length)];

  return `🍄 You discover a ${size} ${type} that grants ${effect}! Beware the mushroom rings! ✨`;
}

/**
 * 🎨 生成魔法调色板
 * @returns {object} 魔法调色板信息
 */
function magicPalette() {
  const colors = [
    "starlight silver",
    "dragon gold",
    "ocean blue",
    "sunset orange",
    "forest green",
    "mystic purple",
    "fire red",
  ];
  const effects = [
    "paintings come alive",
    "colors shift with emotions",
    "art glows in darkness",
    "creates portals",
    "heals the soul",
  ];
  const mediums = [
    "enchanted watercolor",
    "magic oil paint",
    "crystal pastels",
    "lightning ink",
    "shadow charcoal",
  ];

  const color = colors[Math.floor(Math.random() * colors.length)];
  const effect = effects[Math.floor(Math.random() * effects.length)];
  const medium = mediums[Math.floor(Math.random() * mediums.length)];

  return {
    primaryColor: color,
    medium: medium,
    effect: effect,
    description: `🎨 Your ${medium} palette features ${color} and ${effect}! Create magic through art! ✨`,
  };
}

/**
 * 🏆 生成魔法成就
 * @param {string} achievement 成就类型 ('spell', 'quest', 'discovery', 'battle', 'wisdom', 'random')
 * @returns {string} 魔法成就描述
 */
function magicAchievement(achievement = "random") {
  const achievements = {
    spell: {
      emoji: "✨",
      title: "Master Spellcaster",
      description: "successfully cast a complex spell",
    },
    quest: {
      emoji: "🗡️",
      title: "Quest Hero",
      description: "completed a dangerous adventure",
    },
    discovery: {
      emoji: "🔍",
      title: "Ancient Explorer",
      description: "discovered hidden magical knowledge",
    },
    battle: {
      emoji: "⚔️",
      title: "Battle Mage",
      description: "won a magical duel",
    },
    wisdom: {
      emoji: "🧠",
      title: "Wise Sage",
      description: "gained profound understanding",
    },
  };

  if (achievement === "random") {
    const achievementKeys = Object.keys(achievements);
    achievement =
      achievementKeys[Math.floor(Math.random() * achievementKeys.length)];
  }

  const achievementData = achievements[achievement] || achievements.spell;

  return `${achievementData.emoji} Achievement Unlocked: "${achievementData.title}" - You ${achievementData.description}! ✨`;
}

// 导出所有魔法函数
module.exports = {
  rainbowText,
  createPotion,
  castSpell,
  summonCreature,
  magicProgress,
  magicJoke,
  magicUsername,
  magicPassword,
  magicDice,
  fortuneTelling,
  magicCastle,
  magicPowerLevel,
  magicMask,
  moonPhaseMagic,
  elementMagic,
  magicMusic,
  zodiacMagic,
  luckMagic,
  magicExperiment,
  magicArt,
  magicHoney,
  tideMagic,
  magicCircus,
  seasonMagic,
  magicGoal,
  magicProphecy,
  rainbowBridge,
  magicDrama,
  magicMushroom,
  magicPalette,
  magicAchievement,

  // 快捷方法
  spell: castSpell,
  potion: createPotion,
  creature: summonCreature,
  progress: magicProgress,
  joke: magicJoke,
  username: magicUsername,
  password: magicPassword,
  dice: magicDice,
  fortune: fortuneTelling,
  rainbow: rainbowText,
  castle: magicCastle,
  power: magicPowerLevel,
  mask: magicMask,
  moon: moonPhaseMagic,
  element: elementMagic,
  music: magicMusic,
  zodiac: zodiacMagic,
  luck: luckMagic,
  experiment: magicExperiment,
  art: magicArt,
  honey: magicHoney,
  tide: tideMagic,
  circus: magicCircus,
  season: seasonMagic,
  goal: magicGoal,
  prophecy: magicProphecy,
  bridge: rainbowBridge,
  drama: magicDrama,
  mushroom: magicMushroom,
  palette: magicPalette,
  achievement: magicAchievement,
};

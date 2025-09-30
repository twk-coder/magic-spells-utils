/**
 * 🧙‍♂️ Magic Spells Utils - 测试文件
 * 测试所有魔法功能
 */

const magic = require("./index.js");

// 新增的20个魔法函数
const newMagicFunctions = [
  "magicCastle",
  "magicPowerLevel",
  "magicMask",
  "moonPhaseMagic",
  "elementMagic",
  "magicMusic",
  "zodiacMagic",
  "luckMagic",
  "magicExperiment",
  "magicArt",
  "magicHoney",
  "tideMagic",
  "magicCircus",
  "seasonMagic",
  "magicGoal",
  "magicProphecy",
  "rainbowBridge",
  "magicDrama",
  "magicMushroom",
  "magicPalette",
  "magicAchievement",
];

// 测试结果统计
let passed = 0;
let failed = 0;

// 测试辅助函数
function test(name, fn) {
  try {
    fn();
    console.log(`✅ ${name}`);
    passed++;
  } catch (error) {
    console.log(`❌ ${name}: ${error.message}`);
    failed++;
  }
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

console.log("🧙‍♂️ 开始测试 Magic Spells Utils...\n");

// 测试彩虹文本
test("rainbowText - 基本功能", () => {
  const result = magic.rainbowText("Hello");
  assert(typeof result === "string", "应该返回字符串");
  assert(
    result.includes("H") &&
      result.includes("e") &&
      result.includes("l") &&
      result.includes("o"),
    "应该包含原文本的字符"
  );
  assert(result.includes("✨"), "应该包含魔法符号");
  assert(result.length > "Hello".length, "装饰后的文本应该比原文本长");
});

test("rainbowText - 不同样式", () => {
  const rainbow = magic.rainbowText("Test", "rainbow");
  const sparkle = magic.rainbowText("Test", "sparkle");
  const magicStyle = magic.rainbowText("Test", "magic");

  assert(rainbow !== sparkle, "不同样式应该产生不同结果");
  assert(sparkle !== magicStyle, "不同样式应该产生不同结果");
});

// 测试魔法药水
test("createPotion - 基本功能", () => {
  const potion = magic.createPotion();
  assert(typeof potion === "string", "应该返回字符串");
  assert(potion.includes("🧪"), "应该包含药水emoji");
  assert(potion.includes("Ingredients:"), "应该包含配料信息");
  assert(potion.includes("Brewed by:"), "应该包含酿造者信息");
});

test("createPotion - 自定义配料数量", () => {
  const potion = magic.createPotion(2);
  assert(typeof potion === "string", "应该返回字符串");
  assert(potion.includes("🧪"), "应该包含药水emoji");
});

// 测试魔法咒语
test("castSpell - 基本功能", () => {
  const spell = magic.castSpell();
  assert(typeof spell === "string", "应该返回字符串");
  assert(spell.includes("✨"), "应该包含魔法符号");
  assert(spell.includes("*Waves magic wand*"), "应该包含挥魔杖的动作");
});

test("castSpell - 不同用途", () => {
  const heal = magic.castSpell("heal");
  const protect = magic.castSpell("protect");
  const transform = magic.castSpell("transform");

  assert(typeof heal === "string", "治疗咒语应该返回字符串");
  assert(typeof protect === "string", "保护咒语应该返回字符串");
  assert(typeof transform === "string", "变形咒语应该返回字符串");
});

// 测试魔法生物
test("summonCreature - 基本功能", () => {
  const creature = magic.summonCreature();
  assert(typeof creature === "object", "应该返回对象");
  assert(typeof creature.name === "string", "应该有名称");
  assert(typeof creature.emoji === "string", "应该有emoji");
  assert(typeof creature.power === "string", "应该有力量描述");
  assert(typeof creature.greeting === "string", "应该有问候语");
  assert(creature.name.length > 0, "名称不应该为空");
});

// 测试魔法进度条
test("magicProgress - 基本功能", () => {
  const progress = magic.magicProgress(50);
  assert(typeof progress === "string", "应该返回字符串");
  assert(progress.includes("50%"), "应该包含进度百分比");
  assert(progress.includes("🟩"), "应该包含进度条符号");
});

test("magicProgress - 不同进度值", () => {
  const progress25 = magic.magicProgress(25);
  const progress100 = magic.magicProgress(100);

  assert(progress25.includes("25%"), "25%进度应该正确显示");
  assert(progress100.includes("100%"), "100%进度应该正确显示");
  assert(progress100.includes("✨"), "100%时应该显示特殊符号");
});

// 测试魔法笑话
test("magicJoke - 基本功能", () => {
  const joke = magic.magicJoke();
  assert(typeof joke === "string", "应该返回字符串");
  assert(joke.length > 0, "笑话不应该为空");
  assert(joke.includes("?") || joke.includes("!"), "应该包含标点符号");
});

// 测试魔法用户名
test("magicUsername - 基本功能", () => {
  const username = magic.magicUsername();
  assert(typeof username === "string", "应该返回字符串");
  assert(username.length > 0, "用户名不应该为空");
});

test("magicUsername - 自定义基础名称", () => {
  const username = magic.magicUsername("test");
  assert(typeof username === "string", "应该返回字符串");
  assert(username.length > 0, "用户名不应该为空");
});

// 测试魔法密码
test("magicPassword - 基本功能", () => {
  const password = magic.magicPassword();
  assert(typeof password === "string", "应该返回字符串");
  assert(password.length >= 8, "密码长度应该至少8位");
});

test("magicPassword - 自定义长度", () => {
  const password = magic.magicPassword(16);
  assert(typeof password === "string", "应该返回字符串");
  assert(password.length >= 16, "密码长度应该符合要求");
});

test("magicPassword - 不包含emoji", () => {
  const password = magic.magicPassword(12, false);
  assert(typeof password === "string", "应该返回字符串");
  assert(password.length >= 12, "密码长度应该符合要求");
  // 检查是否包含emoji（简单检查）
  const hasEmoji =
    /[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{1F1E0}-\u{1F1FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]/u.test(
      password
    );
  assert(!hasEmoji, "不包含emoji的密码不应该有emoji字符");
});

// 测试魔法骰子
test("magicDice - 基本功能", () => {
  const result = magic.magicDice();
  assert(typeof result === "object", "应该返回对象");
  assert(Array.isArray(result.rolls), "应该有rolls数组");
  assert(typeof result.total === "number", "应该有总数");
  assert(typeof result.average === "number", "应该有平均值");
  assert(typeof result.emoji === "string", "应该有emoji");
  assert(typeof result.message === "string", "应该有消息");
  assert(result.rolls.length > 0, "rolls数组不应该为空");
  assert(result.total > 0, "总数应该大于0");
});

test("magicDice - 自定义参数", () => {
  const result = magic.magicDice(20, 3);
  assert(result.rolls.length === 3, "应该掷3次骰子");
  assert(
    result.rolls.every((roll) => roll >= 1 && roll <= 20),
    "每个结果都应该在1-20之间"
  );
  assert(
    result.total === result.rolls.reduce((sum, roll) => sum + roll, 0),
    "总数应该等于所有掷骰结果的和"
  );
});

// 测试魔法占卜
test("fortuneTelling - 基本功能", () => {
  const fortune = magic.fortuneTelling();
  assert(typeof fortune === "string", "应该返回字符串");
  assert(fortune.includes("🔮"), "应该包含水晶球emoji");
  assert(fortune.length > 0, "占卜结果不应该为空");
});

test("fortuneTelling - 自定义问题", () => {
  const question = "What will happen today?";
  const fortune = magic.fortuneTelling(question);
  assert(typeof fortune === "string", "应该返回字符串");
  assert(fortune.includes(question), "应该包含问题");
  assert(fortune.includes("🔮"), "应该包含水晶球emoji");
});

// 测试快捷方法
test("快捷方法 - spell", () => {
  const spell1 = magic.spell();
  const spell2 = magic.castSpell();
  assert(typeof spell1 === "string", "spell快捷方法应该工作");
  assert(typeof spell2 === "string", "castSpell方法应该工作");
});

test("快捷方法 - potion", () => {
  const potion1 = magic.potion();
  const potion2 = magic.createPotion();
  assert(typeof potion1 === "string", "potion快捷方法应该工作");
  assert(typeof potion2 === "string", "createPotion方法应该工作");
});

test("快捷方法 - creature", () => {
  const creature1 = magic.creature();
  const creature2 = magic.summonCreature();
  assert(typeof creature1 === "object", "creature快捷方法应该工作");
  assert(typeof creature2 === "object", "summonCreature方法应该工作");
});

// 测试新增的20个魔法函数
test("magicCastle - 基本功能", () => {
  const castle = magic.magicCastle();
  assert(typeof castle === "string", "应该返回字符串");
  assert(castle.includes("🏰"), "应该包含城堡emoji");
  assert(castle.includes("Welcome to"), "应该包含欢迎信息");
});

test("magicPowerLevel - 基本功能", () => {
  const power = magic.magicPowerLevel("Test Wizard");
  assert(typeof power === "object", "应该返回对象");
  assert(typeof power.name === "string", "应该有名称");
  assert(typeof power.level === "string", "应该有等级");
  assert(typeof power.element === "string", "应该有元素");
  assert(typeof power.power === "number", "应该有能量值");
  assert(power.power >= 1 && power.power <= 100, "能量值应该在1-100之间");
});

test("magicMask - 基本功能", () => {
  const mask = magic.magicMask();
  assert(typeof mask === "string", "应该返回字符串");
  assert(mask.includes("🎭"), "应该包含面具emoji");
  assert(mask.includes("Mask of Power"), "应该包含面具描述");
});

test("moonPhaseMagic - 基本功能", () => {
  const moon = magic.moonPhaseMagic();
  assert(typeof moon === "string", "应该返回字符串");
  assert(moon.includes("🌙"), "应该包含月亮emoji");
  assert(moon.includes("grants"), "应该包含效果描述");
});

test("elementMagic - 基本功能", () => {
  const element = magic.elementMagic();
  assert(typeof element === "string", "应该返回字符串");
  assert(
    element.includes("🔥") ||
      element.includes("💧") ||
      element.includes("🌍") ||
      element.includes("💨") ||
      element.includes("⚡") ||
      element.includes("❄️"),
    "应该包含元素emoji"
  );
});

test("elementMagic - 指定元素", () => {
  const fire = magic.elementMagic("fire");
  assert(typeof fire === "string", "应该返回字符串");
  assert(fire.includes("🔥"), "火元素应该包含火emoji");
});

test("magicMusic - 基本功能", () => {
  const music = magic.magicMusic();
  assert(typeof music === "object", "应该返回对象");
  assert(typeof music.instrument === "string", "应该有乐器");
  assert(typeof music.melody === "string", "应该有旋律");
  assert(typeof music.effect === "string", "应该有效果");
});

test("zodiacMagic - 基本功能", () => {
  const zodiac = magic.zodiacMagic();
  assert(typeof zodiac === "string", "应该返回字符串");
  assert(zodiac.includes("blesses you with"), "应该包含祝福信息");
});

test("luckMagic - 基本功能", () => {
  const luck = magic.luckMagic();
  assert(typeof luck === "string", "应该返回字符串");
  assert(luck.includes("🍀"), "应该包含四叶草emoji");
  assert(luck.includes("grants"), "应该包含效果描述");
});

test("magicExperiment - 基本功能", () => {
  const experiment = magic.magicExperiment();
  assert(typeof experiment === "string", "应该返回字符串");
  assert(experiment.includes("🧪"), "应该包含实验emoji");
  assert(experiment.includes("resulted in"), "应该包含结果描述");
});

test("magicArt - 基本功能", () => {
  const art = magic.magicArt();
  assert(typeof art === "string", "应该返回字符串");
  assert(art.includes("🎨"), "应该包含艺术emoji");
  assert(art.includes("you create"), "应该包含创作描述");
});

test("magicHoney - 基本功能", () => {
  const honey = magic.magicHoney();
  assert(typeof honey === "string", "应该返回字符串");
  assert(honey.includes("🍯"), "应该包含蜂蜜emoji");
  assert(honey.includes("provides"), "应该包含效果描述");
});

test("tideMagic - 基本功能", () => {
  const tide = magic.tideMagic();
  assert(typeof tide === "string", "应该返回字符串");
  assert(tide.includes("🌊"), "应该包含海浪emoji");
  assert(tide.includes("brings"), "应该包含效果描述");
});

test("magicCircus - 基本功能", () => {
  const circus = magic.magicCircus();
  assert(typeof circus === "string", "应该返回字符串");
  assert(circus.includes("🎪"), "应该包含马戏团emoji");
  assert(circus.includes("perform"), "应该包含表演描述");
});

test("seasonMagic - 基本功能", () => {
  const season = magic.seasonMagic();
  assert(typeof season === "string", "应该返回字符串");
  assert(
    season.includes("🌸") ||
      season.includes("☀️") ||
      season.includes("🍂") ||
      season.includes("❄️"),
    "应该包含季节emoji"
  );
});

test("seasonMagic - 指定季节", () => {
  const spring = magic.seasonMagic("spring");
  assert(typeof spring === "string", "应该返回字符串");
  assert(spring.includes("🌸"), "春天应该包含樱花emoji");
});

test("magicGoal - 基本功能", () => {
  const goal = magic.magicGoal();
  assert(typeof goal === "string", "应该返回字符串");
  assert(goal.includes("Your magical quest"), "应该包含任务描述");
});

test("magicGoal - 指定目标", () => {
  const adventure = magic.magicGoal("adventure");
  assert(typeof adventure === "string", "应该返回字符串");
  assert(adventure.includes("🗺️"), "冒险应该包含地图emoji");
});

test("magicProphecy - 基本功能", () => {
  const prophecy = magic.magicProphecy();
  assert(typeof prophecy === "string", "应该返回字符串");
  assert(prophecy.includes("🔮"), "应该包含水晶球emoji");
  assert(prophecy.includes("The prophecy speaks"), "应该包含预言描述");
});

test("rainbowBridge - 基本功能", () => {
  const bridge = magic.rainbowBridge();
  assert(typeof bridge === "string", "应该返回字符串");
  assert(bridge.includes("🌈"), "应该包含彩虹emoji");
  assert(bridge.includes("rainbow bridge"), "应该包含彩虹桥描述");
});

test("magicDrama - 基本功能", () => {
  const drama = magic.magicDrama();
  assert(typeof drama === "string", "应该返回字符串");
  assert(drama.includes("🎭"), "应该包含戏剧emoji");
  assert(drama.includes("Tonight's performance"), "应该包含表演描述");
});

test("magicMushroom - 基本功能", () => {
  const mushroom = magic.magicMushroom();
  assert(typeof mushroom === "string", "应该返回字符串");
  assert(mushroom.includes("🍄"), "应该包含蘑菇emoji");
  assert(mushroom.includes("grants"), "应该包含效果描述");
});

test("magicPalette - 基本功能", () => {
  const palette = magic.magicPalette();
  assert(typeof palette === "object", "应该返回对象");
  assert(typeof palette.primaryColor === "string", "应该有主要颜色");
  assert(typeof palette.medium === "string", "应该有媒介");
  assert(typeof palette.effect === "string", "应该有效果");
});

test("magicAchievement - 基本功能", () => {
  const achievement = magic.magicAchievement();
  assert(typeof achievement === "string", "应该返回字符串");
  assert(achievement.includes("Achievement Unlocked"), "应该包含成就解锁信息");
});

test("magicAchievement - 指定成就", () => {
  const spellAchievement = magic.magicAchievement("spell");
  assert(typeof spellAchievement === "string", "应该返回字符串");
  assert(spellAchievement.includes("✨"), "咒语成就应该包含星星emoji");
});

// 测试快捷方法
test("快捷方法 - castle", () => {
  const castle1 = magic.castle();
  const castle2 = magic.magicCastle();
  assert(typeof castle1 === "string", "castle快捷方法应该工作");
  assert(typeof castle2 === "string", "magicCastle方法应该工作");
});

test("快捷方法 - power", () => {
  const power1 = magic.power();
  const power2 = magic.magicPowerLevel();
  assert(typeof power1 === "object", "power快捷方法应该工作");
  assert(typeof power2 === "object", "magicPowerLevel方法应该工作");
});

test("快捷方法 - element", () => {
  const element1 = magic.element();
  const element2 = magic.elementMagic();
  assert(typeof element1 === "string", "element快捷方法应该工作");
  assert(typeof element2 === "string", "elementMagic方法应该工作");
});

// 输出测试结果
setTimeout(() => {
  console.log(`\n📊 测试结果:`);
  console.log(`✅ 通过: ${passed}`);
  console.log(`❌ 失败: ${failed}`);
  console.log(`📈 总计: ${passed + failed}`);

  if (failed === 0) {
    console.log("\n🎉 所有测试通过！魔法包已准备好发布到npm！✨");
    console.log(`🧙‍♂️ 现在包含 ${newMagicFunctions.length + 10} 个魔法函数！`);
  } else {
    console.log(`\n⚠️  有 ${failed} 个测试失败，请检查魔法咒语。`);
    process.exit(1);
  }
}, 100);

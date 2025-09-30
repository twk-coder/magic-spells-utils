#!/usr/bin/env node

/**
 * 🧙‍♂️ Magic Spells Utils - 演示脚本
 * 展示所有魔法功能
 */

const magic = require("./index.js");

console.log("\n🧙‍♂️ 欢迎来到魔法世界！✨\n");

// 1. 彩虹文本演示
console.log("🌈 彩虹文本演示:");
console.log(magic.rainbowText("Hello Magic World!"));
console.log(magic.rainbowText("Sparkles Everywhere!", "sparkle"));
console.log(magic.rainbowText("Magical Adventures!", "magic"));
console.log("");

// 2. 魔法药水演示
console.log("🧪 魔法药水演示:");
console.log(magic.createPotion());
console.log("");

// 3. 魔法咒语演示
console.log("🎭 魔法咒语演示:");
console.log(magic.castSpell("heal"));
console.log("");
console.log(magic.castSpell("protect"));
console.log("");
console.log(magic.castSpell("summon"));
console.log("");

// 4. 召唤魔法生物演示
console.log("🦄 魔法生物演示:");
for (let i = 0; i < 3; i++) {
  const creature = magic.summonCreature();
  console.log(creature.greeting);
}
console.log("");

// 5. 魔法进度条演示
console.log("🌟 魔法进度条演示:");
const progressValues = [25, 50, 75, 100];
progressValues.forEach((progress) => {
  console.log(magic.magicProgress(progress, `Magic Loading ${progress}%`));
});
console.log("");

// 6. 魔法笑话演示
console.log("🎪 魔法笑话演示:");
for (let i = 0; i < 3; i++) {
  console.log(magic.magicJoke());
}
console.log("");

// 7. 魔法用户名演示
console.log("🎨 魔法用户名演示:");
const baseNames = ["alice", "bob", "charlie", ""];
baseNames.forEach((name) => {
  console.log(`${name || "(随机)"}: ${magic.magicUsername(name)}`);
});
console.log("");

// 8. 魔法密码演示
console.log("🌈 魔法密码演示:");
console.log("带emoji的密码:", magic.magicPassword(16));
console.log("纯文本密码:", magic.magicPassword(12, false));
console.log("");

// 9. 魔法骰子演示
console.log("🎲 魔法骰子演示:");
console.log("普通骰子 (1d6):", magic.magicDice(6, 1).message);
console.log("冒险骰子 (3d20):", magic.magicDice(20, 3).message);
console.log("");

// 10. 魔法占卜演示
console.log("🔮 魔法占卜演示:");
const questions = [
  "What does today hold for me?",
  "Will my code compile successfully?",
  "Should I try that new framework?",
];
questions.forEach((question) => {
  console.log(magic.fortuneTelling(question));
  console.log("");
});

// 11. 综合魔法演示
console.log("🎭 综合魔法演示 - 魔法师的一天:");
console.log("");

console.log("🌅 清晨:");
console.log(magic.rainbowText("Good Morning, Magic World!"));
console.log(magic.fortuneTelling("What should I work on today?"));
console.log("");

console.log("☕ 上午:");
console.log("魔法师:", magic.magicUsername("alex"));
console.log("今日咒语:", magic.castSpell("protect"));
console.log("");

console.log("🧪 中午:");
console.log(magic.createPotion());
console.log("");

console.log("🎲 下午:");
const diceResult = magic.magicDice(12, 2);
console.log(diceResult.message);
console.log(`平均点数: ${diceResult.average}`);
console.log("");

console.log("🦄 傍晚:");
const creature = magic.summonCreature();
console.log(creature.greeting);
console.log("");

console.log("🌙 夜晚:");
console.log(magic.magicJoke());
console.log(magic.magicProgress(100, "Day Complete"));
console.log("");

// 12. 新魔法函数演示
console.log("🆕 新增魔法函数演示:");
console.log("");

console.log("🏰 魔法城堡:");
console.log(magic.magicCastle());
console.log("");

console.log("⚡ 魔法能量等级:");
const powerLevel = magic.magicPowerLevel("Demo Wizard");
console.log(powerLevel.description);
console.log("");

console.log("🎭 魔法面具:");
console.log(magic.magicMask());
console.log("");

console.log("🌙 月相魔法:");
console.log(magic.moonPhaseMagic());
console.log("");

console.log("🔥 元素魔法:");
console.log(magic.elementMagic("fire"));
console.log(magic.elementMagic("water"));
console.log("");

console.log("🎵 魔法音乐:");
const music = magic.magicMusic();
console.log(music.description);
console.log("");

console.log("🌟 星座魔法:");
console.log(magic.zodiacMagic());
console.log("");

console.log("🍀 幸运魔法:");
console.log(magic.luckMagic());
console.log("");

console.log("🎨 魔法艺术:");
console.log(magic.magicArt());
console.log("");

console.log("🌈 彩虹桥:");
console.log(magic.rainbowBridge());
console.log("");

console.log("🏆 魔法成就:");
console.log(magic.magicAchievement());
console.log("");

console.log("🎉 感谢使用 Magic Spells Utils v2.0.0！");
console.log("🧙‍♂️ 现在拥有31个强大的魔法函数！");
console.log("✨ 愿魔法与你同在！\n");

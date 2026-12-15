// hexagrams.js — I Ching cheatsheet for i xin
// King Wen order, 1-64
// Lines are bottom to top. 1 = yang, 0 = yin.

const TRIGRAMS = {
  Heaven:  [1,1,1], // Qian, ☰
  Earth:   [0,0,0], // Kun, ☷
  Thunder: [1,0,0], // Zhen, ☳
  Wind:    [0,1,1], // Xun, ☴
  Water:   [0,1,0], // Kan, ☵
  Fire:    [1,0,1], // Li, ☲
  Mountain:[0,0,1], // Gen, ☶
  Lake:    [1,1,0], // Dui, ☱
};

// [number, name, pinyin, upper trigram, lower trigram]
const KING_WEN = [
  [1, "The Creative", "Qian", "Heaven", "Heaven"],
  [2, "The Receptive", "Kun", "Earth", "Earth"],
  [3, "Difficulty at the Beginning", "Zhun", "Water", "Thunder"],
  [4, "Youthful Folly", "Meng", "Mountain", "Water"],
  [5, "Waiting", "Xu", "Heaven", "Water"],
  [6, "Conflict", "Song", "Water", "Heaven"],
  [7, "The Army", "Shi", "Earth", "Water"],
  [8, "Holding Together", "Bi", "Water", "Earth"],
  [9, "Small Taming", "Xiao Chu", "Wind", "Heaven"],
  [10, "Treading", "Lu", "Heaven", "Lake"],
  [11, "Peace", "Tai", "Earth", "Heaven"],
  [12, "Standstill", "Pi", "Heaven", "Earth"],
  [13, "Fellowship", "Tong Ren", "Heaven", "Fire"],
  [14, "Great Possession", "Da You", "Fire", "Heaven"],
  [15, "Modesty", "Qian", "Earth", "Mountain"],
  [16, "Enthusiasm", "Yu", "Thunder", "Earth"],
  [17, "Following", "Sui", "Lake", "Thunder"],
  [18, "Work on the Decayed", "Gu", "Mountain", "Wind"],
  [19, "Approach", "Lin", "Earth", "Lake"],
  [20, "Contemplation", "Guan", "Wind", "Earth"],
  [21, "Biting Through", "Shi Ke", "Fire", "Thunder"],
  [22, "Grace", "Bi", "Mountain", "Fire"],
  [23, "Splitting Apart", "Bo", "Mountain", "Earth"],
  [24, "Return", "Fu", "Earth", "Thunder"],
  [25, "Innocence", "Wu Wang", "Heaven", "Thunder"],
  [26, "Great Taming", "Da Chu", "Mountain", "Heaven"],
  [27, "Mouth Corners / Nourishment", "Yi", "Mountain", "Thunder"],
  [28, "Great Preponderance", "Da Guo", "Lake", "Wind"],
  [29, "The Abysmal / Water", "Kan", "Water", "Water"],
  [30, "The Clinging / Fire", "Li", "Fire", "Fire"],
  [31, "Influence", "Xian", "Lake", "Mountain"],
  [32, "Duration", "Heng", "Thunder", "Wind"],
  [33, "Retreat", "Dun", "Heaven", "Mountain"],
  [34, "Great Power", "Da Zhuang", "Thunder", "Heaven"],
  [35, "Progress", "Jin", "Fire", "Earth"],
  [36, "Darkening of the Light", "Ming Yi", "Earth", "Fire"],
  [37, "The Family", "Jia Ren", "Wind", "Fire"],
  [38, "Opposition", "Kui", "Fire", "Lake"],
  [39, "Obstruction", "Jian", "Water", "Mountain"],
  [40, "Deliverance / Release", "Jie", "Thunder", "Water"],
  [41, "Decrease", "Sun", "Mountain", "Lake"],
  [42, "Increase", "Yi", "Wind", "Thunder"],
  [43, "Breakthrough", "Guai", "Lake", "Heaven"],
  [44, "Meeting / Encounter", "Gou", "Heaven", "Wind"],
  [45, "Gathering Together", "Cui", "Lake", "Earth"],
  [46, "Pushing Upward", "Sheng", "Earth", "Wind"],
  [47, "Oppression / Exhaustion", "Kun", "Lake", "Water"],
  [48, "The Well", "Jing", "Water", "Wind"],
  [49, "Revolution / Molting", "Ge", "Fire", "Lake"],
  [50, "The Cauldron", "Ding", "Fire", "Wind"],
  [51, "The Arousing / Thunder", "Zhen", "Thunder", "Thunder"],
  [52, "Keeping Still / Mountain", "Gen", "Mountain", "Mountain"],
  [53, "Gradual Progress", "Jian", "Wind", "Mountain"],
  [54, "The Marrying Maiden", "Gui Mei", "Thunder", "Lake"],
  [55, "Abundance", "Feng", "Thunder", "Fire"],
  [56, "The Wanderer", "Lu", "Fire", "Mountain"],
  [57, "The Gentle / Wind", "Xun", "Wind", "Wind"],
  [58, "The Joyous / Lake", "Dui", "Lake", "Lake"],
  [59, "Dispersion", "Huan", "Wind", "Water"],
  [60, "Limitation", "Jie", "Water", "Lake"],
  [61, "Inner Truth", "Zhong Fu", "Wind", "Lake"],
  [62, "Small Excess", "Xiao Guo", "Thunder", "Mountain"],
  [63, "After Completion", "Ji Ji", "Water", "Fire"],
  [64, "Before Completion", "Wei Ji", "Fire", "Water"],
];

// Build lookup: "010011" (bottom to top) -> hexagram
const HEXAGRAMS = {};
for (const [num, name, pinyin, upper, lower] of KING_WEN) {
  const bits = [...TRIGRAMS[lower], ...TRIGRAMS[upper]];
  const key = bits.join("");
  HEXAGRAMS[key] = {
    number: num,
    name,
    pinyin,
    upper,
    lower,
    symbol: "䷀", // placeholder, replaced below by unicode
    bits,
    key
  };
}
// Correct unicode symbols: U+4DC0 is hexagram 1, +1 each King Wen number
for (const [num, name, pinyin, upper, lower] of KING_WEN) {
  const bits = [...TRIGRAMS[lower], ...TRIGRAMS[upper]];
  const key = bits.join("");
  HEXAGRAMS[key].symbol = String.fromCodePoint(0x4DC0 + num - 1);
}

function lookupHexagram(linesBottomToTop) {
  // linesBottomToTop: array of 6, each 0=yin, 1=yang
  const key = linesBottomToTop.join("");
  return HEXAGRAMS[key];
}

function flipOldLines(lines, ages) {
  // lines: 0/1, ages: "young"/"old"
  // old flips, young stays
  return lines.map((v,i) => ages[i] === "old" ? 1 - v : v);
}

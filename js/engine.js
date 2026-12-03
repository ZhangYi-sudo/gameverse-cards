// Core Game Engine: Character Pool, Deterministic Stats, Packs, Odds, Leveling, Market, Trophies & Save State
import { CURATED_CHARACTERS } from './curated.js';
import { WIKIDATA_CHARACTERS, REGIONS, ARCHETYPES, PACK_BITS } from './data.js';

export const RARITIES = [
  { key: 'N',   labelZh: '常见',   labelEn: 'Common',     rankZh: '游界众生',       rankEn: 'Common Pool' },
  { key: 'R',   labelZh: '稀有',   labelEn: 'Rare',       rankZh: '前 25% 名将',    rankEn: 'Top 25%' },
  { key: 'SR',  labelZh: '超稀有', labelEn: 'Super Rare', rankZh: '前 8% 传奇',     rankEn: 'Top 8%' },
  { key: 'SSR', labelZh: '极稀有', labelEn: 'SSR Legend', rankZh: '前 2% 殿堂',     rankEn: 'Top 2% Hall of Fame' },
  { key: 'UR',  labelZh: '至臻',   labelEn: 'Ultra Rare', rankZh: '游戏史巅峰图腾',  rankEn: 'Pantheon Icon' },
];

export const ATTR_NAMES = [
  { key: 'combat',    zh: '战力', en: 'PWR' },
  { key: 'intellect', zh: '智谋', en: 'INT' },
  { key: 'charisma',  zh: '魅力', en: 'CHA' },
  { key: 'fame',      zh: '人气', en: 'FAM' },
  { key: 'resolve',   zh: '韧性', en: 'RES' },
  { key: 'fate',      zh: '命运', en: 'LUK' },
];

export const REGION_LABELS = {
  JP: { zh: '日本', en: 'Japan' },
  US: { zh: '美国', en: 'USA' },
  UK: { zh: '英国', en: 'UK' },
  CA: { zh: '加拿大', en: 'Canada' },
  CN: { zh: '中国', en: 'China' },
  PL: { zh: '波兰', en: 'Poland' },
  SE: { zh: '瑞典', en: 'Sweden' },
  FR: { zh: '法国', en: 'France' },
  AU: { zh: '澳大利亚', en: 'Australia' },
  KR: { zh: '韩国', en: 'Korea' },
  EU: { zh: '欧洲', en: 'Europe' },
};

export const PACK_KINDS = {
  base: {
    id: 'base', nameZh: '万界基础包', nameEn: 'GameVerse Base', subZh: '全库免费无限开启', subEn: 'Free · All 2,600+ Souls',
    bit: 0, free: true, cost: 0,
    colors: ['#1e1b4b', '#312e81', '#dcbd84'], accent: '#f6e6bd', icon: '✦',
    weights: [62, 24, 10, 3.2, 0.8],
  },
  nintendo: {
    id: 'nintendo', nameZh: '任天堂黄金包', nameEn: 'Nintendo Pack', subZh: '马力欧 · 塞尔达 · 宝可梦 · 卡比', subEn: 'Mario · Zelda · Pokémon · Kirby',
    bit: PACK_BITS.nintendo, cost: 120,
    colors: ['#7f1d1d', '#b91c1c', '#facc15'], accent: '#fde047', icon: '★',
    weights: [36, 36, 18, 7.5, 2.5],
  },
  jrpg: {
    id: 'jrpg', nameZh: '日系RPG与二游包', nameEn: 'JRPG & Anime Pack', subZh: '最终幻想 · 女神异闻录 · 尼尔 · 二次元', subEn: 'FF · Persona · NieR · Gacha',
    bit: PACK_BITS.jrpg, cost: 120,
    colors: ['#3b0764', '#6d28d9', '#c084fc'], accent: '#e9d5ff', icon: '◈',
    weights: [36, 36, 18, 7.5, 2.5],
  },
  western: {
    id: 'western', nameZh: '欧美3A大作包', nameEn: 'Western AAA Pack', subZh: '战神 · 巫师 · 荒野大镖客 · 光环 · GTA', subEn: 'GoW · Witcher · RDR2 · Halo · GTA',
    bit: PACK_BITS.western, cost: 120,
    colors: ['#1c1917', '#44403c', '#f59e0b'], accent: '#fcd34d', icon: '❖',
    weights: [36, 36, 18, 7.5, 2.5],
  },
  souls: {
    id: 'souls', nameZh: '魂系与动作包', nameEn: 'Souls & Action Pack', subZh: '艾尔登法环 · 黑魂 · 只狼 · 鬼泣 · 生化', subEn: 'Elden Ring · Souls · Sekiro · DMC',
    bit: PACK_BITS.souls, cost: 140,
    colors: ['#270909', '#7f1d1d', '#f97316'], accent: '#fdba74', icon: '⚔',
    weights: [30, 36, 22, 9.0, 3.0],
  },
  fighter: {
    id: 'fighter', nameZh: '格斗与竞技包', nameEn: 'Fighter & MOBA Pack', subZh: '街霸 · 拳皇 · 铁拳 · LOL · 守望先锋', subEn: 'SF · KOF · Tekken · LoL · Overwatch',
    bit: PACK_BITS.fighter, cost: 130,
    colors: ['#172554', '#1d4ed8', '#38bdf8'], accent: '#7dd3fc', icon: '⚡',
    weights: [34, 36, 19, 8.2, 2.8],
  },
  indie: {
    id: 'indie', nameZh: '独立游戏宝藏包', nameEn: 'Indie Gems Pack', subZh: '空洞骑士 · 传说之下 · 蔚蓝 · 我的世界', subEn: 'Hollow Knight · Undertale · Minecraft',
    bit: PACK_BITS.indie, cost: 130,
    colors: ['#064e3b', '#047857', '#34d399'], accent: '#6ee7b7', icon: '◆',
    weights: [32, 36, 21, 8.2, 2.8],
  },
  cn: {
    id: 'cn', nameZh: '国产之光包', nameEn: 'Chinese Games Pack', subZh: '黑神话 · 原神 · 星铁 · 方舟 · 仙剑', subEn: 'Black Myth · Genshin · Arknights · Sword & Fairy',
    bit: PACK_BITS.cn, cost: 150,
    colors: ['#451a03', '#991b1b', '#fbbf24'], accent: '#fde68a', icon: '龍',
    weights: [18, 30, 30, 17, 5],
  },
  retro: {
    id: 'retro', nameZh: '复古经典包 (78-99)', nameEn: 'Retro Classics Pack', subZh: '街机 · 红白机 · 超任 · PS1 黄金年代', subEn: '1978–1999 Arcade & Console Icons',
    bit: PACK_BITS.retro, cost: 120,
    colors: ['#0f172a', '#0e7490', '#22d3ee'], accent: '#a5f3fc', icon: '▣',
    weights: [36, 36, 18, 7.5, 2.5],
  },
  rare: {
    id: 'rare', nameZh: '星耀稀有包', nameEn: 'Starlight Rare Pack', subZh: '保底 R 以上 · 高概率 SR/SSR', subEn: 'Guaranteed R+ · Boosted SR/SSR',
    bit: 0, cost: 180,
    colors: ['#1e3a8a', '#3b82f6', '#93c5fd'], accent: '#dbeafe', icon: '✧',
    weights: [0, 56, 28, 12.5, 3.5],
  },
  gold: {
    id: 'gold', nameZh: '至尊黄金包', nameEn: 'Imperial Gold Pack', subZh: '必出 SSR 或 UR 殿堂传奇！', subEn: 'Guaranteed SSR or UR Legend!',
    bit: 0, cost: 420,
    colors: ['#78350f', '#d97706', '#fef08a'], accent: '#fffbeb', icon: '♛',
    weights: [0, 0, 0, 80, 20],
  },
  mythic: {
    id: 'mythic', nameZh: '天命至臻包', nameEn: 'Mythic UR Pack', subZh: '100% 必出游戏史 UR 至臻图腾！', subEn: '100% Guaranteed UR Pantheon Icon!',
    bit: 0, cost: 980,
    colors: ['#4c1d95', '#db2777', '#fde047'], accent: '#fdf2f8', icon: '❂',
    weights: [0, 0, 0, 0, 100],
  },
};

// Deterministic hash & PRNG
export function hashStr(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Archetype talent pools for generated characters
const ARCH_TALENTS = {
  hero:     [['主角光环','Protagonist Aura',2],['破局勇气','Unbreakable Courage',1],['命运召唤','Call of Adventure',2],['绝地反击','Clutch Comeback',3],['羁绊之力','Power of Bonds',2]],
  knight:   [['精准弹反','Perfect Parry',2],['圣剑精通','Blade Mastery',2],['铁壁坚守','Iron Aegis',1],['剑气纵横','Sword Beam',3],['骑士誓言','Knightly Vow',2]],
  mage:     [['奥术咏唱','Arcane Chant',2],['元素共鸣','Elemental Resonance',2],['魔力护盾','Mana Barrier',1],['禁咒觉醒','Forbidden Spell',3],['贤者洞察','Sage Insight',2]],
  gunner:   [['子弹时间','Bullet Time',3],['百步穿杨','Deadeye Shot',2],['战术装填','Tactical Reload',1],['潜行侦察','Recon Specialist',2],['火力压制','Suppressive Fire',2]],
  ninja:    [['暗影步','Shadow Step',2],['背刺暴击','Lethal Backstab',2],['替身术','Substitution',1],['无声暗杀','Silent Takedown',3],['飞檐走壁','Parkour Agility',2]],
  fighter:  [['极限连段','Max Combo',2],['霸体抗衡','Super Armor',2],['气功波动','Ki Blast',2],['必杀奥义','Ultra Finisher',3],['格斗直觉','Fighter Instinct',1]],
  creature: [['元素吐息','Elemental Breath',2],['形态进化','Evolution Surge',3],['萌即正义','Mascot Charm',2],['野性直觉','Wild Instinct',1],['秘境守护','Realm Guardian',2]],
  mecha:    [['超频核心','Overclock Core',3],['能量护盾','Energy Shield',2],['战术扫描','HUD Scanner',1],['重装火力','Heavy Ordnance',2],['纳米自愈','Nano-Repair',2]],
  royal:    [['王者威仪','Sovereign Aura',3],['王国敕令','Royal Decree',2],['高贵血脉','Noble Bloodline',2],['统筹全局','Grand Strategy',2],['荣耀加冕','Crowned Grace',1]],
  boss:     [['二阶段变身','Phase Two',3],['压迫威压','Boss Presence',2],['全屏大招','Screen-Clear Ult',3],['狂暴机制','Enrage Timer',2],['最终试炼','Final Trial',2]],
  cowboy:   [['快枪拔射','Quick Draw',2],['荒野求生','Frontier Grit',1],['直觉闪避','Lucky Dodge',2],['宝藏嗅觉','Treasure Nose',2],['独行游侠','Lone Ranger',3]],
  pixel:    [['多一条命','1-UP Extra Life',3],['8-Bit无敌帧','Invincibility Frames',2],['像素跃迁','Pixel Warp',2],['速通直觉','Speedrun Route',3],['复古情怀','Arcade Spirit',1]],
};

const ARCH_QUOTES = {
  hero: [
    ['只要前路还有星光，这场冒险就不会结束。','As long as stars shine ahead, this adventure never ends.'],
    ['存档点就在前方，再往前走一步吧！','The next save point is just ahead — keep pushing!'],
    ['即便起点只是一把木剑，也能劈开命运之门。','Even starting with a wooden sword can cleave destiny open.'],
  ],
  knight: [
    ['剑锋所指，绝不退半步。','Where the blade points, I shall not yield an inch.'],
    ['荣耀不是刻在碑上的，而是在每一次挥剑中铸就。','Honor is forged in every clash of steel.'],
    ['举起盾牌，替身后的世界挡下风暴。','Raise the shield and hold back the storm.'],
  ],
  mage: [
    ['魔力在指尖低语，命运的符文已然点亮。','Arcane runes awaken at the whisper of my fingertips.'],
    ['知识是比刀剑更锋利的武器。','Knowledge cuts deeper than any blade.'],
    ['星辰轨迹早已写下这一战的结局。','The stars foretold the outcome of this battle.'],
  ],
  gunner: [
    ['弹匣已满，目标锁定——任务开始。','Magazine full, target locked — mission is a go.'],
    ['在硝烟散尽之前，别松开扳机。','Never ease off the trigger until the smoke clears.'],
    ['一次精准射击，胜过千言万语。','One clean shot speaks louder than a thousand words.'],
  ],
  ninja: [
    ['在阴影中行走，只为守护黎明。','Walk in the shadows to protect the dawn.'],
    ['等你听见刀锋出鞘时，胜负早已揭晓。','By the time you hear steel unsheathe, it is already over.'],
    ['无声无息，一击必中。','Silent as wind, decisive as lightning.'],
  ],
  fighter: [
    ['想要变强？那就到擂台上用拳头说话！','Want to get stronger? Step into the ring and prove it!'],
    ['格斗没有终点，下一个对手永远更强。','The path of the fighter never ends.'],
    ['胜负只在一瞬，接下我全力一击吧！','Victory is decided in a single frame!'],
  ],
  creature: [
    ['虽言语不通，但并肩作战的心意早已相通！','No words needed when hearts beat as one in battle!'],
    ['别小看毛茸茸的外表，认真起来连魔王也会发抖！','Never underestimate a cute face when it gets serious!'],
    ['向着更广阔的奇幻大陆出发吧！','Off to explore the boundless realms of wonder!'],
  ],
  mecha: [
    ['全系统上线，护盾充能 100%，随时投入战斗。','All systems nominal. Shields at 100%. Ready to deploy.'],
    ['冰冷的钢铁之下，依然跳动着守护的指令。','Beneath cold steel beats a directive to protect.'],
    ['协议三：保护搭档。','Protocol 3: Protect the partner.'],
  ],
  royal: [
    ['王冠之重，唯有肩负众生者方能承受。','Heavy lies the crown, borne for all who believe.'],
    ['优雅与决断，缺一不可。','Grace and resolve must walk hand in hand.'],
    ['以王国之名，开启崭新的纪元。','In the name of the realm, a new era begins.'],
  ],
  boss: [
    ['连我第一阶段都撑不过，也敢挑战最终王座？','You dare challenge the throne before seeing Phase Two?'],
    ['背景音乐突然响起合唱——你准备好受苦了吗？','When the Latin choir starts singing, prepare yourself.'],
    ['唯有真正的勇者，配得上成为我的对手。','Only a true champion deserves to stand before me.'],
  ],
  cowboy: [
    ['夕阳西下，总得有人去追逐地平线尽头的传说。','At sunset, someone has to chase the legend past the horizon.'],
    ['口袋里只剩一枚金币和一把旧枪，但这已经足够了。','One coin and a trusty sidearm — all I ever needed.'],
    ['路在脚下，自由比黄金更珍贵。','Freedom out on the frontier is worth more than gold.'],
  ],
  pixel: [
    ['不需要 4K 画质，几个像素也能点燃整个童年！','Who needs 4K when a handful of pixels sparks pure magic?'],
    ['投币继续！最高分记录今天由我刷新！','Insert coin to continue — new high score incoming!'],
    ['上上下下左右左右BA——冒险永不过时！','Up, Up, Down, Down, Left, Right, B, A — timeless adventure!'],
  ],
};

// Palette presets per archetype for non-curated characters
const PAL_SETS = {
  hero:     [['#f4cfa8','#3b2314','#dc2626','#2563eb','#1e3a8a','#0f172a','#fbbf24'],['#ecc4a4','#1e293b','#2563eb','#facc15','#0c4a6e','#090d16','#38bdf8'],['#f6d6c2','#92400e','#16a34a','#f59e0b','#14532d','#0f172a','#fde047']],
  knight:   [['#e8c4a6','#d97706','#334155','#facc15','#1e293b','#090d16','#e2e8f0'],['#f0d0bc','#1e293b','#1e3a8a','#cbd5e1','#172554','#09090b','#7dd3fc'],['#e5be9e','#7c2d12','#7f1d1d','#d97706','#450a0a','#1c1917','#cbd5e1']],
  mage:     [['#f6d8c6','#6b21a8','#4c1d95','#c084fc','#3b0764','#0f0720','#e879f9'],['#f4d6c4','#0369a1','#1e3a8a','#38bdf8','#0c4a6e','#090d16','#7dd3fc'],['#f2d0bc','#15803d','#065f46','#34d399','#064e3b','#090d16','#86efac']],
  gunner:   [['#e8bfa0','#292524','#334155','#f97316','#1e293b','#090d16','#94a3b8'],['#dfb594','#57534e','#3f6212','#eab308','#1f2937','#0c0a09','#cbd5e1'],['#f0cbb2','#18181b','#1e3a8a','#38bdf8','#0f172a','#09090b','#60a5fa']],
  ninja:    [['#f0cbb2','#18181b','#18181b','#dc2626','#3b0764','#09090b','#e2e8f0'],['#e5be9e','#1e293b','#0f172a','#38bdf8','#0c4a6e','#09090b','#7dd3fc'],['#f4d0bc','#581c87','#312e81','#f472b6','#4c1d95','#09090b','#f8fafc']],
  fighter:  [['#e5b896','#1c1917','#f8fafc','#dc2626','#7f1d1d','#1c0a0a','#f97316'],['#d6a076','#451a03','#b91c1c','#facc15','#991b1b','#0f172a','#fbbf24'],['#f4d0b8','#1e3a8a','#2563eb','#f8fafc','#1e3a8a','#090d16','#60a5fa']],
  creature: [['#facc15','#dc2626','#eab308','#ef4444','#0284c7','#1e3a8a','#fde047'],['#34d399','#065f46','#10b981','#facc15','#064e3b','#0f172a','#86efac'],['#f472b6','#9d174d','#ec4899','#fde047','#4c1d95','#1e1b4b','#f9a8d4'],['#60a5fa','#1e40af','#3b82f6','#f8fafc','#0c4a6e','#090d16','#7dd3fc']],
  mecha:    [['#cbd5e1','#38bdf8','#1e40af','#38bdf8','#0f172a','#09090b','#60a5fa'],['#d4d4d8','#f59e0b','#365314','#f59e0b','#1e293b','#090d16','#fbbf24'],['#e2e8f0','#dc2626','#7f1d1d','#facc15','#450a0a','#09090b','#f97316']],
  royal:    [['#f7d9c4','#facc15','#1d4ed8','#facc15','#1e3a8a','#312e81','#fde047'],['#f8dcd0','#581c87','#7e22ce','#f472b6','#4c1d95','#0f0720','#e879f9'],['#f5d5c0','#991b1b','#b91c1c','#fbbf24','#7f1d1d','#1c0a0a','#facc15']],
  boss:     [['#9ca3af','#dc2626','#18181b','#dc2626','#450a0a','#09090b','#ef4444'],['#cbd5e1','#a855f7','#312e81','#c084fc','#3b0764','#09090b','#a855f7'],['#a8a29e','#f97316','#292524','#f59e0b','#7c2d12','#0c0a09','#fbbf24']],
  cowboy:   [['#e5bc9c','#5c3d28','#78350f','#d97706','#9a3412','#291512','#d6d3d1'],['#dfb594','#292524','#44403c','#b91c1c','#7c2d12','#1c0a09','#e2e8f0']],
  pixel:    [['#f8fafc','#2563eb','#2563eb','#facc15','#0f172a','#1e1b4b','#38bdf8'],['#facc15','#dc2626','#16a34a','#facc15','#14532d','#090d16','#4ade80'],['#f9a8d4','#7c3aed','#9333ea','#38bdf8','#3b0764','#09090b','#f472b6']],
};

function attrTier(score) {
  if (score >= 120) return 4;
  if (score >= 102) return 3;
  if (score >= 86) return 2;
  if (score >= 70) return 1;
  return 0;
}

function calcCardScore(stats, tier, talents) {
  const avg = stats.reduce((a, b) => a + b, 0) / stats.length;
  const maxStat = Math.max(...stats);
  const talentBonus = talents.reduce((s, t) => s + t[2] * 3.5, 0);
  const raw = avg * 0.92 + maxStat * 0.25 + tier * 9 + talentBonus;
  return Math.round(Math.max(48, Math.min(220, raw)));
}

// Build unified character catalog
function buildCatalog() {
  const list = [];
  const byId = new Map();

  // 1. Hydrate curated legends first
  for (const c of CURATED_CHARACTERS) {
    let packMask = 0;
    for (const p of (c.packs || [])) packMask |= (PACK_BITS[p] || 0);
    const attrs = c.stats.map((score, i) => ({
      key: ATTR_NAMES[i].key,
      zh: ATTR_NAMES[i].zh,
      en: ATTR_NAMES[i].en,
      score,
      tier: attrTier(score),
    }));
    const score = calcCardScore(c.stats, c.tier, c.talents);
    const obj = {
      id: c.id,
      zh: c.zh,
      en: c.en,
      gameZh: c.gameZh,
      gameEn: c.gameEn,
      year: c.year || 0,
      yearKnown: !!c.year,
      region: c.region,
      packMask,
      tier: c.tier,
      gender: c.gender,
      roleZh: c.roleZh,
      roleEn: c.roleEn,
      arch: c.arch,
      pal: c.pal,
      quoteZh: c.quoteZh,
      quoteEn: c.quoteEn,
      attributes: attrs,
      talents: c.talents,
      score,
      sitelinks: c.tier === 4 ? 85 : c.tier === 3 ? 52 : 28,
      curated: true,
    };
    list.push(obj);
    byId.set(obj.id, obj);
  }

  // 2. Hydrate Wikidata characters deterministically
  const genderMap = ['M', 'F', 'X'];
  for (const row of WIKIDATA_CHARACTERS) {
    const [id, zh, en, gameZh, gameEn, year, sl, baseTier, gIdx, rIdx, aIdx, packMask, roleZh, roleEn] = row;
    if (byId.has(id)) continue;
    const arch = ARCHETYPES[aIdx] || 'hero';
    const region = REGIONS[rIdx] || 'US';
    const gender = genderMap[gIdx] || 'X';
    const rng = mulberry32(hashStr(id));

    // Tier-scaled base stats with archetype biases
    const baseMean = [54, 70, 84, 98, 114][baseTier] || 56;
    const bias = {
      hero:[6,2,8,6,6,8], knight:[12,0,2,2,10,-2], mage:[4,14,4,2,0,4],
      gunner:[8,8,4,4,6,2], ninja:[10,6,6,2,4,2], fighter:[14,-4,4,4,8,0],
      creature:[2,-4,12,8,4,10], mecha:[12,10,-2,2,10,-2], royal:[2,10,12,6,4,4],
      boss:[16,6,2,6,12,-8], cowboy:[6,4,8,4,8,6], pixel:[0,4,10,8,6,12],
    }[arch] || [0,0,0,0,0,0];

    const rawStats = bias.map((b, i) => {
      const spread = (rng() + rng() - 1) * 18;
      const fameBoost = i === 3 ? Math.min(24, Math.log2(sl + 1) * 4.2) : 0;
      return Math.round(Math.max(24, Math.min(baseTier >= 3 ? 124 : 108, baseMean + b + spread + fameBoost)));
    });
    const attrs = rawStats.map((score, i) => ({
      key: ATTR_NAMES[i].key,
      zh: ATTR_NAMES[i].zh,
      en: ATTR_NAMES[i].en,
      score,
      tier: attrTier(score),
    }));

    // Talents
    const pool = ARCH_TALENTS[arch] || ARCH_TALENTS.hero;
    const talentCount = baseTier >= 3 ? 3 : baseTier >= 1 ? 2 : (rng() > 0.35 ? 1 : 2);
    const chosenIdx = new Set();
    const talents = [];
    let guard = 0;
    while (talents.length < talentCount && guard++ < 20) {
      const idx = Math.floor(rng() * pool.length);
      if (chosenIdx.has(idx)) continue;
      chosenIdx.add(idx);
      const t = pool[idx];
      const tTier = Math.min(baseTier === 0 ? 1 : baseTier, t[2]);
      talents.push([t[0], t[1], tTier]);
    }

    // Quote
    const qPool = ARCH_QUOTES[arch] || ARCH_QUOTES.hero;
    const q = qPool[Math.floor(rng() * qPool.length)];

    // Palette
    const pPool = PAL_SETS[arch] || PAL_SETS.hero;
    const pal = pPool[Math.floor(rng() * pPool.length)];

    const score = calcCardScore(rawStats, baseTier, talents);
    const obj = {
      id, zh, en, gameZh, gameEn,
      year: year || 0,
      yearKnown: !!year,
      region,
      packMask,
      tier: baseTier,
      gender,
      roleZh, roleEn,
      arch,
      pal,
      quoteZh: q[0],
      quoteEn: q[1],
      attributes: attrs,
      talents,
      score,
      sitelinks: sl,
      curated: false,
    };
    list.push(obj);
    byId.set(id, obj);
  }

  // Assign global rank #1..N sorted by (tier desc, sitelinks desc, score desc)
  const ranked = [...list].sort((a, b) => (b.tier - a.tier) || (b.sitelinks - a.sitelinks) || (b.score - a.score));
  ranked.forEach((c, idx) => {
    c.rank = idx + 1;
    c.percentile = Math.max(0.04, ((idx + 1) / ranked.length) * 100);
  });

  return { list, byId };
}

const CATALOG = buildCatalog();
export const ALL_CHARACTERS = CATALOG.list;
export const CHAR_BY_ID = CATALOG.byId;
export const TOTAL_CHARACTERS = ALL_CHARACTERS.length;

// Tier buckets for fast O(1) weighted draws
const TIER_BUCKETS = [[], [], [], [], []];
for (const c of ALL_CHARACTERS) {
  TIER_BUCKETS[c.tier].push(c);
}

// Leveling curve
export function xpForLevel(lv) {
  return Math.round(40 + (lv - 1) * 28 + Math.pow(lv - 1, 1.35) * 10);
}

export function getEffectiveWeights(packId, level) {
  const pack = PACK_KINDS[packId] || PACK_KINDS.base;
  const w = [...pack.weights];
  if (packId === 'base') {
    // Leveling gently boosts high-rarity luck up to lv 50
    const bonus = Math.min(1, (level - 1) / 45);
    w[0] = Math.max(38, +(w[0] - bonus * 20).toFixed(2));
    w[1] = +(w[1] + bonus * 8).toFixed(2);
    w[2] = +(w[2] + bonus * 7.5).toFixed(2);
    w[3] = +(w[3] + bonus * 3.3).toFixed(2);
    w[4] = +(w[4] + bonus * 1.2).toFixed(2);
  }
  return w;
}

export function rollTier(weights) {
  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < weights.length; i++) {
    r -= weights[i];
    if (r <= 0) return i;
  }
  return 0;
}

export function drawOne(packId, level, ownedSet) {
  const pack = PACK_KINDS[packId] || PACK_KINDS.base;
  const weights = getEffectiveWeights(packId, level);
  const tier = rollTier(weights);

  let pool;
  if (pack.bit) {
    pool = TIER_BUCKETS[tier].filter((c) => (c.packMask & pack.bit) !== 0);
    // Fallback to nearest tier inside pack if sparse
    if (!pool.length) {
      for (let d = 1; d <= 4 && !pool.length; d++) {
        if (tier - d >= 0) pool = TIER_BUCKETS[tier - d].filter((c) => (c.packMask & pack.bit) !== 0);
        if (!pool.length && tier + d <= 4) pool = TIER_BUCKETS[tier + d].filter((c) => (c.packMask & pack.bit) !== 0);
      }
    }
  } else {
    pool = TIER_BUCKETS[tier];
  }
  if (!pool || !pool.length) pool = ALL_CHARACTERS;

  // Gentle duplicate protection (25% reroll chance if already owned) so collection feels snappy
  let pick = pool[Math.floor(Math.random() * pool.length)];
  if (ownedSet && ownedSet.has(pick.id) && pool.length > 4 && Math.random() < 0.35) {
    const alt = pool[Math.floor(Math.random() * pool.length)];
    if (!ownedSet.has(alt.id)) pick = alt;
  }
  return pick;
}

// ======================== TROPHY SYSTEM ========================
export const TROPHY_GRADES = ['white', 'blue', 'purple', 'orange', 'prism'];
export const TROPHY_REWARDS = {
  white:  { pack: 'rare',   qty: 1, coins: 60 },
  blue:   { pack: 'nintendo', qty: 1, coins: 120 },
  purple: { pack: 'gold',   qty: 1, coins: 220 },
  orange: { pack: 'gold',   qty: 2, coins: 380 },
  prism:  { pack: 'mythic', qty: 1, coins: 600 },
};

export const TROPHY_TRACKS = [
  { id: 'draws',   zh: '撕包狂魔', en: 'Pack Ripper',    goalZh: n => `累计开启 ${n} 包`,        goalEn: n => `Open ${n} packs`,          steps: [[10,0],[50,1],[150,2],[400,3],[1000,4]], val: s => s.draws },
  { id: 'unique',  zh: '游界图鉴', en: 'Archivist',      goalZh: n => `收集 ${n} 名不同角色`,    goalEn: n => `Collect ${n} unique souls`, steps: [[15,0],[60,1],[180,2],[500,3],[1200,4]], val: s => s.unique },
  { id: 'level',   zh: '传奇等级', en: 'Ascension',      goalZh: n => `账号升至 ${n} 级`,        goalEn: n => `Reach Level ${n}`,         steps: [[3,0],[10,1],[25,2],[50,3],[100,4]],    val: s => s.level },
  { id: 'sr',      zh: '紫色星耀', en: 'Amethyst Haul',  goalZh: n => `拥有 ${n} 张 SR 角色`,    goalEn: n => `Own ${n} SR cards`,        steps: [[3,0],[15,1],[45,2],[100,3],[160,4]],   val: s => s.tiers[2] },
  { id: 'ssr',     zh: '黄金殿堂', en: 'Golden Hall',    goalZh: n => `拥有 ${n} 张 SSR 角色`,   goalEn: n => `Own ${n} SSR cards`,       steps: [[1,1],[5,2],[15,3],[35,4]],             val: s => s.tiers[3] },
  { id: 'ur',      zh: '至臻神话', en: 'Pantheon',       goalZh: n => `拥有 ${n} 张 UR 至臻`,    goalEn: n => `Own ${n} UR legends`,      steps: [[1,2],[5,3],[15,4]],                    val: s => s.tiers[4] },
  { id: 'rainbow', zh: '五彩全家福', en: 'Full Spectrum', goalZh: n => `集齐全部 ${n} 种稀有度`,  goalEn: n => `Collect all ${n} rarities`, steps: [[5,2]],                                val: s => s.tiers.filter(x => x > 0).length },
  { id: 'games',   zh: '跨界玩家', en: 'World Hopper',   goalZh: n => `收集来自 ${n} 款不同作品`, goalEn: n => `Collect from ${n} games`,  steps: [[10,0],[40,1],[120,2],[300,3],[600,4]], val: s => s.games },
  { id: 'cn',      zh: '国产之光', en: 'Eastern Pride',  goalZh: n => `收集 ${n} 名国产游戏角色`, goalEn: n => `Collect ${n} Chinese game souls`, steps: [[3,0],[10,1],[20,2],[30,3]],      val: s => s.cnCount },
  { id: 'retro',   zh: '复古玩家', en: 'Retro Veteran',  goalZh: n => `收集 ${n} 名 20 世纪角色`, goalEn: n => `Collect ${n} 1978–99 icons`, steps: [[5,0],[25,1],[80,2],[200,3],[400,4]], val: s => s.retroCount },
  { id: 'regions', zh: '全球巡礼', en: 'Globe Trotter',  goalZh: n => `集齐 ${n} 个国家/地区作品`, goalEn: n => `Collect from ${n} regions`, steps: [[4,0],[7,1],[10,2]],                  val: s => s.regions },
  { id: 'favs',    zh: '真爱本命', en: 'True Fan',       goalZh: n => `收藏 ${n} 张本命卡`,      goalEn: n => `Favorite ${n} cards`,      steps: [[3,0],[12,1],[30,2]],                   val: s => s.favs },
];

// ======================== SAVE & PROGRESSION STATE ========================
const SAVE_KEY = 'gameverse_cards_save_v1';
const SHELF_INTERVAL_MS = 15 * 60 * 1000; // 15 min market refresh
const FREE_CLAIM_MS = 30 * 60 * 1000;     // 30 min free market pack

function defaultSave() {
  return {
    draws: 0,
    level: 1,
    xp: 0,
    coins: 200, // Starter shards so players can try Market right away!
    chests: 1,  // 1 welcome chest ready to open!
    inventory: {
      rare: 1,
      cn: 1,
    },
    owned: {},       // { [id]: { count, firstAt, fav } }
    order: [],       // array of ids in acquisition order
    claimedTrophies: {}, // { `${trackId}:${stepIdx}`: true }
    freeClaimAt: 0,
    shelfSeed: Math.floor(Date.now() / SHELF_INTERVAL_MS),
    shelfBought: {}, // { `${shelfSeed}:${slotIdx}`: true }
    dailyGiftDay: '',
    sound: true,
    lang: (navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en',
    activePack: 'base',
    batchSize: 1,
  };
}

function isPlainObj(v) {
  return !!v && typeof v === 'object' && !Array.isArray(v);
}

function clampInt(v, fallback, min = 0, max = 1e12) {
  if (typeof v !== 'number' || !Number.isFinite(v)) return fallback;
  return Math.max(min, Math.min(max, Math.floor(v)));
}

export function sanitizeSave(raw, { strict = false } = {}) {
  const base = defaultSave();
  if (!isPlainObj(raw)) {
    if (strict) throw new Error('Save root must be a JSON object');
    return base;
  }
  if (strict && !isPlainObj(raw.owned)) {
    throw new Error('Save missing valid owned object');
  }

  const out = { ...base };
  out.draws = clampInt(raw.draws, base.draws, 0, 1e8);
  out.level = clampInt(raw.level, base.level, 1, 9999);
  out.xp = clampInt(raw.xp, base.xp, 0, 1e9);
  out.coins = clampInt(raw.coins, base.coins, 0, 1e9);
  out.chests = clampInt(raw.chests, base.chests, 0, 1e6);
  out.freeClaimAt = clampInt(raw.freeClaimAt, 0, 0, 1e15);
  out.shelfSeed = clampInt(raw.shelfSeed, base.shelfSeed, 0, 1e12);
  out.dailyGiftDay = typeof raw.dailyGiftDay === 'string' && raw.dailyGiftDay.length <= 24 ? raw.dailyGiftDay : '';
  out.sound = typeof raw.sound === 'boolean' ? raw.sound : base.sound;
  out.lang = raw.lang === 'zh' || raw.lang === 'en' ? raw.lang : base.lang;
  out.batchSize = raw.batchSize === 1 || raw.batchSize === 5 || raw.batchSize === 10 ? raw.batchSize : 1;

  // Validate inventory: ONLY known non-base pack IDs with finite positive integer stock
  const inv = {};
  if (isPlainObj(raw.inventory)) {
    for (const [k, v] of Object.entries(raw.inventory)) {
      if (k !== 'base' && Object.prototype.hasOwnProperty.call(PACK_KINDS, k)) {
        const qty = clampInt(v, 0, 0, 99999);
        if (qty > 0) inv[k] = qty;
      }
    }
  } else if (!strict) {
    Object.assign(inv, base.inventory);
  }
  out.inventory = inv;

  out.activePack = (typeof raw.activePack === 'string' && Object.prototype.hasOwnProperty.call(PACK_KINDS, raw.activePack))
    ? (raw.activePack === 'base' || (out.inventory[raw.activePack] > 0) ? raw.activePack : 'base')
    : 'base';

  // Validate owned records: ONLY known character IDs with valid plain object schema
  const owned = {};
  if (isPlainObj(raw.owned)) {
    for (const [id, rec] of Object.entries(raw.owned)) {
      if (!CHAR_BY_ID.has(id) || !isPlainObj(rec)) continue;
      const count = clampInt(rec.count, 1, 1, 999999);
      const firstAt = clampInt(rec.firstAt, Date.now(), 0, 1e15);
      const fav = Boolean(rec.fav);
      owned[id] = { count, firstAt, fav };
    }
  }
  out.owned = owned;

  // Validate order array: deduplicated, synced strictly with owned
  const seen = new Set();
  const order = [];
  if (Array.isArray(raw.order)) {
    for (const id of raw.order) {
      if (typeof id === 'string' && Object.prototype.hasOwnProperty.call(owned, id) && !seen.has(id)) {
        seen.add(id);
        order.push(id);
      }
    }
  }
  for (const id of Object.keys(owned)) {
    if (!seen.has(id)) {
      seen.add(id);
      order.push(id);
    }
  }
  out.order = order;

  // Validate claimedTrophies & shelfBought boolean maps
  const validTracks = new Set(TROPHY_TRACKS.map((t) => t.id));
  const claimedTrophies = {};
  if (isPlainObj(raw.claimedTrophies)) {
    for (const [k, v] of Object.entries(raw.claimedTrophies)) {
      const [tid, idxStr] = k.split(':');
      if (v === true && validTracks.has(tid) && /^\d+$/.test(idxStr || '')) {
        claimedTrophies[k] = true;
      }
    }
  }
  out.claimedTrophies = claimedTrophies;

  const shelfBought = {};
  if (isPlainObj(raw.shelfBought)) {
    for (const [k, v] of Object.entries(raw.shelfBought)) {
      if (v === true && /^\d+:\d+$/.test(k)) {
        shelfBought[k] = true;
      }
    }
  }
  out.shelfBought = shelfBought;

  // Ensure draws is at least sum of owned copies if consistent
  const totalCopies = Object.values(owned).reduce((s, r) => s + r.count, 0);
  if (out.draws < totalCopies) out.draws = totalCopies;

  return out;
}

export function validateSaveJSON(jsonText) {
  const parsed = JSON.parse(String(jsonText));
  return sanitizeSave(parsed, { strict: true });
}

export function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return defaultSave();
    const parsed = JSON.parse(raw);
    return sanitizeSave(parsed, { strict: false });
  } catch {
    return defaultSave();
  }
}

export function persistSave(save) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
    return true;
  } catch (e) {
    console.warn('Save failed:', e);
    return false;
  }
}

// Endgame Star Shard Exchange costs for crafting uncollected souls directly
export const CRAFT_COSTS = [35, 90, 240, 650, 1600];

export function craftMissingCard(save, charId) {
  const char = CHAR_BY_ID.get(charId);
  if (!char || save.owned[charId]) return null;
  const cost = CRAFT_COSTS[char.tier] ?? 1600;
  if (save.coins < cost) return null;
  save.coins -= cost;
  save.owned[charId] = { count: 1, firstAt: Date.now(), fav: false };
  if (!Array.isArray(save.order)) save.order = [];
  save.order.push(charId);
  return { char, cost };
}

export function computeStats(save) {
  const tiers = [0, 0, 0, 0, 0];
  const games = new Set();
  const regions = new Set();
  let cnCount = 0;
  let retroCount = 0;
  let favs = 0;
  const ids = Object.keys(save.owned || {});
  for (const id of ids) {
    const c = CHAR_BY_ID.get(id);
    const rec = save.owned[id];
    if (!c || !rec) continue;
    tiers[c.tier]++;
    games.add(c.gameEn);
    regions.add(c.region);
    if ((c.packMask & PACK_BITS.cn) !== 0) cnCount++;
    if (c.yearKnown && c.year > 0 && c.year <= 1999) retroCount++;
    if (rec.fav) favs++;
  }
  return {
    draws: save.draws,
    unique: ids.length,
    level: save.level,
    tiers,
    games: games.size,
    regions: regions.size,
    cnCount,
    retroCount,
    favs,
  };
}

export function recordPull(save, char) {
  save.draws++;
  const existed = !!save.owned[char.id];
  if (!existed) {
    save.owned[char.id] = { count: 1, firstAt: Date.now(), fav: false };
    save.order.push(char.id);
  } else {
    save.owned[char.id].count++;
  }
  // XP & Coins
  const xpGain = [12, 24, 48, 95, 220][char.tier] + (existed ? 0 : 18);
  const coinGain = [10, 18, 35, 75, 160][char.tier] + (existed ? 8 : 0);
  save.xp += xpGain;
  save.coins += coinGain;

  let leveledUp = false;
  while (save.xp >= xpForLevel(save.level)) {
    save.xp -= xpForLevel(save.level);
    save.level++;
    save.chests++;
    leveledUp = true;
  }
  return { isNew: !existed, xpGain, coinGain, leveledUp };
}

export function openLevelChest(save) {
  if (save.chests <= 0) return null;
  save.chests--;
  const themedPool = ['nintendo', 'jrpg', 'western', 'souls', 'fighter', 'indie', 'cn', 'retro'];
  const r = Math.random();
  let packId = 'rare';
  let qty = 1;
  if (r < 0.14) { packId = 'gold'; qty = 1; }
  else if (r < 0.45) { packId = 'rare'; qty = 1; }
  else { packId = themedPool[Math.floor(Math.random() * themedPool.length)]; qty = 2; }
  const coins = 80 + save.level * 12;
  save.inventory[packId] = (save.inventory[packId] || 0) + qty;
  save.coins += coins;
  return { packId, qty, coins };
}

export function getMarketShelf(now = Date.now()) {
  const seed = Math.floor(now / SHELF_INTERVAL_MS);
  const nextRefresh = (seed + 1) * SHELF_INTERVAL_MS;
  const rng = mulberry32(seed * 2654435761);
  const themed = ['nintendo', 'jrpg', 'western', 'souls', 'fighter', 'indie', 'cn', 'retro'];
  // Shuffle deterministically
  const shuffled = [...themed].sort(() => rng() - 0.5);
  const slots = [
    { slot: 0, packId: shuffled[0], discount: 0.85 },
    { slot: 1, packId: shuffled[1], discount: 1.0 },
    { slot: 2, packId: shuffled[2], discount: 1.0 },
    { slot: 3, packId: 'rare',      discount: rng() < 0.4 ? 0.8 : 1.0 },
    { slot: 4, packId: 'gold',      discount: rng() < 0.25 ? 0.85 : 1.0 },
    { slot: 5, packId: rng() < 0.35 ? 'mythic' : shuffled[3], discount: 1.0 },
  ].map((s) => ({
    ...s,
    price: Math.round(PACK_KINDS[s.packId].cost * s.discount),
  }));
  return { seed, nextRefresh, slots };
}

export function getFreeClaimRemaining(save, now = Date.now()) {
  return Math.max(0, (save.freeClaimAt || 0) + FREE_CLAIM_MS - now);
}

export function claimFreeMarketPack(save, now = Date.now()) {
  if (getFreeClaimRemaining(save, now) > 0) return null;
  save.freeClaimAt = now;
  const themed = ['nintendo', 'jrpg', 'western', 'souls', 'fighter', 'indie', 'cn', 'retro', 'rare'];
  const pick = themed[Math.floor(Math.random() * themed.length)];
  save.inventory[pick] = (save.inventory[pick] || 0) + 1;
  return pick;
}

export function checkNewTrophies(save) {
  const stats = computeStats(save);
  const unlocked = [];
  for (const track of TROPHY_TRACKS) {
    const val = track.val(stats);
    track.steps.forEach(([goal, gradeIdx], idx) => {
      const key = `${track.id}:${idx}`;
      if (!save.claimedTrophies[key] && val >= goal) {
        save.claimedTrophies[key] = true;
        const grade = TROPHY_GRADES[gradeIdx];
        const rew = TROPHY_REWARDS[grade];
        save.inventory[rew.pack] = (save.inventory[rew.pack] || 0) + rew.qty;
        save.coins += rew.coins;
        unlocked.push({ track, goal, grade, reward: rew });
      }
    });
  }
  return unlocked;
}

export function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

export function claimDailyGift(save) {
  const today = todayKey();
  if (save.dailyGiftDay === today) return null;
  save.dailyGiftDay = today;
  save.inventory.gold = (save.inventory.gold || 0) + 1;
  save.inventory.rare = (save.inventory.rare || 0) + 2;
  save.coins += 150;
  return { gold: 1, rare: 2, coins: 150 };
}

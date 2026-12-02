// Hand-curated Elite Video Game Character Roster (160+ Iconic Legends across all eras & cultures)
// Each entry enriches or augments the Wikidata-harvested global library with bespoke quotes,
// signature skills/talents, lore-accurate 6-axis stats, and custom pixel-art appearance palettes.
//
// Format:
//   id, zh, en, gameZh, gameEn, year, region ('JP'|'US'|'EU'|'CN'|'CA'|'PL'|'SE'|'FR'|'AU'|'UK'),
//   packs (array of themed pack tags), tier (1=R,2=SR,3=SSR,4=UR), gender ('M'|'F'|'X'),
//   roleZh, roleEn, arch (pixel archetype), pal ([skin, hair, primary, accent, bgTop, bgBot, weapon]),
//   quoteZh, quoteEn, stats ([combat, intellect, charisma, fame, resolve, fate]),
//   talents ([[zh, en, tier], ...])

export const CURATED_CHARACTERS = [
  // ======================== UR PANTHEON (Gaming Mt. Rushmore) ========================
  {
    id:"Q12379", zh:"马力欧", en:"Mario", gameZh:"超级马力欧", gameEn:"Super Mario", year:1981, region:"JP",
    packs:["nintendo","retro"], tier:4, gender:"M", roleZh:"蘑菇王国英雄", roleEn:"Hero of the Mushroom Kingdom",
    arch:"hero", pal:["#f4c7a1","#4a2c18","#e52521","#1d4ed8","#5bb5ff","#2a75d3","#ffd700"],
    quoteZh:"出发吧！It's-a me, Mario!", quoteEn:"Let's-a go! It's-a me, Mario!",
    stats:[88,80,118,138,108,125],
    talents:[["超级跳跃","Super Jump",4],["无敌星","Super Star",4],["跨界全能","All-Star Legend",3]]
  },
  {
    id:"Q568557", zh:"林克", en:"Link", gameZh:"塞尔达传说", gameEn:"The Legend of Zelda", year:1986, region:"JP",
    packs:["nintendo","retro","jrpg"], tier:4, gender:"M", roleZh:"勇气三角勇者", roleEn:"Hero of Hyrule",
    arch:"knight", pal:["#f5cfa8","#e6b94c","#2d8a4e","#3b82f6","#3d7a64","#1a3a3a","#7dd3fc"],
    quoteZh:"……（拔出大师之剑，静待海拉鲁的晨光）", quoteEn:"... (Draws the Master Sword in silence)",
    stats:[108,96,105,132,126,112],
    talents:[["大师之剑","Master Sword",4],["勇气三角","Triforce of Courage",4],["林克时间","Flurry Rush",3]]
  },
  {
    id:"Q9351", zh:"皮卡丘", en:"Pikachu", gameZh:"宝可梦", gameEn:"Pokémon", year:1996, region:"JP",
    packs:["nintendo","retro","jrpg"], tier:4, gender:"X", roleZh:"电气鼠搭档", roleEn:"Electric Mouse Partner",
    arch:"creature", pal:["#facc15","#292524","#facc15","#ef4444","#3b4cca","#1e2952","#fef08a"],
    quoteZh:"皮卡——丘！（十万伏特的羁绊永不熄灭）", quoteEn:"Pika—chu! (A bond charged with 100,000 volts)",
    stats:[92,82,135,140,104,122],
    talents:[["十万伏特","Thunderbolt",4],["全民图腾","Global Icon",4],["电光一闪","Quick Attack",2]]
  },
  {
    id:"Q211827", zh:"刺猬索尼克", en:"Sonic the Hedgehog", gameZh:"刺猬索尼克", gameEn:"Sonic the Hedgehog", year:1991, region:"JP",
    packs:["retro","nintendo"], tier:4, gender:"M", roleZh:"音速蓝色疾风", roleEn:"Blue Blur of Speed",
    arch:"creature", pal:["#f3c69f","#1d4ed8","#2563eb","#ef4444","#0ea5e9","#1e3a8a","#fde047"],
    quoteZh:"太慢了！只要风还在吹，我就不会停下脚步。", quoteEn:"Gotta go fast! Live and learn!",
    stats:[102,84,116,134,106,114],
    talents:[["超音速冲刺","Super Sonic Speed",4],["混沌翡翠","Chaos Emeralds",4],["旋转冲锋","Spin Dash",3]]
  },
  {
    id:"Q1054289", zh:"吃豆人", en:"Pac-Man", gameZh:"吃豆人", gameEn:"Pac-Man", year:1980, region:"JP",
    packs:["retro"], tier:4, gender:"M", roleZh:"街机迷宫先锋", roleEn:"Arcade Maze Pioneer",
    arch:"pixel", pal:["#facc15","#facc15","#facc15","#ef4444","#0f172a","#1e1b4b","#ffffff"],
    quoteZh:"Waka-waka-waka……吞下能量豆，反客为主！", quoteEn:"Waka-waka-waka... Eat the Power Pellet!",
    stats:[76,84,112,136,98,128],
    talents:[["黄金时代鼻祖","Arcade Genesis",4],["能量豆反杀","Power Pellet",3],["迷宫直觉","Maze Instinct",2]]
  },
  {
    id:"Q494494", zh:"克劳德·斯特莱夫", en:"Cloud Strife", gameZh:"最终幻想VII", gameEn:"Final Fantasy VII", year:1997, region:"JP",
    packs:["jrpg","retro"], tier:4, gender:"M", roleZh:"前神罗战士", roleEn:"Ex-SOLDIER Mercenary",
    arch:"knight", pal:["#f3d2b8","#f3d04f","#272a3c","#60a5fa","#0f2c3a","#1b1f3a","#cbd5e1"],
    quoteZh:"没兴趣……不过，我会替你活下去。", quoteEn:"Not interested... Still, I am your living legacy.",
    stats:[118,92,115,126,112,86],
    talents:[["破坏剑","Buster Sword",4],["超究武神霸斩","Omnislash",4],["魔晄强化","Mako Infusion",3]]
  },
  {
    id:"Q19355", zh:"劳拉·克劳馥", en:"Lara Croft", gameZh:"古墓丽影", gameEn:"Tomb Raider", year:1996, region:"UK",
    packs:["western","retro"], tier:4, gender:"F", roleZh:"传奇考古冒险家", roleEn:"Legendary Tomb Raider",
    arch:"gunner", pal:["#ebc2a2","#4a2e1e","#1e6f78","#78350f","#2c4a3e","#152420","#d4d4d8"],
    quoteZh:"遗迹从不等待懦夫，真相藏在悬崖尽头。", quoteEn:"A famous explorer once said that the extraordinary is in what we do.",
    stats:[104,112,118,130,120,104],
    talents:[["双枪绝技","Dual Pistols",3],["古墓破译","Ancient Scholar",3],["绝境求生","Survivor's Grit",4]]
  },
  {
    id:"Q1047471", zh:"奎托斯", en:"Kratos", gameZh:"战神", gameEn:"God of War", year:2005, region:"US",
    packs:["western","souls"], tier:4, gender:"M", roleZh:"斯巴达之魂·战神", roleEn:"Ghost of Sparta",
    arch:"boss", pal:["#e5e7eb","#3f3f46","#7f1d1d","#d97706","#451a03","#1c1917","#f97316"],
    quoteZh:"不要抱歉，要变得更好。男孩！", quoteEn:"Do not be sorry. Be better. Boy!",
    stats:[136,90,108,128,132,74],
    talents:[["混沌之刃","Blades of Chaos",4],["斯巴达之怒","Spartan Rage",4],["弑神者","God Slayer",4]]
  },
  {
    id:"Q840319", zh:"士官长", en:"Master Chief", gameZh:"光环", gameEn:"Halo", year:2001, region:"US",
    packs:["western"], tier:4, gender:"M", roleZh:"斯巴达-117", roleEn:"Spartan-117",
    arch:"mecha", pal:["#d4d4d8","#f59e0b","#3f6212","#f59e0b","#1e3a5f","#0f172a","#38bdf8"],
    quoteZh:"长官，我正在结束这场战斗。", quoteEn:"Sir, finishing this fight.",
    stats:[124,102,106,126,128,124],
    talents:[["雷神锤护甲","Mjolnir Armor",4],["被选中的运气","Impossible Luck",4],["星盟克星","Demon of the Covenant",3]]
  },
  {
    id:"Q852126", zh:"固蛇", en:"Solid Snake", gameZh:"合金装备", gameEn:"Metal Gear Solid", year:1987, region:"JP",
    packs:["retro","souls","western"], tier:4, gender:"M", roleZh:"传奇潜行特工", roleEn:"Legendary Tactical Espionage Agent",
    arch:"gunner", pal:["#e8c4a6","#3b2f2f","#334155","#64748b","#1e293b","#090d16","#94a3b8"],
    quoteZh:"久等了吧？战争变了。", quoteEn:"Kept you waiting, huh?",
    stats:[114,116,112,122,126,96],
    talents:[["战术潜行","CQC & Stealth",4],["纸箱伪装","Cardboard Box",3],["传奇克隆体","Les Enfants Terribles",3]]
  },
  {
    id:"Q151835", zh:"利维亚的杰洛特", en:"Geralt of Rivia", gameZh:"巫师", gameEn:"The Witcher", year:2007, region:"PL",
    packs:["western","souls"], tier:4, gender:"M", roleZh:"白狼猎魔人", roleEn:"The White Wolf",
    arch:"knight", pal:["#e5d5c5","#f1f5f9","#27272a","#b45309","#1e293b","#2d1b2e","#e2e8f0"],
    quoteZh:"邪恶就是邪恶，不论大小。来局昆特牌吧？", quoteEn:"Evil is evil. Lesser, greater, middling... How about a round of Gwent?",
    stats:[122,108,116,124,118,92],
    talents:[["钢银双剑","Steel & Silver",4],["法印大师","Witcher Signs",3],["昆特牌瘾","Gwent Master",3]]
  },
  {
    id:"Q19960506", zh:"史蒂夫", en:"Steve", gameZh:"我的世界", gameEn:"Minecraft", year:2009, region:"SE",
    packs:["indie","western"], tier:4, gender:"M", roleZh:"方块创世旅人", roleEn:"Block-World Builder",
    arch:"pixel", pal:["#c68b59","#3d2616","#06b6d4","#3b3286","#38bdf8","#15803d","#22d3ee"],
    quoteZh:"先撸一棵树，然后建造整个宇宙。", quoteEn:"Punch a tree first. Then build a universe.",
    stats:[128,110,104,136,124,116],
    talents:[["无限背包力","Infinite Inventory",4],["红石创世","Redstone Architect",4],["钻石镐","Diamond Pickaxe",3]]
  },
  {
    id:"Q59528479", zh:"亚瑟·摩根", en:"Arthur Morgan", gameZh:"荒野大镖客：救赎2", gameEn:"Red Dead Redemption 2", year:2018, region:"US",
    packs:["western"], tier:4, gender:"M", roleZh:"范德林德帮枪手", roleEn:"Outlaw Seeking Redemption",
    arch:"cowboy", pal:["#e5bc9c","#5c3d28","#78350f","#b45309","#9a3412","#291512","#d6d3d1"],
    quoteZh:"我们是时代遗留的亡命徒，但至少，我把善意留给了明天。", quoteEn:"We're thieves in a world that don't want us no more. You're a good man, Arthur.",
    stats:[110,94,124,124,130,68],
    talents:[["死神之眼","Dead Eye",4],["救赎之光","High Honor",4],["西部传奇","Outlaw for Life",3]]
  },
  {
    id:"Q28922668", zh:"寄叶二号B型 (2B)", en:"2B (YoRHa No.2 Type B)", gameZh:"尼尔：机械纪元", gameEn:"NieR: Automata", year:2017, region:"JP",
    packs:["jrpg","souls"], tier:4, gender:"F", roleZh:"寄叶战斗人造人", roleEn:"YoRHa Combat Android",
    arch:"ninja", pal:["#f5ebe0","#f1f5f9","#18181b","#e2e8f0","#334155","#0f172a","#f8fafc"],
    quoteZh:"一切存在皆为毁灭而设计……但能与你并肩，真好。", quoteEn:"Everything that lives is designed to end. Glory to Mankind.",
    stats:[122,102,126,120,118,72],
    talents:[["白之契约","Virtuous Contract",4],["黑匣超频","Black Box Core",3],["机械诗篇","Weight of the World",4]]
  },
  {
    id:"Q318193", zh:"戈登·弗里曼", en:"Gordon Freeman", gameZh:"半衰期", gameEn:"Half-Life", year:1998, region:"US",
    packs:["western","retro"], tier:4, gender:"M", roleZh:"理论物理学家", roleEn:"Theoretical Physicist",
    arch:"mecha", pal:["#ecc5a8","#4a2e1a","#ea580c","#1e293b","#374151","#111827","#f97316"],
    quoteZh:"……（默默举起撬棍，撬动整个FPS游戏史）", quoteEn:"... (Raises the iconic crowbar in silence)",
    stats:[106,132,102,124,122,108],
    talents:[["物理学圣剑","The Crowbar",4],["HEV防护服","HEV Suit Mark V",3],["MIT博士","MIT Theoretical PhD",4]]
  },
  {
    id:"Q2071422", zh:"萨姆斯·阿兰", en:"Samus Aran", gameZh:"银河战士", gameEn:"Metroid", year:1986, region:"JP",
    packs:["nintendo","retro"], tier:4, gender:"F", roleZh:"星际赏金猎人", roleEn:"Intergalactic Bounty Hunter",
    arch:"mecha", pal:["#f4cfa8","#facc15","#ea580c","#dc2626","#1e1b4b","#090d16","#34d399"],
    quoteZh:"最后一只密特罗德已被捕获，银河重归和平。", quoteEn:"The last Metroid is in captivity. The galaxy is at peace.",
    stats:[124,104,108,120,124,96],
    talents:[["能量装甲","Power Suit",4],["螺旋攻击","Screw Attack",3],["类银河城之母","Metroidvania Pioneer",4]]
  },
  {
    id:"Q162506", zh:"星之卡比", en:"Kirby", gameZh:"星之卡比", gameEn:"Kirby", year:1992, region:"JP",
    packs:["nintendo","retro"], tier:4, gender:"X", roleZh:"粉色恶魔·星之战士", roleEn:"Pink Star Warrior",
    arch:"creature", pal:["#fda4af","#fb7185","#f9a8d4","#e11d48","#7dd3fc","#c084fc","#fde047"],
    quoteZh:"Poyo！（微笑着吞噬古神，然后美美睡上一觉）", quoteEn:"Poyo! (Casually inhales an eldritch god)",
    stats:[138,76,128,124,112,130],
    talents:[["无限吞噬复制","Copy Ability",4],["粉色恶魔","Cosmic Devourer",4],["传送之星","Warp Star",3]]
  },
  {
    id:"Q1062052", zh:"隆", en:"Ryu", gameZh:"街头霸王", gameEn:"Street Fighter", year:1987, region:"JP",
    packs:["fighter","retro"], tier:4, gender:"M", roleZh:"求道格斗家", roleEn:"Wandering World Warrior",
    arch:"fighter", pal:["#e5b896","#1c1917","#f8fafc","#dc2626","#991b1b","#1e1b4b","#60a5fa"],
    quoteZh:"答案，就在战斗之中！波动拳！", quoteEn:"The answer lies in the heart of battle! Hadouken!",
    stats:[122,94,110,126,130,98],
    talents:[["波动拳","Hadouken",4],["无之波动","Power of Nothingness",4],["升龙拳","Shoryuken",3]]
  },
  {
    id:"Q655029", zh:"萨菲罗斯", en:"Sephiroth", gameZh:"最终幻想VII", gameEn:"Final Fantasy VII", year:1997, region:"JP",
    packs:["jrpg","retro"], tier:4, gender:"M", roleZh:"单翼天使", roleEn:"One-Winged Angel",
    arch:"boss", pal:["#f3e8e2","#e2e8f0","#18181b","#94a3b8","#450a0a","#09090b","#e2e8f0"],
    quoteZh:"我绝不会……成为回忆。", quoteEn:"I will never be a memory.",
    stats:[136,114,122,124,116,78],
    talents:[["正宗太刀","Masamune",4],["超新星","Supernova",4],["单翼天使","One-Winged Angel",4]]
  },
  {
    id:"Q830447", zh:"但丁", en:"Dante", gameZh:"鬼泣", gameEn:"Devil May Cry", year:2001, region:"JP",
    packs:["souls","fighter"], tier:4, gender:"M", roleZh:"传奇恶魔猎人", roleEn:"Legendary Devil Hunter",
    arch:"knight", pal:["#f0cfb8","#e2e8f0","#b91c1c","#18181b","#450a0a","#18181b","#cbd5e1"],
    quoteZh:"Jackpot！来点披萨和摇滚，派对才刚开始。", quoteEn:"Jackpot! Let's rock, baby!",
    stats:[132,96,126,120,118,108],
    talents:[["皇室护卫","Royal Guard",4],["魔人化","Sin Devil Trigger",4],["华丽SSS连段","Smokin' Sexy Style",4]]
  },
  {
    id:"Q3176734", zh:"里昂·S·肯尼迪", en:"Leon S. Kennedy", gameZh:"生化危机", gameEn:"Resident Evil", year:1998, region:"JP",
    packs:["souls","retro"], tier:4, gender:"M", roleZh:"美国特工·生化克星", roleEn:"Raccoon City Survivor & Agent",
    arch:"gunner", pal:["#f1ceb2","#a17a4e","#273449","#92400e","#1f2937","#090d16","#cbd5e1"],
    quoteZh:"他们都去打宾果了吗？我绝不让浣熊市的噩梦重演。", quoteEn:"Where's everyone going? Bingo?",
    stats:[114,104,124,122,122,102],
    talents:[["回旋踢大师","Roundhouse Kick",3],["载具杀手","Vehicle Curse",3],["绝境特工","Biohazard Veteran",4]]
  },
  {
    id:"Q22908660", zh:"杉斯", en:"Sans", gameZh:"传说之下", gameEn:"Undertale", year:2015, region:"US",
    packs:["indie"], tier:4, gender:"M", roleZh:"雪镇怠惰骷髅", roleEn:"Sentry of Snowdin",
    arch:"pixel", pal:["#f8fafc","#f8fafc","#2563eb","#1e293b","#0f172a","#1e1b4b","#38bdf8"],
    quoteZh:"今天真是美好的一天……像你这样的孩子，应该在地狱里燃烧。", quoteEn:"It's a beautiful day outside... You're gonna have a bad time.",
    stats:[126,124,126,122,108,118],
    talents:[["业报审判","KARMA Retribution",4],["加斯特冲击波","Gaster Blaster",4],["时空洞察","Timeline Awareness",4]]
  },
  {
    id:"Q23661345", zh:"毁灭战士", en:"Doom Slayer", gameZh:"毁灭战士", gameEn:"DOOM", year:1993, region:"US",
    packs:["western","retro"], tier:4, gender:"M", roleZh:"地狱行者", roleEn:"Hell Walker",
    arch:"mecha", pal:["#d4a373","#3f2e21","#365314","#dc2626","#7f1d1d","#1c0a0a","#f97316"],
    quoteZh:"撕裂与粉碎，直至终结。", quoteEn:"Rip and tear, until it is done.",
    stats:[138,88,104,122,136,104],
    talents:[["超级霰弹枪","Super Shotgun",4],["恶魔恐惧之源","Only Thing They Fear",4],["不灭狂怒","Eternal Rage",4]]
  },
  {
    id:"Q111386694", zh:"米凯拉的锋刃·玛莲妮亚", en:"Malenia, Blade of Miquella", gameZh:"艾尔登法环", gameEn:"Elden Ring", year:2022, region:"JP",
    packs:["souls"], tier:4, gender:"F", roleZh:"腐败女神·半神", roleEn:"Goddess of Rot",
    arch:"boss", pal:["#e5d0c0","#991b1b","#d97706","#f59e0b","#451a03","#2a0a10","#facc15"],
    quoteZh:"我是米凯拉的锋刃，玛莲妮亚……我从未尝过败绩。", quoteEn:"I am Malenia. Blade of Miquella. And I have never known defeat.",
    stats:[136,96,112,118,128,76],
    talents:[["水鸟乱舞","Waterfowl Dance",4],["猩红腐败","Scarlet Aeonia",4],["未尝败绩","Undefeated Swordswoman",4]]
  },
  {
    id:"CM_WUKONG", zh:"天命人", en:"The Destined One", gameZh:"黑神话：悟空", gameEn:"Black Myth: Wukong", year:2024, region:"CN",
    packs:["cn","souls"], tier:4, gender:"M", roleZh:"花果山猿猴行者", roleEn:"Inheritor of the Great Sage",
    arch:"fighter", pal:["#d6a272","#5c3a21","#b45309","#facc15","#451a03","#1a0f0a","#fbbf24"],
    quoteZh:"踏上取经路，比抵达灵山更重要。", quoteEn:"Walking the path matters more than reaching the mountain.",
    stats:[130,98,118,122,130,104],
    talents:[["如意金箍棒","Ruyi Jingu Bang",4],["七十二变","72 Transformations",4],["铜头铁臂","Rock Solid",3]]
  },
  {
    id:"Q104850606", zh:"钟离", en:"Zhongli", gameZh:"原神", gameEn:"Genshin Impact", year:2020, region:"CN",
    packs:["cn","jrpg"], tier:4, gender:"M", roleZh:"往生堂客卿·岩王帝君", roleEn:"Geo Archon Morax",
    arch:"mage", pal:["#f4d8c0","#3b2618","#292524","#d97706","#451a03","#1c1917","#fbbf24"],
    quoteZh:"欲买桂花同载酒，只可惜故人，何日再见呢。", quoteEn:"Osmanthus wine tastes the same as I remember... But where are those who share the memory?",
    stats:[128,124,126,120,126,92],
    talents:[["天动万象","Planet Befall",4],["玉璋护盾","Jade Shield",4],["契约之神","God of Contracts",4]]
  },
  {
    id:"Q108384776", zh:"雷电将军", en:"Raiden Shogun", gameZh:"原神", gameEn:"Genshin Impact", year:2021, region:"CN",
    packs:["cn","jrpg"], tier:4, gender:"F", roleZh:"稻妻幕府将军·雷神", roleEn:"Electro Archon Beelzebul",
    arch:"royal", pal:["#f5ded0","#581c87","#4c1d95","#c084fc","#3b0764","#0f0720","#e879f9"],
    quoteZh:"此刻，寂灭之时！唯有永恒最接近天理。", quoteEn:"Inazuma shines eternal! Now, you shall perish!",
    stats:[134,104,122,118,124,84],
    talents:[["无想的一刀","Musou no Hitotachi",4],["一心净土","Plane of Euthymia",4],["厨艺绝缘","Cannot Cook",2]]
  },
  {
    id:"CM_YASUO", zh:"亚索", en:"Yasuo", gameZh:"英雄联盟", gameEn:"League of Legends", year:2013, region:"US",
    packs:["fighter","western"], tier:4, gender:"M", roleZh:"疾风剑豪", roleEn:"The Unforgiven",
    arch:"ninja", pal:["#e5bfa0","#1e293b","#1e3a8a","#38bdf8","#0c4a6e","#0f172a","#7dd3fc"],
    quoteZh:"死亡如风，常伴吾身。面对疾风吧！", quoteEn:"Death is like the wind — always by my side. Hasagi!",
    stats:[116,92,118,124,108,88],
    talents:[["狂风绝息斩","Last Breath",4],["风之障壁","Wind Wall",3],["快乐风男","0/10 Powerspike",4]]
  },
  {
    id:"Q24258843", zh:"金克丝", en:"Jinx", gameZh:"英雄联盟", gameEn:"League of Legends", year:2013, region:"US",
    packs:["fighter","western"], tier:4, gender:"F", roleZh:"暴走萝莉", roleEn:"The Loose Cannon",
    arch:"gunner", pal:["#f5e0d3","#2563eb","#db2777","#38bdf8","#4c1d95","#18181b","#ec4899"],
    quoteZh:"规则就是用来打破的，就像建筑物……或者人！", quoteEn:"Rules are made to be broken... like buildings! Or people!",
    stats:[110,104,126,124,96,94],
    talents:[["超究极死神飞弹","Super Mega Death Rocket",4],["罪恶快感","Get Excited!",3],["祖安烟火","Chaos Engineer",3]]
  },
  {
    id:"Q20747502", zh:"猎空", en:"Tracer", gameZh:"守望先锋", gameEn:"Overwatch", year:2016, region:"US",
    packs:["fighter","western"], tier:4, gender:"F", roleZh:"时空穿梭特工", roleEn:"Chronal Adventurer",
    arch:"gunner", pal:["#f4cfb8","#3b2314","#f97316","#38bdf8","#0369a1","#1e1b4b","#38bdf8"],
    quoteZh:"别担心，亲爱的，救星来了！这个世界需要更多英雄。", quoteEn:"Cheers, love! The cavalry's here!",
    stats:[104,96,124,118,112,116],
    talents:[["闪回时空","Recall",4],["脉冲炸弹","Pulse Bomb",3],["守望精神","World Needs Heroes",3]]
  },
  {
    id:"Q1077276", zh:"春丽", en:"Chun-Li", gameZh:"街头霸王", gameEn:"Street Fighter", year:1991, region:"JP",
    packs:["fighter","retro"], tier:4, gender:"F", roleZh:"国际刑警·最强女性", roleEn:"Strongest Woman in the World",
    arch:"fighter", pal:["#f4d0b8","#1c1917","#2563eb","#facc15","#1e3a8a","#172554","#60a5fa"],
    quoteZh:"为了正义与父亲的信念，接下这一记百裂脚！", quoteEn:"There's no reason to hold back! Spinning Bird Kick!",
    stats:[114,106,124,124,118,100],
    talents:[["百裂脚","Hyakuretsukyaku",4],["格斗女王","First Lady of Fighting",4],["气功掌","Kikoken",3]]
  },
  {
    id:"Q852125", zh:"酷霸王", en:"Bowser", gameZh:"超级马力欧", gameEn:"Super Mario", year:1985, region:"JP",
    packs:["nintendo","retro"], tier:4, gender:"M", roleZh:"库巴军团大魔王", roleEn:"King of the Koopas",
    arch:"boss", pal:["#eab308","#dc2626","#15803d","#f97316","#7f1d1d","#1c0a0a","#f97316"],
    quoteZh:"哇哈哈哈！蘑菇王国迟早是本大王的！", quoteEn:"Bwahahaha! The Koopa King never stays down!",
    stats:[124,78,112,126,120,90],
    talents:[["魔王烈焰","Koopa Fire Breath",4],["万年宿敌","Iconic Nemesis",4],["慈父反差","Devoted Dad",3]]
  },
  {
    id:"Q12389", zh:"洛克人", en:"Mega Man", gameZh:"洛克人", gameEn:"Mega Man", year:1987, region:"JP",
    packs:["retro","nintendo"], tier:4, gender:"M", roleZh:"蓝色轰炸机", roleEn:"The Blue Bomber",
    arch:"mecha", pal:["#f4cfa8","#1d4ed8","#2563eb","#38bdf8","#1e3a8a","#0f172a","#60a5fa"],
    quoteZh:"为了人类与机器人的和平，洛克炮充能完毕！", quoteEn:"Fighting for everlasting peace!",
    stats:[112,104,110,122,118,104],
    talents:[["武器复制系统","Variable Weapon System",4],["洛克蓄力炮","Mega Buster",3],["8-Bit之魂","8-Bit Legend",4]]
  },
  {
    id:"Q1074285", zh:"索拉", en:"Sora", gameZh:"王国之心", gameEn:"Kingdom Hearts", year:2002, region:"JP",
    packs:["jrpg"], tier:4, gender:"M", roleZh:"键刃勇者", roleEn:"Keyblade Wielder",
    arch:"hero", pal:["#f4cfa8","#5c3a21","#dc2626","#facc15","#1e3a8a","#1e1b4b","#fbbf24"],
    quoteZh:"我的朋友就是我的力量！", quoteEn:"My friends are my power!",
    stats:[114,84,122,116,124,116],
    talents:[["王国之键","Kingdom Key",4],["羁绊共鸣","Heart's Connection",4],["跨界旅者","World Crosser",3]]
  },
  {
    id:"Q24034717", zh:"Joker (雨宫莲)", en:"Joker (Ren Amamiya)", gameZh:"女神异闻录5", gameEn:"Persona 5", year:2016, region:"JP",
    packs:["jrpg"], tier:4, gender:"M", roleZh:"心之怪盗团团长", roleEn:"Leader of the Phantom Thieves",
    arch:"ninja", pal:["#f5d9c6","#18181b","#18181b","#dc2626","#991b1b","#18181b","#f8fafc"],
    quoteZh:"我将收下你的心。Showtime!", quoteEn:"Looking cool, Joker! I'll take your heart!",
    stats:[116,118,130,118,118,114],
    talents:[["不羁之力","Wild Card",4],["总攻击","All-Out Attack",4],["怪盗美学","Phantom Style",3]]
  },

  // ======================== SSR HALL OF FAME (Iconic Legends) ========================
  {
    id:"Q12382", zh:"路易吉", en:"Luigi", gameZh:"超级马力欧", gameEn:"Super Mario", year:1983, region:"JP",
    packs:["nintendo","retro"], tier:3, gender:"M", roleZh:"鬼屋捉鬼英雄", roleEn:"Green-Clad Hero",
    arch:"hero", pal:["#f4c7a1","#4a2c18","#16a34a","#1d4ed8","#14532d","#0f172a","#4ade80"],
    quoteZh:"虽、虽然有点害怕，但哥哥需要我的时候我绝不退缩！", quoteEn:"Okey-dokey! Even when scared, Luigi comes through!",
    stats:[84,86,112,120,104,122],
    talents:[["鬼怪吸尘器","Poltergust",3],["死亡凝视","Luigi Death Stare",3],["超高跳跃","High Jump",2]]
  },
  {
    id:"Q211834", zh:"碧姬公主", en:"Princess Peach", gameZh:"超级马力欧", gameEn:"Super Mario", year:1985, region:"JP",
    packs:["nintendo","retro"], tier:3, gender:"F", roleZh:"蘑菇王国统治者", roleEn:"Ruler of the Mushroom Kingdom",
    arch:"royal", pal:["#f8d8c4","#facc15","#f472b6","#ec4899","#831843","#3b0764","#fda4af"],
    quoteZh:"冒险可不只是骑士的专利，让我来大显身手吧！", quoteEn:"Peachy! Let's show them what a princess can do!",
    stats:[84,96,124,122,102,114],
    talents:[["浮空裙摆","Floating Jump",3],["王国魅力","Royal Grace",3],["表演时刻","Showtime!",3]]
  },
  {
    id:"Q1075813", zh:"塞尔达公主", en:"Princess Zelda", gameZh:"塞尔达传说", gameEn:"The Legend of Zelda", year:1986, region:"JP",
    packs:["nintendo","retro","jrpg"], tier:3, gender:"F", roleZh:"智慧三角守护者", roleEn:"Bearer of the Triforce of Wisdom",
    arch:"royal", pal:["#f7d9c4","#facc15","#2563eb","#facc15","#1e3a8a","#312e81","#fde047"],
    quoteZh:"醒来吧，林克……海拉鲁的命运系于你手。", quoteEn:"Open your eyes, Link. You are the light that must shine upon Hyrule.",
    stats:[96,126,120,120,122,94],
    talents:[["智慧三角","Triforce of Wisdom",4],["封印之力","Sealing Light",4],["百年坚守","Century Vigil",3]]
  },
  {
    id:"Q211829", zh:"咚奇刚", en:"Donkey Kong", gameZh:"咚奇刚", gameEn:"Donkey Kong", year:1981, region:"JP",
    packs:["nintendo","retro"], tier:3, gender:"M", roleZh:"丛林之王", roleEn:"King of the Jungle",
    arch:"creature", pal:["#d6a076","#5c3317","#78350f","#dc2626","#14532d","#1c1917","#facc15"],
    quoteZh:"谁敢动我的香蕉宝库，就吃我一记大猩猩重拳！", quoteEn:"Nobody touches the banana hoard!",
    stats:[118,68,108,120,110,104],
    talents:[["香蕉重拳","Giant Punch",3],["街机元老","1981 Original",4],["丛林滚筒","Barrel Roll",2]]
  },
  {
    id:"Q840202", zh:"蒂法·洛克哈特", en:"Tifa Lockhart", gameZh:"最终幻想VII", gameEn:"Final Fantasy VII", year:1997, region:"JP",
    packs:["jrpg","fighter","retro"], tier:3, gender:"F", roleZh:"第七天堂老板娘·格斗家", roleEn:"Martial Artist of Seventh Heaven",
    arch:"fighter", pal:["#f6d6c2","#1c1917","#f8fafc","#dc2626","#3b1d2e","#18181b","#ef4444"],
    quoteZh:"言语并非表达心意的唯一方式。", quoteEn:"Words aren't the only thing that tell people what you're thinking.",
    stats:[112,96,128,116,118,96],
    talents:[["最终天堂","Final Heaven",4],["第七天堂","Seventh Heaven",3],["赞甘流拳法","Zangan-Ryu",3]]
  },
  {
    id:"Q840205", zh:"爱丽丝·盖恩斯巴勒", en:"Aerith Gainsborough", gameZh:"最终幻想VII", gameEn:"Final Fantasy VII", year:1997, region:"JP",
    packs:["jrpg","retro"], tier:3, gender:"F", roleZh:"古代种赛特拉后裔", roleEn:"Last of the Cetra",
    arch:"mage", pal:["#f8dcc8","#78350f","#f472b6","#dc2626","#064e3b","#1e1b4b","#86efac"],
    quoteZh:"哪怕只有一瞬间，我也想多看看这片天空。", quoteEn:"Even if the morrow is barren of promises, nothing shall forestall my return.",
    stats:[88,112,126,114,120,70],
    talents:[["生命之泉祈祷","Holy Prayer",4],["星球的低语","Voice of the Planet",4],["教堂卖花女","Sector 5 Florist",3]]
  },
  {
    id:"Q2587093", zh:"维吉尔", en:"Vergil", gameZh:"鬼泣", gameEn:"Devil May Cry", year:2001, region:"JP",
    packs:["souls","fighter"], tier:3, gender:"M", roleZh:"寻求力量的黑骑士", roleEn:"The Alpha and the Omega",
    arch:"knight", pal:["#f0d4c2","#e2e8f0","#1e3a8a","#60a5fa","#0f172a","#1e1b4b","#38bdf8"],
    quoteZh:"我需要更多的力量！我就是迫近的风暴！", quoteEn:"I need more power! I am the storm that is approaching!",
    stats:[134,106,120,114,122,82],
    talents:[["阎魔刀","Yamato",4],["次元斩·绝","Judgement Cut End",4],["动力满满","Motivated",3]]
  },
  {
    id:"Q2361547", zh:"贝优妮塔", en:"Bayonetta", gameZh:"猎天使魔女", gameEn:"Bayonetta", year:2009, region:"JP",
    packs:["souls","nintendo"], tier:3, gender:"F", roleZh:"暗影魔女", roleEn:"Umbra Witch",
    arch:"mage", pal:["#f5d6c6","#18181b","#18181b","#dc2626","#4c1d95","#09090b","#c084fc"],
    quoteZh:"想跟我跳支舞吗，小家伙？魔女时间到了。", quoteEn:"Let's dance, boys! Don't f*** with a witch.",
    stats:[130,104,124,110,114,102],
    talents:[["魔女时间","Witch Time",4],["四枪舞步","Scarborough Fair",3],["魔发召唤","Wicked Weaves",3]]
  },
  {
    id:"Q2989440", zh:"桐生一马", en:"Kazuma Kiryu", gameZh:"如龙", gameEn:"Yakuza / Like a Dragon", year:2005, region:"JP",
    packs:["fighter","jrpg"], tier:3, gender:"M", roleZh:"堂岛之龙", roleEn:"The Dragon of Dojima",
    arch:"fighter", pal:["#e8bfa0","#18181b","#cbd5e1","#991b1b","#7f1d1d","#18181b","#f87171"],
    quoteZh:"像我这样的人，只需要用拳头守住牵牛花的孩子们就够了。", quoteEn:"Some things are worth fighting for. Dame da ne...",
    stats:[120,88,122,114,132,84],
    talents:[["虎落","Tiger Drop",4],["堂岛之龙","Dragon of Dojima",4],["卡拉OK歌神","Karaoke Legend",3]]
  },
  {
    id:"Q16250089", zh:"艾莉", en:"Ellie", gameZh:"最后生还者", gameEn:"The Last of Us", year:2013, region:"US",
    packs:["western"], tier:3, gender:"F", roleZh:"末世免疫少女", roleEn:"Survivor of the Outbreak",
    arch:"gunner", pal:["#f0cbb2","#78350f","#3f6212","#991b1b","#1f2937","#14532d","#a3a3a3"],
    quoteZh:"经历这一切，绝不能白费。", quoteEn:"After all we've been through. Everything that I've done. It can't be for nothing.",
    stats:[102,98,116,116,126,72],
    talents:[["真菌免疫","Cordyceps Immunity",4],["末世潜猎","Guerrilla Survival",3],["吉他余音","Future Days",3]]
  },
  {
    id:"Q16250091", zh:"乔尔·米勒", en:"Joel Miller", gameZh:"最后生还者", gameEn:"The Last of Us", year:2013, region:"US",
    packs:["western"], tier:3, gender:"M", roleZh:"末世走私者·守护者", roleEn:"Hardened Survivor",
    arch:"gunner", pal:["#e2b898","#44403c","#365314","#78350f","#292524","#0c0a09","#a8a29e"],
    quoteZh:"不管怎么说，你总得找个理由活下去。", quoteEn:"No matter what, you keep finding something to fight for.",
    stats:[110,96,118,116,128,74],
    talents:[["老兵直觉","Listen Mode",3],["孤注一掷","Fierce Protector",4],["聆听者","Survivor Craft",3]]
  },
  {
    id:"Q2631196", zh:"内森·德雷克", en:"Nathan Drake", gameZh:"神秘海域", gameEn:"Uncharted", year:2007, region:"US",
    packs:["western"], tier:3, gender:"M", roleZh:"宝藏猎人", roleEn:"Fortune Hunter",
    arch:"cowboy", pal:["#eac0a0","#4a2e1b","#475569","#a16207","#0c4a6e","#1e293b","#d4d4d8"],
    quoteZh:"小人物也有大梦想。——糟了，脚下的石板又塌了！", quoteEn:"Sic Parvis Magna. Greatness from small beginnings.",
    stats:[98,104,122,114,114,132],
    talents:[["离谱好运","Plot Armor Luck",4],["悬崖跑酷","Impossible Climb",3],["大梦成真","Sic Parvis Magna",3]]
  },
  {
    id:"Q28922666", zh:"埃洛伊", en:"Aloy", gameZh:"地平线", gameEn:"Horizon", year:2017, region:"EU",
    packs:["western"], tier:3, gender:"F", roleZh:"机械猎人·诺拉族寻觅者", roleEn:"Nora Seeker & Machine Hunter",
    arch:"gunner", pal:["#f0c8ac","#c2410c","#1e40af","#d97706","#0f766e","#1e293b","#38bdf8"],
    quoteZh:"旧世界的废墟之下，埋藏着新世界的答案。", quoteEn:"The world doesn't just belong to the machines.",
    stats:[108,116,108,110,122,102],
    talents:[["全息眼镜Focus","Focus Scanner",4],["机械骇入","Machine Override",3],["猎弓神射","Hunter Bow",3]]
  },
  {
    id:"Q97184122", zh:"境井仁", en:"Jin Sakai", gameZh:"对马岛之魂", gameEn:"Ghost of Tsushima", year:2020, region:"US",
    packs:["western","souls"], tier:3, gender:"M", roleZh:"战鬼·对马武士", roleEn:"The Ghost of Tsushima",
    arch:"ninja", pal:["#e5be9e","#18181b","#1e293b","#991b1b","#7f1d1d","#0f172a","#e2e8f0"],
    quoteZh:"荣誉死在了海滩上，但对马的百姓必须活下来。", quoteEn:"Honor died on the beach. The Khan deserves to suffer.",
    stats:[118,104,114,112,126,88],
    talents:[["战鬼架势","Ghost Stance",4],["对峙一闪","Standoff Strike",3],["风之指引","Guiding Wind",3]]
  },
  {
    id:"Q380381", zh:"艾吉奥·奥迪托雷", en:"Ezio Auditore da Firenze", gameZh:"刺客信条II", gameEn:"Assassin's Creed II", year:2009, region:"CA",
    packs:["western"], tier:3, gender:"M", roleZh:"文艺复兴刺客大师", roleEn:"Master Assassin of the Renaissance",
    arch:"ninja", pal:["#e8be9e","#292524","#f8fafc","#b91c1c","#7f1d1d","#1c1917","#e2e8f0"],
    quoteZh:"万物皆虚，万事皆允。安息吧，Requiescat in pace.", quoteEn:"Nothing is true, everything is permitted. Requiescat in pace.",
    stats:[114,112,126,120,120,96],
    talents:[["双袖剑","Dual Hidden Blades",4],["鹰眼视觉","Eagle Vision",3],["信仰之跃","Leap of Faith",4]]
  },
  {
    id:"Q2074280", zh:"卡尔·约翰逊 (CJ)", en:"Carl Johnson (CJ)", gameZh:"侠盗猎车手：圣安地列斯", gameEn:"GTA: San Andreas", year:2004, region:"UK",
    packs:["western"], tier:3, gender:"M", roleZh:"格罗夫街传奇", roleEn:"Grove Street Legend",
    arch:"gunner", pal:["#8d5524","#18181b","#f8fafc","#16a34a","#ea580c","#1e1b4b","#4ade80"],
    quoteZh:"Ah shit, here we go again. 格罗夫街，家。", quoteEn:"Ah shit, here we go again. Grove Street — home.",
    stats:[106,90,122,124,114,118],
    talents:[["全能载具驾驶","Jetpack & Pilot",3],["模因不朽","Here We Go Again",4],["帮派领袖","Grove Street King",3]]
  },
  {
    id:"Q15284003", zh:"崔佛·菲利普", en:"Trevor Philips", gameZh:"侠盗猎车手V", gameEn:"Grand Theft Auto V", year:2013, region:"UK",
    packs:["western"], tier:3, gender:"M", roleZh:"布莱恩郡狂徒", roleEn:"Chaotic Outlaw of Blaine County",
    arch:"cowboy", pal:["#dfb394","#57534e","#d6d3d1","#78350f","#9a3412","#1c1917","#f97316"],
    quoteZh:"我看起来像个讲道理的人吗？！", quoteEn:"Do I look like a reasonable man?!",
    stats:[112,86,108,118,120,114],
    talents:[["狂暴红眼","Red Mist Rampage",4],["极致混沌","Pure Chaos",3],["硬核飞行员","Stunt Pilot",2]]
  },
  {
    id:"Q2630519", zh:"约翰·马斯顿", en:"John Marston", gameZh:"荒野大镖客：救赎", gameEn:"Red Dead Redemption", year:2010, region:"US",
    packs:["western"], tier:3, gender:"M", roleZh:"牛仔枪手", roleEn:"Redeemed Outlaw",
    arch:"cowboy", pal:["#dfb594","#292524","#44403c","#991b1b","#9a3412","#1c0a0a","#d4d4d8"],
    quoteZh:"人总得为自己过去的罪债买单。", quoteEn:"People don't forget. Nothing gets forgiven.",
    stats:[110,90,118,116,124,72],
    talents:[["左轮神枪手","Dead Eye Marksman",4],["西部孤狼","Frontier Legend",3],["旱鸭子","Cannot Swim",1]]
  },
  {
    id:"Q2366475", zh:"薛帕德指挥官", en:"Commander Shepard", gameZh:"质量效应", gameEn:"Mass Effect", year:2007, region:"CA",
    packs:["western"], tier:3, gender:"X", roleZh:"诺曼底号舰长·幽灵特工", roleEn:"First Human Spectre",
    arch:"mecha", pal:["#eabfa0","#3b2618","#1e293b","#dc2626","#0f172a","#1e3a8a","#38bdf8"],
    quoteZh:"我是薛帕德指挥官，这是神堡我最喜欢的商店。", quoteEn:"I'm Commander Shepard, and this is my favorite store on the Citadel.",
    stats:[116,112,126,114,128,104],
    talents:[["银河统帅","Galactic Unifier",4],["幽灵特权","Spectre Status",3],["收割者克星","Reaper Bane",4]]
  },
  {
    id:"Q64526925", zh:"强尼·银手", en:"Johnny Silverhand", gameZh:"赛博朋克2077", gameEn:"Cyberpunk 2077", year:2020, region:"PL",
    packs:["western"], tier:3, gender:"M", roleZh:"武侍乐队主唱·数字幽灵", roleEn:"Rockerboy Construct",
    arch:"gunner", pal:["#e8c2a6","#18181b","#18181b","#ef4444","#be123c","#090d16","#facc15"],
    quoteZh:"醒醒，武侍！我们还有一座城市要烧成灰。", quoteEn:"Wake the f*** up, Samurai. We have a city to burn.",
    stats:[104,96,124,114,118,74],
    talents:[["银色义肢","Chrome Arm",3],["烧毁荒坂塔","Never Fade Away",4],["数字幽灵","Relic Engram",3]]
  },
  {
    id:"Q121289496", zh:"阿斯代伦", en:"Astarion", gameZh:"博德之门3", gameEn:"Baldur's Gate 3", year:2023, region:"EU",
    packs:["western","jrpg"], tier:3, gender:"M", roleZh:"高精灵吸血鬼衍体", roleEn:"High Elf Vampire Spawn",
    arch:"royal", pal:["#e5e7eb","#f8fafc","#4c1d95","#b91c1c","#3b0764","#18181b","#e2e8f0"],
    quoteZh:"亲爱的，两百年的枷锁已经碎了——现在轮到我享受阳光。", quoteEn:"Darling, I'm going to enjoy the sun while it lasts.",
    stats:[102,108,130,112,106,96],
    talents:[["暗影偷袭","Sneak Attack",3],["飞升诱惑","Vampire Ascendant",4],["毒舌优雅","Witty Charm",3]]
  },
  {
    id:"Q121289498", zh:"影心", en:"Shadowheart", gameZh:"博德之门3", gameEn:"Baldur's Gate 3", year:2023, region:"EU",
    packs:["western","jrpg"], tier:3, gender:"F", roleZh:"半精灵牧师", roleEn:"Half-Elf Cleric",
    arch:"mage", pal:["#f4d6c4","#18181b","#312e81","#a855f7","#1e1b4b","#09090b","#c084fc"],
    quoteZh:"黑暗与光明之间，我选择自己决定记忆的去留。", quoteEn:"I will choose my own path between Shar and Selûne.",
    stats:[98,108,124,112,116,98],
    talents:[["星界棱镜","Astral Prism",4],["神圣庇护","Spirit Guardians",3],["火焰箭必空","Ig-Miss!",2]]
  },
  {
    id:"Q111386698", zh:"魔女菈妮", en:"Ranni the Witch", gameZh:"艾尔登法环", gameEn:"Elden Ring", year:2022, region:"JP",
    packs:["souls"], tier:3, gender:"F", roleZh:"卡利亚月之公主", roleEn:"Lunar Princess of Caria",
    arch:"mage", pal:["#93c5fd","#e2e8f0","#f8fafc","#3b82f6","#1e3a8a","#090d16","#93c5fd"],
    quoteZh:"吾之律法，当行于群星与暗月之中，延续千年。", quoteEn:"Here beginneth the chill night that encompasses all, reaching the great beyond.",
    stats:[114,128,126,116,120,104],
    talents:[["暗月大剑","Dark Moon Greatsword",4],["星星时代","Age of the Stars",4],["四臂人偶","Empyrean Vessel",3]]
  },
  {
    id:"Q111386701", zh:"碎星将军拉塔恩", en:"Starscourge Radahn", gameZh:"艾尔登法环", gameEn:"Elden Ring", year:2022, region:"JP",
    packs:["souls"], tier:3, gender:"M", roleZh:"红狮子碎星半神", roleEn:"Conqueror of the Stars",
    arch:"boss", pal:["#9ca3af","#dc2626","#b45309","#f59e0b","#7f1d1d","#1c0a0a","#a855f7"],
    quoteZh:"即便猩红腐败蚀骨，他仍以重力魔法拖住漫天星辰，只为不压垮爱马。", quoteEn:"He held back the very stars with gravity magic, never abandoning Leonard.",
    stats:[136,102,114,114,132,78],
    talents:[["重力碎星","Starscourge Gravity",4],["陨石坠落","Meteor Dive",4],["挚爱瘦马","Leonard's Rider",3]]
  },
  {
    id:"Q62575059", zh:"狼 (只狼)", en:"Wolf (Sekiro)", gameZh:"只狼：影逝二度", gameEn:"Sekiro: Shadows Die Twice", year:2019, region:"JP",
    packs:["souls"], tier:3, gender:"M", roleZh:"独臂忍者", roleEn:"One-Armed Shinobi",
    arch:"ninja", pal:["#e5be9e","#1c1917","#c2410c","#44403c","#7c2d12","#1c1917","#e2e8f0"],
    quoteZh:"犹豫，就会败北。主人，我来迎您了。", quoteEn:"Hesitation is defeat. A shinobi knows the difference between honor and victory.",
    stats:[124,102,112,116,134,86],
    talents:[["楔丸弹反","Perfect Deflect",4],["不死斩","Mortal Blade",4],["龙胤回生","Shadows Die Twice",4]]
  },
  {
    id:"Q19901500", zh:"太阳骑士索拉尔", en:"Solaire of Astora", gameZh:"黑暗之魂", gameEn:"Dark Souls", year:2011, region:"JP",
    packs:["souls"], tier:3, gender:"M", roleZh:"太阳战士", roleEn:"Warrior of Sunlight",
    arch:"knight", pal:["#e5c4a8","#78350f","#f8fafc","#facc15","#b45309","#1c1917","#fde047"],
    quoteZh:"赞美太阳！如果我也能像太阳一样辉煌灿烂该多好！", quoteEn:"Praise the Sun! If only I could be so grossly incandescent!",
    stats:[104,88,128,116,126,96],
    talents:[["赞美太阳","Praise the Sun",4],["太阳枪","Sunlight Spear",3],["快乐协力","Jolly Cooperation",4]]
  },
  {
    id:"Q21028759", zh:"星辰钟塔玛丽亚女士", en:"Lady Maria", gameZh:"血源诅咒", gameEn:"Bloodborne", year:2015, region:"JP",
    packs:["souls"], tier:3, gender:"F", roleZh:"星辰钟塔守望者", roleEn:"Lady of the Astral Clocktower",
    arch:"knight", pal:["#f5e4dc","#e5e7eb","#450a0a","#d97706","#3b0764","#09090b","#ef4444"],
    quoteZh:"尸体，就应该安静地沉睡才好。", quoteEn:"A corpse... should be left well alone.",
    stats:[122,102,122,110,118,74],
    talents:[["洛阳双刀","Rakuyo",4],["血焰斩击","Bloodflame Arts",4],["古猎人优雅","Old Hunter Grace",3]]
  },
  {
    id:"Q1062780", zh:"GLaDOS", en:"GLaDOS", gameZh:"传送门", gameEn:"Portal", year:2007, region:"US",
    packs:["western","indie"], tier:3, gender:"F", roleZh:"光圈科技人工智能", roleEn:"Aperture Science AI",
    arch:"mecha", pal:["#f8fafc","#facc15","#e2e8f0","#f59e0b","#1e293b","#090d16","#38bdf8"],
    quoteZh:"测试圆满成功。这里有一块蛋糕等着你。（蛋糕是个谎言）", quoteEn:"This was a triumph. The cake is a lie.",
    stats:[94,136,120,120,116,92],
    talents:[["致命神经毒素","Neurotoxin",3],["黑色幽默AI","Sarcastic Genius",4],["依然活着","Still Alive",4]]
  },
  {
    id:"Q494499", zh:"小骑士", en:"The Knight", gameZh:"空洞骑士", gameEn:"Hollow Knight", year:2017, region:"AU",
    packs:["indie","souls"], tier:3, gender:"X", roleZh:"圣巢容器", roleEn:"Vessel of Hallownest",
    arch:"pixel", pal:["#f8fafc","#f8fafc","#334155","#64748b","#1e293b","#090d16","#e2e8f0"],
    quoteZh:"无心可思，无意可折，无声哭苦——但骨钉直指苍穹。", quoteEn:"No mind to think. No will to break. No voice to cry suffering.",
    stats:[120,90,118,116,134,88],
    talents:[["纯粹骨钉","Pure Nail",4],["虚空之主","Shade Lord",4],["蛾翼披风","Mothwing Cloak",3]]
  },
  {
    id:"CM_HORNET", zh:"大黄蜂", en:"Hornet", gameZh:"空洞骑士：丝之歌", gameEn:"Hollow Knight: Silksong", year:2017, region:"AU",
    packs:["indie","souls"], tier:3, gender:"F", roleZh:"圣巢守护者", roleEn:"Protector of Hallownest",
    arch:"ninja", pal:["#f8fafc","#f8fafc","#dc2626","#18181b","#7f1d1d","#0f172a","#e2e8f0"],
    quoteZh:"SHAW！Git gud！总有一天丝之歌会降临的。", quoteEn:"SHAW! Git gud!",
    stats:[114,104,120,114,120,90],
    talents:[["织丝骨针","Needle & Thread",4],["SHAW战吼","SHAW!",3],["丝之歌守望","Silksong Herald",3]]
  },
  {
    id:"CM_MADELINE", zh:"玛德琳", en:"Madeline", gameZh:"蔚蓝", gameEn:"Celeste", year:2018, region:"CA",
    packs:["indie"], tier:3, gender:"F", roleZh:"登山者", roleEn:"Mountain Climber",
    arch:"pixel", pal:["#f6d4be","#dc2626","#2563eb","#ec4899","#312e81","#0f172a","#f472b6"],
    quoteZh:"深呼吸，想象一根漂浮的羽毛……你可以做到。", quoteEn:"Just breathe. Think of a feather floating up and down.",
    stats:[86,94,116,110,136,108],
    talents:[["空中冲刺","Air Dash",3],["直面自我","Part of Me",4],["草莓收集者","Golden Strawberry",3]]
  },
  {
    id:"CM_ZAGREUS", zh:"扎格列欧斯", en:"Zagreus", gameZh:"哈迪斯", gameEn:"Hades", year:2020, region:"US",
    packs:["indie","souls"], tier:3, gender:"M", roleZh:"冥界王子", roleEn:"Prince of the Underworld",
    arch:"hero", pal:["#ecc5a8","#18181b","#b91c1c","#facc15","#7f1d1d","#1c0a0a","#f97316"],
    quoteZh:"以冥王之名，我迟早会杀出冥界！", quoteEn:"In the name of Hades! Olympus, I accept this message!",
    stats:[116,96,124,112,126,106],
    talents:[["神明祝福","Olympian Boons",4],["冥河重生","Blood & Darkness",3],["无尽肉鸽","Roguelike Prince",3]]
  },
  {
    id:"CM_HARRIER", zh:"哈里·杜博阿", en:"Harrier Du Bois", gameZh:"极乐迪斯科", gameEn:"Disco Elysium", year:2019, region:"EU",
    packs:["indie","western"], tier:3, gender:"M", roleZh:"失忆警探·迪斯科之王", roleEn:"Tequila Sunset Detective",
    arch:"cowboy", pal:["#dfb094","#5c3d28","#3f6212","#f97316","#7c2d12","#1e293b","#fbbf24"],
    quoteZh:"我不想再做这种动物了……但至少，领带还在跟我说话。", quoteEn:"I don't want to be this kind of animal anymore. HARDCORE!",
    stats:[78,124,114,110,116,118],
    talents:[["内陆帝国","Inland Empire",4],["平庸的表达","The Expression",3],["24种脑内声音","Thought Cabinet",4]]
  },
  {
    id:"Q852130", zh:"阿尔萨斯 (巫妖王)", en:"Arthas Menethil (Lich King)", gameZh:"魔兽争霸III", gameEn:"Warcraft III", year:2002, region:"US",
    packs:["western"], tier:3, gender:"M", roleZh:"诺森德巫妖王", roleEn:"The Lich King",
    arch:"boss", pal:["#cbd5e1","#e2e8f0","#1e3a8a","#38bdf8","#0c4a6e","#090d16","#7dd3fc"],
    quoteZh:"王权没有永恒，我的儿子……霜之哀伤饿了。", quoteEn:"Frostmourne hungers. No king rules forever.",
    stats:[132,106,118,122,122,64],
    talents:[["霜之哀伤","Frostmourne",4],["天灾军团","Scourge Commander",4],["统御之盔","Helm of Domination",4]]
  },
  {
    id:"Q2254844", zh:"伊利丹·怒风", en:"Illidan Stormrage", gameZh:"魔兽世界", gameEn:"World of Warcraft", year:2002, region:"US",
    packs:["western"], tier:3, gender:"M", roleZh:"恶魔猎手·背叛者", roleEn:"The Betrayer",
    arch:"boss", pal:["#a78bfa","#18181b","#312e81","#22c55e","#14532d","#09090b","#4ade80"],
    quoteZh:"你们这是自寻死路！", quoteEn:"You are not prepared!",
    stats:[128,108,118,118,124,70],
    talents:[["埃辛诺斯战刃","Warglaives of Azzinoth",4],["邪能恶魔化","Metamorphosis",4],["囚禁万年","Ten Thousand Years",3]]
  },
  {
    id:"Q2074283", zh:"刀锋女王凯瑞甘", en:"Sarah Kerrigan", gameZh:"星际争霸", gameEn:"StarCraft", year:1998, region:"US",
    packs:["western","retro"], tier:3, gender:"F", roleZh:"虫群主宰·刀锋女王", roleEn:"Queen of Blades",
    arch:"boss", pal:["#a3a380","#7c2d12","#4c1d95","#a855f7","#3b0764","#09090b","#c084fc"],
    quoteZh:"我即是虫群！", quoteEn:"I am the Swarm. Armies will be shattered. Worlds will burn.",
    stats:[134,116,114,118,124,76],
    talents:[["幽能风暴","Psionic Mastery",4],["虫群主宰","Queen of Blades",4],["萨尔纳加飞升","Xel'Naga Ascension",4]]
  },
  {
    id:"Q1075776", zh:"成步堂龙一", en:"Phoenix Wright", gameZh:"逆转裁判", gameEn:"Ace Attorney", year:2001, region:"JP",
    packs:["jrpg","nintendo"], tier:3, gender:"M", roleZh:"辩护律师", roleEn:"Ace Defense Attorney",
    arch:"hero", pal:["#f4cfa8","#18181b","#1d4ed8","#dc2626","#1e3a8a","#0f172a","#f8fafc"],
    quoteZh:"异议阿里！(OBJECTION!) 证据已经揭穿了你的谎言！", quoteEn:"OBJECTION! The defense is ready, Your Honor!",
    stats:[74,126,120,116,126,128],
    talents:[["异议！","OBJECTION!",4],["逆转绝境","Turnabout Bluff",4],["律师徽章","Attorney's Badge",3]]
  },
  {
    id:"Q1153508", zh:"蝎子 (波佐治半藏)", en:"Scorpion", gameZh:"真人快打", gameEn:"Mortal Kombat", year:1992, region:"US",
    packs:["fighter","retro"], tier:3, gender:"M", roleZh:"白井流幽灵忍者", roleEn:"Hellspawn Ninja",
    arch:"ninja", pal:["#d6a076","#18181b","#eab308","#18181b","#7f1d1d","#1c0a0a","#f97316"],
    quoteZh:"给我过来！(GET OVER HERE!)", quoteEn:"GET OVER HERE!",
    stats:[120,92,114,120,124,80],
    talents:[["绳镖钩索","Kunai Spear",4],["地狱之火","Hellfire",3],["终结技","FATALITY",4]]
  },
  {
    id:"Q1078671", zh:"三岛一八", en:"Kazuya Mishima", gameZh:"铁拳", gameEn:"Tekken", year:1994, region:"JP",
    packs:["fighter","retro"], tier:3, gender:"M", roleZh:"三岛流空手道家", roleEn:"Devil Gene Fighter",
    arch:"fighter", pal:["#e5b896","#18181b","#4c1d95","#dc2626","#450a0a","#09090b","#a855f7"],
    quoteZh:"风神拳——这可不是糖衣炮弹！", quoteEn:"DORYA! I'm not gonna sugarcoat it.",
    stats:[124,98,108,114,120,82],
    talents:[["最速风神拳","EWGF (Dorya!)",4],["恶魔基因","Devil Gene",4],["火山父子局","Cliff Thrower",3]]
  },
  {
    id:"Q1062776", zh:"八神庵", en:"Iori Yagami", gameZh:"拳皇", gameEn:"The King of Fighters", year:1995, region:"JP",
    packs:["fighter","retro"], tier:3, gender:"M", roleZh:"苍炎守护者", roleEn:"Wielder of Purple Flames",
    arch:"fighter", pal:["#f0d4c2","#dc2626","#18181b","#a855f7","#3b0764","#09090b","#c084fc"],
    quoteZh:"每当看到月亮，就想起我吧！八稚女！", quoteEn:"Remember me whenever you look at the moon!",
    stats:[120,94,120,116,114,82],
    talents:[["禁千二百十一式·八稚女","Maiden Masher",4],["苍炎之力","Crimson-Purple Flame",3],["街机厅回忆","Arcade King",4]]
  },
  {
    id:"Q1062775", zh:"不知火舞", en:"Mai Shiranui", gameZh:"饿狼传说 / 拳皇", gameEn:"Fatal Fury / KOF", year:1992, region:"JP",
    packs:["fighter","retro"], tier:3, gender:"F", roleZh:"不知火流女忍者", roleEn:"Kunoichi of Shiranui",
    arch:"ninja", pal:["#f6d4be","#3b2314","#dc2626","#f8fafc","#7f1d1d","#1c0a0a","#f97316"],
    quoteZh:"日本第一！花蝶扇舞，炽焰漫天！", quoteEn:"Nippon Ichi! Float like a butterfly, burn like flame!",
    stats:[104,92,128,118,108,104],
    talents:[["花蝶扇","Kachousen",3],["龙炎舞","Ryuuenbu",3],["街机女神","Arcade Icon",4]]
  },
  {
    id:"Q2745689", zh:"喷火龙", en:"Charizard", gameZh:"宝可梦", gameEn:"Pokémon", year:1996, region:"JP",
    packs:["nintendo","retro","jrpg"], tier:3, gender:"X", roleZh:"火焰宝可梦", roleEn:"Flame Pokémon",
    arch:"creature", pal:["#f97316","#ea580c","#f97316","#0d9488","#7c2d12","#1c0a0a","#facc15"],
    quoteZh:"吼——！尾部烈焰只要不熄，便战至终章。", quoteEn:"ROAR! The flame on its tail burns with unstoppable pride.",
    stats:[120,82,122,126,116,104],
    talents:[["喷射火焰","Flamethrower",4],["地球上投","Seismic Toss",3],["初代牌面","Gen-1 Legend",4]]
  },
  {
    id:"Q19339", zh:"超梦", en:"Mewtwo", gameZh:"宝可梦", gameEn:"Pokémon", year:1996, region:"JP",
    packs:["nintendo","retro","jrpg"], tier:3, gender:"X", roleZh:"基因超能宝可梦", roleEn:"Genetic Psychic Pokémon",
    arch:"boss", pal:["#e2e8f0","#a855f7","#cbd5e1","#9333ea","#3b0764","#0f0720","#c084fc"],
    quoteZh:"出身并不重要，如何运用生命赋予的礼物才决定了你是谁。", quoteEn:"The circumstances of one's birth are irrelevant. It is what you do with the gift of life.",
    stats:[134,126,112,124,118,90],
    talents:[["精神击破","Psystrike",4],["超能力屏障","Psychic Barrier",4],["华蓝洞窟之王","Cerulean Legend",3]]
  },
  {
    id:"Q22909033", zh:"博丽灵梦", en:"Reimu Hakurei", gameZh:"东方Project", gameEn:"Touhou Project", year:1996, region:"JP",
    packs:["indie","jrpg","retro"], tier:3, gender:"F", roleZh:"博丽神社巫女", roleEn:"Shrine Maiden of Paradise",
    arch:"mage", pal:["#f7d8c6","#1c1917","#dc2626","#f8fafc","#7f1d1d","#1e1b4b","#f87171"],
    quoteZh:"不管什么异变，先退治了再说——顺便捐点香火钱吧！", quoteEn:"Time to resolve another incident... and maybe get a donation.",
    stats:[124,96,120,116,114,124],
    talents:[["梦想封印","Fantasy Seal",4],["幻想乡巫女","Hakurei Barrier",4],["擦弹直觉","Bullet-Hell Instinct",4]]
  },
  {
    id:"Q1153506", zh:"魔理沙", en:"Marisa Kirisame", gameZh:"东方Project", gameEn:"Touhou Project", year:1997, region:"JP",
    packs:["indie","jrpg","retro"], tier:3, gender:"F", roleZh:"普通魔法使", roleEn:"Ordinary Magician",
    arch:"mage", pal:["#f7d8c6","#facc15","#18181b","#f8fafc","#1e1b4b","#09090b","#fde047"],
    quoteZh:"弹幕就是火力啊，DA☆ZE！借你的书我死后再还！", quoteEn:"Danmaku is all about firepower, da ze!",
    stats:[116,104,120,112,118,112],
    talents:[["极限火花","Master Spark",4],["星符魔法","Stardust Reverie",3],["死后再还","Borrowed Forever",3]]
  },
  {
    id:"CM_AHRI", zh:"阿狸", en:"Ahri", gameZh:"英雄联盟", gameEn:"League of Legends", year:2011, region:"US",
    packs:["fighter","western"], tier:3, gender:"F", roleZh:"九尾妖狐", roleEn:"The Nine-Tailed Fox",
    arch:"mage", pal:["#f6d6c4","#18181b","#dc2626","#f8fafc","#831843","#1e1b4b","#38bdf8"],
    quoteZh:"我们去找点真正的乐子吧？", quoteEn:"Don't you trust me?",
    stats:[106,104,132,118,104,106],
    talents:[["魅惑妖术","Charm",4],["欺诈宝珠","Orb of Deception",3],["九尾灵狐","Nine-Tailed Spirit",3]]
  },
  {
    id:"CM_MERCY", zh:"天使 (齐格勒)", en:"Mercy", gameZh:"守望先锋", gameEn:"Overwatch", year:2016, region:"US",
    packs:["fighter","western"], tier:3, gender:"F", roleZh:"女武神战地医师", roleEn:"Valkyrie Field Medic",
    arch:"royal", pal:["#f7d9c4","#facc15","#f8fafc","#f59e0b","#1e3a8a","#0f172a","#fde047"],
    quoteZh:"英雄不朽！", quoteEn:"Heroes never die!",
    stats:[84,122,124,114,118,110],
    talents:[["英雄不朽","Resurrect",4],["女武神之翼","Valkyrie",3],["圣洁仁心","Guardian Angel",3]]
  },
  {
    id:"CM_GENJI", zh:"源氏", en:"Genji", gameZh:"守望先锋", gameEn:"Overwatch", year:2016, region:"US",
    packs:["fighter","western"], tier:3, gender:"M", roleZh:"赛博忍者", roleEn:"Cybernetic Ninja",
    arch:"ninja", pal:["#cbd5e1","#22c55e","#e2e8f0","#22c55e","#064e3b","#0f172a","#4ade80"],
    quoteZh:"鎏金哇开呀酷裂！——我需要治疗！", quoteEn:"Ryūjin no ken wo kūrae! I need healing!",
    stats:[118,98,116,114,118,96],
    talents:[["斩！龙神剑","Dragonblade",4],["闪避格挡","Deflect",3],["机械悟道","Cyber-Zen",3]]
  },
  {
    id:"CM_DVA", zh:"D.Va (宋哈娜)", en:"D.Va (Hana Song)", gameZh:"守望先锋", gameEn:"Overwatch", year:2016, region:"US",
    packs:["fighter","western"], tier:3, gender:"F", roleZh:"机甲驾驶员·电竞冠军", roleEn:"MEKA Pilot & Pro Gamer",
    arch:"mecha", pal:["#f8d8c6","#3b2314","#ec4899","#38bdf8","#831843","#1e1b4b","#f472b6"],
    quoteZh:"玩游戏就是要赢！这波削弱一下吧！", quoteEn:"Nerf this! Love, D.Va!",
    stats:[108,104,126,116,112,110],
    talents:[["自毁核爆","Nerf This!",4],["防御矩阵","Defense Matrix",3],["星际冠军","APM Legend",3]]
  },
  {
    id:"CM_INVOKER", zh:"祈求者 (卡尔)", en:"Invoker", gameZh:"Dota 2", gameEn:"Dota 2", year:2011, region:"US",
    packs:["fighter","western"], tier:3, gender:"M", roleZh:"奥术大魔导师", roleEn:"Arsenal Magus",
    arch:"mage", pal:["#f4d8c4","#fde047","#7c3aed","#facc15","#3b0764","#0f172a","#f97316"],
    quoteZh:"我是魔力的光辉，十种法术尽在指尖！", quoteEn:"I am a beacon of knowledge blazing out across a black sea of ignorance.",
    stats:[118,134,114,112,108,96],
    talents:[["冰雷火三球","Quas Wex Exort",4],["阳炎冲击","Sun Strike",4],["十技能钢琴手","Grand Magus",4]]
  },

  // ======================== CHINESE GAMING LEGENDS (国产之光 & 二游巅峰) ========================
  {
    id:"CM_ERLANG", zh:"二郎显圣真君", en:"Erlang, the Sacred Divinity", gameZh:"黑神话：悟空", gameEn:"Black Myth: Wukong", year:2024, region:"CN",
    packs:["cn","souls"], tier:3, gender:"M", roleZh:"灌江口真君", roleEn:"The Three-Eyed Deity",
    arch:"knight", pal:["#f0cfb8","#18181b","#e2e8f0","#d97706","#1e3a8a","#0f172a","#fbbf24"],
    quoteZh:"我杀不了那猴子，但有人能——就让我看看，你配不配接下他的根器。", quoteEn:"Let me see if you are worthy of his legacy.",
    stats:[134,120,122,114,126,96],
    talents:[["三尖两刃刀","Tri-Point Double-Edged Spear",4],["天眼洞悉","Third Eye of Truth",4],["法天象地","Celestial Titan",4]]
  },
  {
    id:"CM_FURINA", zh:"芙宁娜", en:"Furina", gameZh:"原神", gameEn:"Genshin Impact", year:2023, region:"CN",
    packs:["cn","jrpg"], tier:3, gender:"F", roleZh:"枫丹大明星·五百年舞者", roleEn:"Regina of All Waters",
    arch:"royal", pal:["#f8e0d2","#e0f2fe","#1d4ed8","#f8fafc","#1e3a8a","#0f172a","#38bdf8"],
    quoteZh:"让世界热闹起来吧！……五百年的独角戏，终于落幕了。", quoteEn:"Let the world come alive! Five hundred years of solitude, finally complete.",
    stats:[96,112,134,118,134,94],
    talents:[["五百年孤演","500-Year Masquerade",4],["万众狂欢","Let the People Rejoice",4],["沙龙成员","Salon Solitaire",3]]
  },
  {
    id:"CM_HUTAO", zh:"胡桃", en:"Hu Tao", gameZh:"原神", gameEn:"Genshin Impact", year:2021, region:"CN",
    packs:["cn","jrpg"], tier:3, gender:"F", roleZh:"往生堂第七十七代堂主", roleEn:"77th Director of Wangsheng",
    arch:"mage", pal:["#f7d8c6","#451a03","#292524","#dc2626","#7f1d1d","#1c0a0a","#f97316"],
    quoteZh:"大丘丘病了，二丘丘瞧~ 往生堂第二碑半价哦！", quoteEn:"Silly-churl, billy-churl! Buy one coffin, get the second half off!",
    stats:[114,108,130,118,112,104],
    talents:[["蝶引来生","Guide to Afterlife",4],["安神秘法","Spirit Soother",3],["打油诗人","Playful Poet",3]]
  },
  {
    id:"CM_NAHIDA", zh:"纳西妲", en:"Nahida", gameZh:"原神", gameEn:"Genshin Impact", year:2022, region:"CN",
    packs:["cn","jrpg"], tier:3, gender:"F", roleZh:"小吉祥草王·智慧之神", roleEn:"Lesser Lord Kusanali",
    arch:"mage", pal:["#f8e0d4","#f1f5f9","#f8fafc","#22c55e","#065f46","#0f172a","#86efac"],
    quoteZh:"手牵手，知识与你分享。世界……遗忘我。", quoteEn:"Grow, grow, grow! Knowledge belongs to all.",
    stats:[102,136,124,116,124,96],
    talents:[["摩耶之殿","Illusory Heart",4],["世界树洞察","Irminsul Link",4],["梦境编织","Dream Weaver",3]]
  },
  {
    id:"CM_KAFKA", zh:"卡芙卡", en:"Kafka", gameZh:"崩坏：星穹铁道", gameEn:"Honkai: Star Rail", year:2023, region:"CN",
    packs:["cn","jrpg"], tier:3, gender:"F", roleZh:"星核猎手", roleEn:"Stellaron Hunter",
    arch:"gunner", pal:["#f6dad0","#86198f","#18181b","#ec4899","#4a044e","#09090b","#c084fc"],
    quoteZh:"听我说——该说再见了，Boom。", quoteEn:"Listen to me... Time to say bye. Boom.",
    stats:[114,122,132,116,112,102],
    talents:[["言灵暗示","Spirit Whisper",4],["悲剧尽头的颤音","Twilight Trill",4],["无畏之心","Incapable of Fear",3]]
  },
  {
    id:"CM_FIREFLY", zh:"流萤 (萨姆)", en:"Firefly (SAM)", gameZh:"崩坏：星穹铁道", gameEn:"Honkai: Star Rail", year:2024, region:"CN",
    packs:["cn","jrpg"], tier:3, gender:"F", roleZh:"格拉默铁骑·星核猎手", roleEn:"Glamoth's Iron Cavalry",
    arch:"mecha", pal:["#f8ddd0","#cbd5e1","#334155","#34d399","#064e3b","#1e1b4b","#4ade80"],
    quoteZh:"我将点燃星海！因为总有一天，我们都会从梦中醒来。", quoteEn:"I will set the seas ablaze!",
    stats:[126,102,130,116,128,86],
    talents:[["完全燃烧","Complete Combustion",4],["点燃星海","Set the Seas Ablaze",4],["橡木蛋糕卷","Oak Cake Roll",2]]
  },
  {
    id:"CM_ACHERON", zh:"黄泉", en:"Acheron", gameZh:"崩坏：星穹铁道", gameEn:"Honkai: Star Rail", year:2024, region:"CN",
    packs:["cn","jrpg"], tier:3, gender:"F", roleZh:"巡海游侠·虚无令使", roleEn:"Emanator of Nihility",
    arch:"ninja", pal:["#f4dcd4","#6b21a8","#18181b","#dc2626","#3b0764","#09090b","#ef4444"],
    quoteZh:"我为逝者哀哭……终有一日，我们将于彼岸重逢。", quoteEn:"I weep for the departed.",
    stats:[134,104,122,114,124,78],
    talents:[["残梦尽染，一刀缭断","Slashed Dream Cries in Red",4],["虚无令使","Emanator of Nihility",4],["方向感为零","Chronically Lost",2]]
  },
  {
    id:"CM_KIANA", zh:"琪亚娜·卡斯兰娜", en:"Kiana Kaslana", gameZh:"崩坏3", gameEn:"Honkai Impact 3rd", year:2016, region:"CN",
    packs:["cn","jrpg"], tier:3, gender:"F", roleZh:"终焉之律者", roleEn:"Herrscher of Finality",
    arch:"royal", pal:["#f8dfd0","#f8fafc","#f8fafc","#3b82f6","#1e3a8a","#3b0764","#60a5fa"],
    quoteZh:"为世界上所有的美好而战！", quoteEn:"Fight for all that is beautiful in the world!",
    stats:[132,96,124,116,132,102],
    talents:[["终焉之力","Authority of Finality",4],["薪炎永燃","Flamescion",4],["草履虫之魂","Tuna Spirit",3]]
  },
  {
    id:"CM_ELYSIA", zh:"爱莉希雅", en:"Elysia", gameZh:"崩坏3", gameEn:"Honkai Impact 3rd", year:2021, region:"CN",
    packs:["cn","jrpg"], tier:3, gender:"F", roleZh:"真我·人之律者", roleEn:"Herrscher of Human: Ego",
    arch:"royal", pal:["#f8e0d8","#f9a8d4","#fdf2f8","#ec4899","#831843","#3b0764","#f472b6"],
    quoteZh:"嗨，想我了吗？愿你永远保持这份如水晶般璀璨的爱意呀♪", quoteEn:"Hi~ Did you miss me? Because I love humanity!",
    stats:[124,112,136,116,126,94],
    talents:[["始源之律","Herrscher of Origin",4],["如花似玉","Flawless Pink Elf",4],["爱的诗篇","Because of You",4]]
  },
  {
    id:"CM_AMIYA", zh:"阿米娅", en:"Amiya", gameZh:"明日方舟", gameEn:"Arknights", year:2019, region:"CN",
    packs:["cn","jrpg"], tier:3, gender:"F", roleZh:"罗德岛公开领袖", roleEn:"Leader of Rhodes Island",
    arch:"mage", pal:["#f5d8c8","#44403c","#0f766e","#1e293b","#134e4a","#090d16","#38bdf8"],
    quoteZh:"博士，您还有很多事情需要处理，现在还不能休息哦！", quoteEn:"Doctor, you still have lots of work to do. You can't rest yet!",
    stats:[114,116,122,118,132,90],
    talents:[["奇美拉","Chimera Arts",4],["魔王之冠","Civilight Eterna",4],["小提琴手","Hope of Terra",3]]
  },
  {
    id:"CM_KALTSIT", zh:"凯尔希", en:"Kal'tsit", gameZh:"明日方舟", gameEn:"Arknights", year:2019, region:"CN",
    packs:["cn","jrpg"], tier:3, gender:"F", roleZh:"罗德岛医疗项目领头人", roleEn:"Head of Medical Dept.",
    arch:"mage", pal:["#f3dfd4","#d1fae5","#1e293b","#10b981","#064e3b","#090d16","#34d399"],
    quoteZh:"Mon3tr，粉碎一切威胁。（随后发表三千字哲学谜语）", quoteEn:"Mon3tr, eliminate the threat.",
    stats:[116,134,114,112,126,92],
    talents:[["Mon3tr真伤","Mon3tr True DMG",4],["万年见证者","Immortal Strategist",4],["谜语人大师","Cryptic Monologue",3]]
  },
  {
    id:"CM_SILVERASH", zh:"银灰", en:"SilverAsh", gameZh:"明日方舟", gameEn:"Arknights", year:2019, region:"CN",
    packs:["cn","jrpg"], tier:3, gender:"M", roleZh:"喀兰贸易董事长", roleEn:"CEO of Karlan Trade",
    arch:"knight", pal:["#f0d8c8","#cbd5e1","#334155","#94a3b8","#1e293b","#0f172a","#e2e8f0"],
    quoteZh:"真银斩——在喀兰的暴风雪中，唯有远见者能立于不败。", quoteEn:"Truesilver Slash! Let us see what fortune brings.",
    stats:[122,126,120,114,118,104],
    talents:[["真银斩","Truesilver Slash",4],["鹰眼视觉","Eagle Eye",3],["商界枭雄","Karlan Strategist",3]]
  },
  {
    id:"CM_LIXIAOYAO", zh:"李逍遥", en:"Li Xiaoyao", gameZh:"仙剑奇侠传", gameEn:"The Legend of Sword and Fairy", year:1995, region:"CN",
    packs:["cn","jrpg","retro"], tier:3, gender:"M", roleZh:"蜀山剑仙·余杭侠客", roleEn:"Swordsman of Shushan",
    arch:"knight", pal:["#f4cfa8","#1c1917","#1e40af","#e2e8f0","#0c4a6e","#0f172a","#7dd3fc"],
    quoteZh:"御剑乘风来，除魔天地间。既有今日，何必当初。", quoteEn:"Riding the sword upon the wind to vanquish all evil.",
    stats:[124,100,124,124,120,92],
    talents:[["酒神咒","Wine God Spell",4],["剑神御剑术","Sword God Art",4],["仙侠初恋","Wuxia Classic",4]]
  },
  {
    id:"CM_ZHAOLINGER", zh:"赵灵儿", en:"Zhao Ling'er", gameZh:"仙剑奇侠传", gameEn:"The Legend of Sword and Fairy", year:1995, region:"CN",
    packs:["cn","jrpg","retro"], tier:3, gender:"F", roleZh:"女娲后人·南诏公主", roleEn:"Descendant of Nüwa",
    arch:"royal", pal:["#f8dcd0","#1c1917","#2563eb","#86efac","#065f46","#1e3a8a","#38bdf8"],
    quoteZh:"既不回头，何必不忘；既然无缘，何须誓言。", quoteEn:"If we never look back, why must we remember?",
    stats:[118,112,132,122,128,68],
    talents:[["梦蛇女娲血","Nüwa Heritage",4],["五灵仙术","Five-Element Magic",4],["意难平白月光","Timeless Tragedy",4]]
  },
  {
    id:"CM_CHONGLOU", zh:"魔尊重楼", en:"Chonglou", gameZh:"仙剑奇侠传三", gameEn:"Chinese Paladin 3", year:2003, region:"CN",
    packs:["cn","jrpg"], tier:3, gender:"M", roleZh:"六界魔尊", roleEn:"Demon Lord of the Six Realms",
    arch:"boss", pal:["#d8b4a0","#dc2626","#18181b","#991b1b","#450a0a","#09090b","#ef4444"],
    quoteZh:"相见不如不见，有情还似无情。唯有强者配与本座一战！", quoteEn:"Only a worthy rival deserves to cross blades with the Demon Lord.",
    stats:[136,102,120,114,126,88],
    talents:[["空间撕裂","Space Rift",4],["六界至尊","Sovereign of Demons",4],["不死魔躯","Immortal Demon Body",3]]
  },
  {
    id:"CM_BAILITUSU", zh:"百里屠苏", en:"Baili Tusu", gameZh:"古剑奇谭", gameEn:"Gujian", year:2010, region:"CN",
    packs:["cn","jrpg"], tier:3, gender:"M", roleZh:"焚寂煞气剑客", roleEn:"Bearer of the Fenji Sword",
    arch:"knight", pal:["#f0d0bc","#18181b","#991b1b","#18181b","#450a0a","#09090b","#ef4444"],
    quoteZh:"虽有遗憾，并无后悔。", quoteEn:"Regrets may linger, yet I repent nothing.",
    stats:[124,96,120,114,130,66],
    talents:[["焚寂煞气","Fenji Curse Flame",4],["天墉剑法","Tianyong Swordplay",3],["向死而生","Unbroken Resolve",4]]
  },
  {
    id:"CM_YUWENTUO", zh:"宇文拓", en:"Yuwen Tuo", gameZh:"轩辕剑叁外传：天之痕", gameEn:"Xuan-Yuan Sword: Scar of the Sky", year:2000, region:"CN",
    packs:["cn","jrpg","retro"], tier:3, gender:"M", roleZh:"大隋太师·昆仑镜转世", roleEn:"Grand Preceptor of Sui",
    arch:"royal", pal:["#f2d2be","#facc15","#b45309","#f8fafc","#78350f","#1e1b4b","#fbbf24"],
    quoteZh:"宁负天下人，以一人之罪补苍天之痕。", quoteEn:"I bear the hatred of the world alone to mend the fractured sky.",
    stats:[134,126,122,116,132,76],
    talents:[["轩辕神剑","Xuan-Yuan Sword",4],["阴阳妖瞳","Heterochromatic Gaze",3],["一人独撑天","Savior in Shadow",4]]
  },
  {
    id:"CM_MIYABI", zh:"星见雅", en:"Hoshimi Miyabi", gameZh:"绝区零", gameEn:"Zenless Zone Zero", year:2024, region:"CN",
    packs:["cn","jrpg"], tier:3, gender:"F", roleZh:"对空六课课长·虚狩", roleEn:"Void Hunter of Section 6",
    arch:"ninja", pal:["#f8ded2","#18181b","#1e3a8a","#38bdf8","#0f172a","#1e1b4b","#7dd3fc"],
    quoteZh:"恶即斩。——今天也要完成剑道修行。", quoteEn:"Evil shall be cut down. Training never stops.",
    stats:[130,104,124,114,124,98],
    talents:[["霜月拔刀斩","Shimotsuki Slash",4],["虚狩之名","Void Hunter",4],["修行狂人","Unending Training",3]]
  },
  {
    id:"CM_JICANGHAI", zh:"季沧海", en:"Tarka Ji", gameZh:"永劫无间", gameEn:"Naraka: Bladepoint", year:2021, region:"CN",
    packs:["cn","fighter"], tier:3, gender:"M", roleZh:"烈豪火男", roleEn:"The Drunken Firebrand",
    arch:"fighter", pal:["#e5b896","#1c1917","#b91c1c","#f97316","#7f1d1d","#1c0a0a","#f97316"],
    quoteZh:"痛饮狂歌，火光冲天！看我颠勺连招！", quoteEn:"Drink deep and burn bright!",
    stats:[114,92,114,110,114,104],
    talents:[["迅烈如火","Blackout Flame",4],["颠勺大师","Juggle Master",3],["酒中豪杰","Blazing Wine",2]]
  },

  // ======================== SR ICONIC HEROES, VILLAINS & FAN FAVORITES ========================
  {
    id:"Q1078675", zh:"暗影刺猬", en:"Shadow the Hedgehog", gameZh:"刺猬索尼克", gameEn:"Sonic the Hedgehog", year:2001, region:"JP",
    packs:["retro","nintendo"], tier:2, gender:"M", roleZh:"究极生命体", roleEn:"Ultimate Life Form",
    arch:"creature", pal:["#e5c4a8","#18181b","#18181b","#dc2626","#450a0a","#09090b","#ef4444"],
    quoteZh:"混沌控制！我是究极生命体，暗影。", quoteEn:"Chaos Control! I am the Ultimate Life Form.",
    stats:[118,96,114,114,116,86],
    talents:[["混沌控制","Chaos Control",4],["究极生命体","Ultimate Lifeform",3]]
  },
  {
    id:"Q1062779", zh:"塔尔斯", en:"Miles 'Tails' Prower", gameZh:"刺猬索尼克", gameEn:"Sonic the Hedgehog", year:1992, region:"JP",
    packs:["retro","nintendo"], tier:2, gender:"M", roleZh:"双尾天才机械师", roleEn:"Twin-Tailed Inventor",
    arch:"creature", pal:["#f59e0b","#f59e0b","#f59e0b","#f8fafc","#0284c7","#1e3a8a","#fde047"],
    quoteZh:"索尼克，龙卷风号已经调试完毕！", quoteEn:"All systems go! The Tornado is ready for takeoff!",
    stats:[84,124,112,112,106,110],
    talents:[["双尾飞行","Twin-Tail Flight",3],["IQ300机械师","300 IQ Genius",3]]
  },
  {
    id:"Q211839", zh:"耀西", en:"Yoshi", gameZh:"超级马力欧", gameEn:"Super Mario", year:1990, region:"JP",
    packs:["nintendo","retro"], tier:2, gender:"X", roleZh:"恐龙岛好搭档", roleEn:"Loyal Dino Companion",
    arch:"creature", pal:["#22c55e","#22c55e","#16a34a","#ef4444","#0284c7","#15803d","#f8fafc"],
    quoteZh:"Yoshi~！（伸出长舌吞掉一切烦恼）", quoteEn:"Yoshi! (Swallows trouble whole)",
    stats:[88,78,120,118,108,116],
    talents:[["踏空连跳","Flutter Jump",3],["吐蛋攻击","Egg Throw",2]]
  },
  {
    id:"Q1075816", zh:"加侬多夫", en:"Ganondorf", gameZh:"塞尔达传说", gameEn:"The Legend of Zelda", year:1986, region:"JP",
    packs:["nintendo","retro"], tier:2, gender:"M", roleZh:"格鲁德魔王", roleEn:"Demon King of Hyrule",
    arch:"boss", pal:["#65a30d","#dc2626","#18181b","#d97706","#450a0a","#09090b","#a855f7"],
    quoteZh:"力量的三角只配由强者主宰！", quoteEn:"Do not look away. You witness a king's revival.",
    stats:[130,104,104,116,120,76],
    talents:[["力量三角","Triforce of Power",4],["灾厄化身","Calamity's Source",3]]
  },
  {
    id:"Q22908662", zh:"帕派瑞斯", en:"Papyrus", gameZh:"传说之下", gameEn:"Undertale", year:2015, region:"US",
    packs:["indie"], tier:2, gender:"M", roleZh:"皇家卫队梦想家", roleEn:"The Great Papyrus",
    arch:"pixel", pal:["#f8fafc","#f8fafc","#f8fafc","#dc2626","#1e3a8a","#0f172a","#ef4444"],
    quoteZh:"捏哈哈哈哈！伟大的帕派瑞斯相信你一定能成为更好的人！", quoteEn:"NYEH HEH HEH! I, the Great Papyrus, believe in you!",
    stats:[86,82,126,110,122,114],
    talents:[["意大利面大厨","Spaghetti Chef",2],["无条件信任","Pure Heart",4]]
  },
  {
    id:"Q1075778", zh:"魅塔骑士", en:"Meta Knight", gameZh:"星之卡比", gameEn:"Kirby", year:1993, region:"JP",
    packs:["nintendo","retro"], tier:2, gender:"M", roleZh:"星际假面剑客", roleEn:"Masked Galactic Swordsman",
    arch:"knight", pal:["#1e3a8a","#cbd5e1","#312e81","#facc15","#1e1b4b","#09090b","#fbbf24"],
    quoteZh:"拿起这把剑，公平一战吧。", quoteEn:"Fight me! Take this sword and face me with honor.",
    stats:[120,104,116,110,118,100],
    talents:[["宝剑伽拉夏","Galaxia",4],["骑士精神","Chivalrous Duelist",3]]
  },
  {
    id:"Q1075782", zh:"马尔斯", en:"Marth", gameZh:"火焰之纹章", gameEn:"Fire Emblem", year:1990, region:"JP",
    packs:["nintendo","jrpg","retro"], tier:2, gender:"M", roleZh:"阿利提亚英雄王", roleEn:"Hero-King of Altea",
    arch:"royal", pal:["#f5d5c0","#1d4ed8","#1e40af","#dc2626","#1e3a8a","#0f172a","#cbd5e1"],
    quoteZh:"只要有伙伴在，阿利提亚的旗帜就绝不会倒下。", quoteEn:"As a prince, before I am a brother or a son, I must protect my people.",
    stats:[108,106,118,110,118,104],
    talents:[["神剑法尔西昂","Falchion",4],["英雄王","Hero-King",3]]
  },
  {
    id:"Q1075810", zh:"西施惠", en:"Isabelle", gameZh:"动物森友会", gameEn:"Animal Crossing", year:2012, region:"JP",
    packs:["nintendo"], tier:2, gender:"F", roleZh:"岛屿事务秘书", roleEn:"Cheerful Town Secretary",
    arch:"creature", pal:["#fde047","#fde047","#22c55e","#ef4444","#38bdf8","#15803d","#fde047"],
    quoteZh:"大家早上好！今天岛上也是风和日丽的好天气呢！", quoteEn:"Good morning, everyone! Have a wonderful day on the island!",
    stats:[62,110,130,116,116,122],
    talents:[["每日岛屿广播","Island Broadcast",3],["暖心治愈","Wholesome Aura",4]]
  },
  {
    id:"Q2254840", zh:"吉尔·瓦伦蒂安", en:"Jill Valentine", gameZh:"生化危机", gameEn:"Resident Evil", year:1996, region:"JP",
    packs:["souls","retro"], tier:2, gender:"F", roleZh:"S.T.A.R.S.精英特工", roleEn:"Master of Unlocking",
    arch:"gunner", pal:["#f4cfb8","#4a2e1b","#2563eb","#f8fafc","#1e293b","#090d16","#cbd5e1"],
    quoteZh:"你想见识S.T.A.R.S.？那就如你所愿！", quoteEn:"You want S.T.A.R.S.? I'll give you S.T.A.R.S.!",
    stats:[110,108,118,116,122,102],
    talents:[["开锁大师","Master of Unlocking",3],["追迹者克星","Nemesis Slayer",3]]
  },
  {
    id:"Q2254841", zh:"艾达·王", en:"Ada Wong", gameZh:"生化危机", gameEn:"Resident Evil", year:1998, region:"JP",
    packs:["souls","retro"], tier:2, gender:"F", roleZh:"神秘红衣女间谍", roleEn:"Enigmatic Red-Clad Spy",
    arch:"ninja", pal:["#f5d5c0","#18181b","#dc2626","#18181b","#7f1d1d","#09090b","#ef4444"],
    quoteZh:"看来我们又见面了，里昂。", quoteEn:"See you around, Leon.",
    stats:[112,118,128,114,114,108],
    talents:[["钩绳枪","Grapple Gun",3],["深不可测","Enigmatic Spy",3]]
  },
  {
    id:"Q2254842", zh:"阿尔伯特·威斯克", en:"Albert Wesker", gameZh:"生化危机", gameEn:"Resident Evil", year:1996, region:"JP",
    packs:["souls","retro"], tier:2, gender:"M", roleZh:"衔尾蛇阴谋家", roleEn:"Mastermind of Umbrella",
    arch:"boss", pal:["#f0d4c0","#facc15","#18181b","#ef4444","#450a0a","#09090b","#dc2626"],
    quoteZh:"七分钟。七分钟就是我能陪你玩耍的全部时间。", quoteEn:"Seven minutes. Seven minutes is all I can spare to play with you.",
    stats:[126,124,112,112,114,82],
    talents:[["七分钟法则","Seven Minutes",3],["衔尾蛇超速","Uroboros Speed",4]]
  },
  {
    id:"Q1074288", zh:"三角头", en:"Pyramid Head", gameZh:"寂静岭2", gameEn:"Silent Hill 2", year:2001, region:"JP",
    packs:["souls"], tier:2, gender:"X", roleZh:"寂静岭处刑者", roleEn:"Executioner of Silent Hill",
    arch:"boss", pal:["#9ca3af","#78350f","#d6d3d1","#7f1d1d","#292524","#09090b","#a8a29e"],
    quoteZh:"……（拖着沉重的斩首大刀，从浓雾深处缓缓走来）", quoteEn:"... (Drags the Great Knife through the fog)",
    stats:[124,74,104,116,132,76],
    talents:[["巨型斩刀","Great Knife",4],["罪孽具象","Guilt Incarnate",4]]
  },
  {
    id:"Q2587095", zh:"真岛吾朗", en:"Goro Majima", gameZh:"如龙", gameEn:"Yakuza", year:2005, region:"JP",
    packs:["fighter","jrpg"], tier:2, gender:"M", roleZh:"嶋野的狂犬", roleEn:"Mad Dog of Shimano",
    arch:"ninja", pal:["#e8bfa0","#18181b","#eab308","#18181b","#713f12","#09090b","#e2e8f0"],
    quoteZh:"桐生酱——！无论你在神室町的哪个角落，我都会找到你！", quoteEn:"KIRYU-CHAN!!",
    stats:[118,104,126,112,120,96],
    talents:[["真岛无处不在","Majima Everywhere",4],["狂犬短刀","Mad Dog Style",3]]
  },
  {
    id:"Q28922669", zh:"9S (寄叶九号S型)", en:"9S (YoRHa No.9 Type S)", gameZh:"尼尔：机械纪元", gameEn:"NieR: Automata", year:2017, region:"JP",
    packs:["jrpg","souls"], tier:2, gender:"M", roleZh:"寄叶扫描型人造人", roleEn:"YoRHa Scanner Android",
    arch:"mage", pal:["#f5ebe0","#f1f5f9","#18181b","#38bdf8","#1e293b","#090d16","#38bdf8"],
    quoteZh:"叫我Nines就好！2B，我会一直守护你的。", quoteEn:"Call me Nines! I'll always have your back, 2B.",
    stats:[104,126,116,110,112,72],
    talents:[["黑客入侵","System Hacking",4],["真相探求者","Curiosity Protocol",3]]
  },
  {
    id:"Q2545492", zh:"希里", en:"Ciri", gameZh:"巫师3：狂猎", gameEn:"The Witcher 3", year:2015, region:"PL",
    packs:["western","souls"], tier:2, gender:"F", roleZh:"时空之女·辛特拉幼狮", roleEn:"Lady of Space and Time",
    arch:"knight", pal:["#f5d9c8","#e2e8f0","#f8fafc","#34d399","#064e3b","#1e1b4b","#cbd5e1"],
    quoteZh:"这是我的故事，不是预言的故事。", quoteEn:"This is my story, not destiny's.",
    stats:[124,104,122,114,122,98],
    talents:[["上古之血","Elder Blood",4],["时空闪烁","Blink Strike",4]]
  },
  {
    id:"Q2254846", zh:"叶奈法", en:"Yennefer of Vengerberg", gameZh:"巫师3：狂猎", gameEn:"The Witcher 3", year:2015, region:"PL",
    packs:["western"], tier:2, gender:"F", roleZh:"温格堡女术士", roleEn:"Sorceress of Vengerberg",
    arch:"mage", pal:["#f5ded0","#18181b","#18181b","#a855f7","#3b0764","#09090b","#c084fc"],
    quoteZh:"丁香与醋栗的香气，从来只属于不愿妥协的人。", quoteEn:"Lilac and gooseberries — never settle for less.",
    stats:[114,126,124,112,118,90],
    talents:[["混沌魔法","Chaos Sorcery",4],["丁香与醋栗","Lilac & Gooseberries",3]]
  },
  {
    id:"Q2366478", zh:"盖拉斯·瓦卡里安", en:"Garrus Vakarian", gameZh:"质量效应", gameEn:"Mass Effect", year:2007, region:"CA",
    packs:["western"], tier:2, gender:"M", roleZh:"突锐狙击手·大天使", roleEn:"Archangel of Omega",
    arch:"gunner", pal:["#64748b","#334155","#1e3a8a","#38bdf8","#0f172a","#1e293b","#38bdf8"],
    quoteZh:"等一下，薛帕德，我还在校准主炮。", quoteEn:"Can it wait for a bit? I'm in the middle of some calibrations.",
    stats:[114,110,124,110,122,96],
    talents:[["主炮校准","Master Calibrator",3],["银河死党","No Shepard Without Vakarian",4]]
  },
  {
    id:"Q1078680", zh:"杀手47", en:"Agent 47", gameZh:"杀手", gameEn:"Hitman", year:2000, region:"EU",
    packs:["western"], tier:2, gender:"M", roleZh:"条形码克隆杀手", roleEn:"ICA Master Assassin",
    arch:"gunner", pal:["#f0cfb8","#f0cfb8","#18181b","#dc2626","#18181b","#09090b","#cbd5e1"],
    quoteZh:"名称不过是给朋友准备的，所以我不需要名字。", quoteEn:"Names are for friends, so I don't need one.",
    stats:[118,122,106,116,122,104],
    talents:[["千面伪装","Master of Disguise",4],["寂静刺客","Silent Assassin",4]]
  },
  {
    id:"Q1062785", zh:"普莱斯队长", en:"Captain John Price", gameZh:"使命召唤：现代战争", gameEn:"Call of Duty: Modern Warfare", year:2007, region:"US",
    packs:["western"], tier:2, gender:"M", roleZh:"141特遣队队长", roleEn:"Task Force 141 Leader",
    arch:"gunner", pal:["#e5be9e","#5c3d28","#3f6212","#78350f","#1e293b","#0f172a","#94a3b8"],
    quoteZh:"Bravo Six，准备行动，关闭夜视。", quoteEn:"Bravo Six, going dark.",
    stats:[114,114,118,116,126,96],
    talents:[["Bravo Six","Going Dark",4],["141传奇指挥","Task Force 141",3]]
  },
  {
    id:"Q22908666", zh:"幽灵 (西蒙·莱利)", en:"Ghost (Simon Riley)", gameZh:"使命召唤：现代战争", gameEn:"Call of Duty: Modern Warfare", year:2009, region:"US",
    packs:["western"], tier:2, gender:"M", roleZh:"骷髅面罩特战队员", roleEn:"Skull-Masked Operator",
    arch:"gunner", pal:["#f8fafc","#334155","#1e293b","#cbd5e1","#1f2937","#09090b","#94a3b8"],
    quoteZh:"选择往往伴随代价，而我早已习惯走在阴影里。", quoteEn:"Choices have consequences.",
    stats:[116,106,120,114,124,78],
    talents:[["骷髅面罩","Skull Balaclava",4],["幽灵潜杀","Ghost Protocol",3]]
  },
  {
    id:"Q1078677", zh:"零度 (绝对零度)", en:"Sub-Zero", gameZh:"真人快打", gameEn:"Mortal Kombat", year:1992, region:"US",
    packs:["fighter","retro"], tier:2, gender:"M", roleZh:"林鬼宗师", roleEn:"Grandmaster of the Lin Kuei",
    arch:"ninja", pal:["#e5c0a0","#18181b","#2563eb","#38bdf8","#0c4a6e","#090d16","#7dd3fc"],
    quoteZh:"感受林鬼寒冰的凛冽吧！", quoteEn:"For the Lin Kuei! Feel the chill of despair.",
    stats:[118,104,112,116,118,92],
    talents:[["极寒冰冻","Cryomancy",4],["林鬼宗师","Lin Kuei Grandmaster",3]]
  },
  {
    id:"Q1078674", zh:"豪鬼", en:"Akuma", gameZh:"街头霸王", gameEn:"Street Fighter", year:1994, region:"JP",
    packs:["fighter","retro"], tier:2, gender:"M", roleZh:"拳之极者", roleEn:"Master of the Fist",
    arch:"boss", pal:["#9a3412","#dc2626","#1e293b","#dc2626","#450a0a","#09090b","#f97316"],
    quoteZh:"一瞬千击！灭杀！", quoteEn:"Die one thousand deaths! Messatsu!",
    stats:[134,90,108,114,122,80],
    talents:[["瞬狱杀","Raging Demon",4],["杀意波动","Satsui no Hado",4]]
  },
  {
    id:"Q1062782", zh:"草薙京", en:"Kyo Kusanagi", gameZh:"拳皇", gameEn:"The King of Fighters", year:1994, region:"JP",
    packs:["fighter","retro"], tier:2, gender:"M", roleZh:"草薙流古武术传人", roleEn:"Scion of the Kusanagi Flame",
    arch:"fighter", pal:["#f0cfb8","#3b2314","#18181b","#f8fafc","#7c2d12","#1c0a0a","#f97316"],
    quoteZh:"燃烧吧！接招，大蛇薙！", quoteEn:"Moero daro? Time to burn!",
    stats:[118,94,118,114,116,96],
    talents:[["里百八式·大蛇薙","Orochinagi",4],["赤炎血脉","Kusanagi Flame",3]]
  },
  {
    id:"Q1078682", zh:"特瑞·博加德", en:"Terry Bogard", gameZh:"饿狼传说", gameEn:"Fatal Fury", year:1991, region:"JP",
    packs:["fighter","retro"], tier:2, gender:"M", roleZh:"南镇饿狼", roleEn:"The Legendary Hungry Wolf",
    arch:"fighter", pal:["#ecc4a4","#facc15","#dc2626","#2563eb","#991b1b","#1e3a8a","#fbbf24"],
    quoteZh:"Are you OK? Buster Wolf!!", quoteEn:"Hey, c'mon, c'mon! Are you OK? Buster Wolf!",
    stats:[114,88,120,114,116,104],
    talents:[["能量喷泉","Power Geyser",4],["你还好吗","Are You OK?",3]]
  },
  {
    id:"Q1078685", zh:"索尔·巴德盖", en:"Sol Badguy", gameZh:"罪恶装备", gameEn:"Guilty Gear", year:1998, region:"JP",
    packs:["fighter","retro"], tier:2, gender:"M", roleZh:"背德之炎", roleEn:"The Flame of Corruption",
    arch:"fighter", pal:["#e5bc9c","#5c3d28","#dc2626","#f8fafc","#7f1d1d","#1c0a0a","#f97316"],
    quoteZh:"废话少说，直接用拳头谈！Volcanic Viper!", quoteEn:"Let's rock! Heaven or Hell!",
    stats:[126,108,112,108,120,90],
    talents:[["封炎剑","Outrage MK.II",4],["龙之安装","Dragon Install",4]]
  },
  {
    id:"Q22908670", zh:"苦力怕", en:"Creeper", gameZh:"我的世界", gameEn:"Minecraft", year:2009, region:"SE",
    packs:["indie","western"], tier:2, gender:"X", roleZh:"绿色自爆苦力", roleEn:"Silent Explosive Mob",
    arch:"pixel", pal:["#22c55e","#16a34a","#16a34a","#18181b","#14532d","#090d16","#86efac"],
    quoteZh:"Tssssss……BOOM！（辛苦三小时建的房子没了）", quoteEn:"Tssssss... BOOM! (Aww man!)",
    stats:[118,52,114,128,90,108],
    talents:[["静步爆破","Silent Detonation",4],["建筑师噩梦","House Wrecker",4]]
  },
  {
    id:"Q22908672", zh:"茶杯头", en:"Cuphead", gameZh:"茶杯头", gameEn:"Cuphead", year:2017, region:"CA",
    packs:["indie"], tier:2, gender:"M", roleZh:"橡胶管冒险家", roleEn:"Inkwell Isle Adventurer",
    arch:"pixel", pal:["#f8fafc","#dc2626","#18181b","#dc2626","#7f1d1d","#1c1917","#38bdf8"],
    quoteZh:"与恶魔打赌输掉灵魂？那就靠指尖激光打回来！", quoteEn:"A brawl is surely brewing! Wallop!",
    stats:[104,84,116,112,122,94],
    talents:[["指尖弹幕","Peashooter Finger",3],["粉色格挡","Parry Slap",3]]
  },
  {
    id:"Q22908674", zh:"铲子骑士", en:"Shovel Knight", gameZh:"铲子骑士", gameEn:"Shovel Knight", year:2014, region:"US",
    packs:["indie","retro"], tier:2, gender:"M", roleZh:"铁铲正义骑士", roleEn:"Steel Thy Shovel",
    arch:"knight", pal:["#38bdf8","#2563eb","#0284c7","#facc15","#1e3a8a","#0f172a","#cbd5e1"],
    quoteZh:"举起铁铲，为了正义与圆盾骑士！", quoteEn:"Steel thy shovel! For Shovelry!",
    stats:[106,96,114,110,124,106],
    talents:[["铁铲下劈","Shovel Drop",3],["铲之骑士道","Code of Shovelry",3]]
  },
  {
    id:"CM_ORI", zh:"奥日", en:"Ori", gameZh:"奥日与黑暗森林", gameEn:"Ori and the Blind Forest", year:2015, region:"EU",
    packs:["indie"], tier:2, gender:"X", roleZh:"尼布尔森林之光", roleEn:"Guardian Spirit of Nibel",
    arch:"creature", pal:["#f8fafc","#e0f2fe","#e0f2fe","#38bdf8","#0c4a6e","#1e1b4b","#7dd3fc"],
    quoteZh:"微弱之光也能穿越最深的黑暗，重燃森林生机。", quoteEn:"The light of the forest lives on within us.",
    stats:[98,98,122,110,124,102],
    talents:[["精灵之光","Sein's Light",4],["猛击借力","Bash Acrobatics",3]]
  },
  {
    id:"CM_BEHEADED", zh:"枭首者", en:"The Beheaded", gameZh:"死亡细胞", gameEn:"Dead Cells", year:2018, region:"FR",
    packs:["indie","souls"], tier:2, gender:"X", roleZh:"不死细胞囚犯", roleEn:"Immortal Cell Prisoner",
    arch:"ninja", pal:["#f97316","#facc15","#1e293b","#dc2626","#3b0764","#09090b","#f97316"],
    quoteZh:"死吧、学习、再来一次！（竖起一根大拇指）", quoteEn:"Kill. Die. Learn. Repeat.",
    stats:[118,86,110,108,128,96],
    talents:[["细胞重组","Immortal Homunculus",4],["五细胞受苦","5BC Mastery",3]]
  },
  {
    id:"CM_DAVE", zh:"戴夫", en:"Dave the Diver", gameZh:"潜水员戴夫", gameEn:"Dave the Diver", year:2023, region:"JP",
    packs:["indie"], tier:2, gender:"M", roleZh:"蓝洞潜水员·寿司店帮手", roleEn:"Blue Hole Diver & Sushi Server",
    arch:"hero", pal:["#ecc4a4","#44403c","#18181b","#facc15","#0369a1","#0c4a6e","#38bdf8"],
    quoteZh:"白天深海捉鲨鱼，晚上回班乔寿司端茶倒水，真充实啊！", quoteEn:"Dive by day, serve sushi by night!",
    stats:[94,96,120,108,118,118],
    talents:[["蓝洞鱼叉","Harpoon Master",3],["全能打工人","Sushi Hustler",3]]
  },
  {
    id:"CM_MONIKA", zh:"莫妮卡", en:"Monika", gameZh:"心跳文学部", gameEn:"Doki Doki Literature Club!", year:2017, region:"US",
    packs:["indie"], tier:2, gender:"F", roleZh:"文学部部长", roleEn:"President of the Literature Club",
    arch:"mage", pal:["#f6d6c4","#92400e","#78716c","#22c55e","#14532d","#09090b","#4ade80"],
    quoteZh:"只要莫妮卡就好。Just Monika.", quoteEn:"Every day, I imagine a future where I can be with you. Just Monika.",
    stats:[82,126,122,114,114,98],
    talents:[["改写游戏文件","File Manipulation",4],["打破第四面墙","Just Monika",4]]
  },
  {
    id:"CM_LEE_SIN", zh:"李青 (盲僧)", en:"Lee Sin", gameZh:"英雄联盟", gameEn:"League of Legends", year:2011, region:"US",
    packs:["fighter","western"], tier:2, gender:"M", roleZh:"艾欧尼亚武僧", roleEn:"The Blind Monk",
    arch:"fighter", pal:["#e5b896","#dc2626","#7f1d1d","#facc15","#7c2d12","#1c0a0a","#f97316"],
    quoteZh:"一库！双眼失明丝毫不影响我追捕敌人，因为我能闻到他们身上的臭味。", quoteEn:"Your will, my hands. Hiku!",
    stats:[118,100,116,118,122,96],
    talents:[["猛龙摆尾","Dragon's Rage (InSec)",4],["天音波","Sonic Wave",3]]
  },
  {
    id:"CM_VI", zh:"蔚", en:"Vi", gameZh:"英雄联盟", gameEn:"League of Legends", year:2012, region:"US",
    packs:["fighter","western"], tier:2, gender:"F", roleZh:"皮尔特沃夫执法官", roleEn:"The Piltover Enforcer",
    arch:"fighter", pal:["#f0cbb2","#ec4899","#1e293b","#38bdf8","#3b0764","#0f172a","#38bdf8"],
    quoteZh:"先打一顿，打完了再问问题。", quoteEn:"Punch first. Ask questions while punching.",
    stats:[118,88,118,114,122,92],
    talents:[["海克斯铁拳","Atlas Gauntlets",4],["霸天冲锋","Cease and Desist",3]]
  },
  {
    id:"CM_PUDGE", zh:"帕吉 (屠夫)", en:"Pudge", gameZh:"Dota 2", gameEn:"Dota 2", year:2011, region:"US",
    packs:["fighter","western"], tier:2, gender:"M", roleZh:"肉钩屠夫", roleEn:"The Butcher",
    arch:"boss", pal:["#b49a86","#57534e","#7f1d1d","#4d7c0f","#1c1917","#09090b","#a8a29e"],
    quoteZh:"新鲜的肉！盲钩阴影必中！", quoteEn:"Ahhh... Fresh meat!",
    stats:[114,72,110,118,122,108],
    talents:[["致命肉钩","Meat Hook",4],["腐肉堆积","Flesh Heap",3]]
  },
  {
    id:"CM_STALKER_V", zh:"V", en:"V", gameZh:"赛博朋克2077", gameEn:"Cyberpunk 2077", year:2020, region:"PL",
    packs:["western"], tier:2, gender:"X", roleZh:"夜之城大人物雇佣兵", roleEn:"Night City Mercenary",
    arch:"gunner", pal:["#ecc4a4","#2563eb","#1e293b","#facc15","#be123c","#090d16","#38bdf8"],
    quoteZh:"无名小卒，还是名扬天下？来生酒吧，给我也留一杯。", quoteEn:"Quiet life, or blaze of glory?",
    stats:[120,104,116,112,122,82],
    talents:[["斯安威斯坦","Sandevistan",4],["螳螂刀","Mantis Blades",3]]
  },
  {
    id:"CM_DOVAHKIIN", zh:"最后之龙裔", en:"The Last Dragonborn", gameZh:"上古卷轴V：天际", gameEn:"The Elder Scrolls V: Skyrim", year:2011, region:"US",
    packs:["western"], tier:2, gender:"X", roleZh:"天际抓根宝", roleEn:"Dovahkiin of Skyrim",
    arch:"knight", pal:["#e5be9e","#57534e","#44403c","#cbd5e1","#1e293b","#0f172a","#e2e8f0"],
    quoteZh:"FUS RO DAH！！（顺手偷走了全城人的奶酪轮）", quoteEn:"FUS RO DAH!!",
    stats:[130,104,112,122,124,112],
    talents:[["不卸之力","Unrelenting Force",4],["潜行弓神","Stealth Archer",4]]
  },
  {
    id:"CM_HEAVY", zh:"重装兵", en:"Heavy Weapons Guy", gameZh:"军团要塞2", gameEn:"Team Fortress 2", year:2007, region:"US",
    packs:["western","fighter"], tier:2, gender:"M", roleZh:"红蓝队重火力手", roleEn:"Heavy Weapons Specialist",
    arch:"gunner", pal:["#e8bfa0","#e8bfa0","#b91c1c","#44403c","#7f1d1d","#1c1917","#94a3b8"],
    quoteZh:"我的萨沙每秒烧掉四十万美元……三明治真好吃！", quoteEn:"It costs $400,000 to fire this weapon... for twelve seconds.",
    stats:[118,96,120,116,120,100],
    talents:[["萨沙加特林","Sasha Minigun",3],["俄语文学博士","Sandvich Power",3]]
  },
  {
    id:"CM_WENDI", zh:"温迪", en:"Venti", gameZh:"原神", gameEn:"Genshin Impact", year:2020, region:"CN",
    packs:["cn","jrpg"], tier:2, gender:"M", roleZh:"吟游诗人·风神巴巴托斯", roleEn:"Anemo Archon Barbatos",
    arch:"mage", pal:["#f6dac8","#1e293b","#15803d","#f8fafc","#065f46","#0f172a","#34d399"],
    quoteZh:"诶嘿~ 风起的时候，就适合听歌和喝蒲公英酒！", quoteEn:"Ehe~ Wouldn't gliding be faster?",
    stats:[104,114,126,116,108,118],
    talents:[["风神之诗","Wind's Grand Ode",4],["诶嘿","Ehe~",3]]
  },
  {
    id:"CM_MARCH7", zh:"三月七", en:"March 7th", gameZh:"崩坏：星穹铁道", gameEn:"Honkai: Star Rail", year:2023, region:"CN",
    packs:["cn","jrpg"], tier:2, gender:"F", roleZh:"星穹列车摄影师", roleEn:"Astral Express Trailblazer",
    arch:"mage", pal:["#f8dfd2","#f9a8d4","#f8fafc","#38bdf8","#0284c7","#3b0764","#7dd3fc"],
    quoteZh:"快看镜头！本姑娘今天也是元气满满！", quoteEn:"Check out this awesome move! Say cheese!",
    stats:[96,92,126,112,114,116],
    talents:[["六相冰","Six-Phased Ice",3],["随手拍奇迹","Trailblaze Camera",2]]
  },
  {
    id:"CM_ELLEN", zh:"艾莲·乔", en:"Ellen Joe", gameZh:"绝区零", gameEn:"Zenless Zone Zero", year:2024, region:"CN",
    packs:["cn","jrpg"], tier:2, gender:"F", roleZh:"维多利亚家政鲨鱼妹", roleEn:"Victoria Housekeeping Maid",
    arch:"ninja", pal:["#f7dcd2","#18181b","#18181b","#dc2626","#1e293b","#09090b","#38bdf8"],
    quoteZh:"好麻烦……快点打完收工，我还想睡午觉呢。", quoteEn:"Ugh, so much work... Let's wrap this up fast.",
    stats:[118,96,126,110,108,100],
    talents:[["急冻巨剪","Flash Freeze Scissors",4],["鲨鱼巡游","Roaming Shark",3]]
  },
  {
    id:"CM_TEXAS", zh:"德克萨斯", en:"Texas", gameZh:"明日方舟", gameEn:"Arknights", year:2019, region:"CN",
    packs:["cn","jrpg"], tier:2, gender:"F", roleZh:"企鹅物流信使", roleEn:"Penguin Logistics Courier",
    arch:"ninja", pal:["#f4d6c4","#1c1917","#1e293b","#dc2626","#3b1d2e","#09090b","#f97316"],
    quoteZh:"剑雨已至。——别动我的巧克力棒。", quoteEn:"Sword Rain. Don't touch my Pocky.",
    stats:[116,104,122,112,118,96],
    talents:[["剑雨","Sword Rain",4],["缄默剑技","Omertosa",4]]
  },
  {
    id:"CM_LINYUERU", zh:"林月如", en:"Lin Yueru", gameZh:"仙剑奇侠传", gameEn:"The Legend of Sword and Fairy", year:1995, region:"CN",
    packs:["cn","jrpg","retro"], tier:2, gender:"F", roleZh:"林家堡大小姐", roleEn:"Heiress of Lin Manor",
    arch:"fighter", pal:["#f6d6c4","#1c1917","#9333ea","#f8fafc","#4c1d95","#1e1b4b","#c084fc"],
    quoteZh:"吃到老，玩到老！原来我已经这么老了……", quoteEn:"Eat together, play together, until we grow old.",
    stats:[110,102,124,116,126,72],
    talents:[["斩龙诀","Dragon-Slaying Art",3],["红颜知己","Unforgettable Vow",4]]
  },
  {
    id:"CM_BAJIE", zh:"猪八戒", en:"Zhu Bajie", gameZh:"黑神话：悟空", gameEn:"Black Myth: Wukong", year:2024, region:"CN",
    packs:["cn","souls"], tier:2, gender:"M", roleZh:"净坛使者·天蓬元帅", roleEn:"Marshal Canopy",
    arch:"creature", pal:["#e5b8a0","#44403c","#78350f","#d97706","#451a03","#1c1917","#fbbf24"],
    quoteZh:"嘿嘿，小猴子，你可比你那老叔倔多了！", quoteEn:"Heh, little monkey, you're just as stubborn as your uncle!",
    stats:[112,98,122,118,116,104],
    talents:[["九齿钉耙","Nine-Tooth Rake",4],["情深意重","Old Comrade",3]]
  },
  {
    id:"CM_ZERO", zh:"杰洛", en:"Zero", gameZh:"洛克人X", gameEn:"Mega Man X", year:1993, region:"JP",
    packs:["retro","souls"], tier:2, gender:"M", roleZh:"特A级非正规猎人", roleEn:"S-Class Maverick Hunter",
    arch:"mecha", pal:["#f4cfa8","#facc15","#dc2626","#f8fafc","#7f1d1d","#0f172a","#22c55e"],
    quoteZh:"我从来不是为了正义而战，我只为守护我相信的人。", quoteEn:"I never cared about justice. I only fight for the people I believe in.",
    stats:[124,104,120,114,124,84],
    talents:[["Z光剑","Z-Saber",4],["赤红闪电","Crimson Hunter",3]]
  },
  {
    id:"CM_ALUCARD", zh:"阿鲁卡多", en:"Alucard", gameZh:"恶魔城：月下夜想曲", gameEn:"Castlevania: Symphony of the Night", year:1997, region:"JP",
    packs:["retro","souls"], tier:2, gender:"M", roleZh:"德古拉之子·半吸血鬼", roleEn:"Son of Dracula",
    arch:"royal", pal:["#f5e8e0","#facc15","#18181b","#d97706","#3b0764","#09090b","#e2e8f0"],
    quoteZh:"邪恶得以猖獗，只需好人袖手旁观。", quoteEn:"All that is necessary for evil to triumph is for good men to do nothing.",
    stats:[126,114,124,116,120,90],
    talents:[["真空刃","Crissaegrim",4],["暗夜变身","Bat/Wolf/Mist Form",3]]
  },
  {
    id:"CM_SPYRO", zh:"斯派罗", en:"Spyro the Dragon", gameZh:"小龙斯派罗", gameEn:"Spyro", year:1998, region:"US",
    packs:["retro","western"], tier:2, gender:"M", roleZh:"紫色幼龙", roleEn:"Purple Dragon",
    arch:"creature", pal:["#9333ea","#facc15","#7e22ce","#f97316","#3b0764","#1e1b4b","#fbbf24"],
    quoteZh:"看起来有需要喷火解决的麻烦了！", quoteEn:"Looks like I've got some things to do!",
    stats:[98,88,116,112,110,112],
    talents:[["龙焰滑翔","Flame & Glide",3],["宝石收集者","Gem Hunter",2]]
  },
  {
    id:"CM_CRASH", zh:"古惑狼", en:"Crash Bandicoot", gameZh:"古惑狼", gameEn:"Crash Bandicoot", year:1996, region:"US",
    packs:["retro","western"], tier:2, gender:"M", roleZh:"旋转袋狸", roleEn:"Spinning Marsupial",
    arch:"creature", pal:["#f97316","#dc2626","#ea580c","#2563eb","#15803d","#0f172a","#facc15"],
    quoteZh:"Whoa!!（高速旋转撞碎木箱）", quoteEn:"Whoa!!",
    stats:[96,68,118,120,112,116],
    talents:[["飓风旋转","Cyclone Spin",3],["阿库阿库面具","Aku Aku Shield",3]]
  },
  {
    id:"CM_SOLAIRE_ARTORIAS", zh:"深渊漫步者亚尔特留斯", en:"Knight Artorias", gameZh:"黑暗之魂", gameEn:"Dark Souls", year:2011, region:"JP",
    packs:["souls"], tier:2, gender:"M", roleZh:"葛温四骑士之一", roleEn:"The Abysswalker",
    arch:"knight", pal:["#94a3b8","#1e3a8a","#1e3a8a","#94a3b8","#1e1b4b","#09090b","#60a5fa"],
    quoteZh:"他以断臂持剑，将大盾留给了忠犬希夫，独自沉入深渊。", quoteEn:"He left his greatshield to Sif and faced the Abyss alone.",
    stats:[126,96,118,112,130,66],
    talents:[["狼剑翻腾","Wolf Knight Greatsword",4],["深渊漫步","Abysswalker",4]]
  },
  {
    id:"CM_MONOKUMA", zh:"黑白熊", en:"Monokuma", gameZh:"弹丸论破", gameEn:"Danganronpa", year:2010, region:"JP",
    packs:["jrpg"], tier:2, gender:"X", roleZh:"希望之峰学园长", roleEn:"Headmaster of Hope's Peak",
    arch:"creature", pal:["#f8fafc","#18181b","#18181b","#dc2626","#3b0764","#09090b","#ef4444"],
    quoteZh:"唔噗噗噗~ 绝望的时间到了！", quoteEn:"Upupupu~ It's punishment time!",
    stats:[94,118,116,114,104,108],
    talents:[["学级裁判","Class Trial Host",3],["唔噗噗噗","Despair Bear",3]]
  },
  {
    id:"CM_SHULK", zh:"修尔克", en:"Shulk", gameZh:"异度神剑", gameEn:"Xenoblade Chronicles", year:2010, region:"JP",
    packs:["nintendo","jrpg"], tier:2, gender:"M", roleZh:"蒙纳多继承者", roleEn:"Wielder of the Monado",
    arch:"knight", pal:["#f4d0b8","#facc15","#dc2626","#f8fafc","#0c4a6e","#1e1b4b","#38bdf8"],
    quoteZh:"我真切地感受到了！未来由我们亲手改写！", quoteEn:"I'm really feeling it! This is the Monado's power!",
    stats:[118,114,110,108,120,106],
    talents:[["神剑蒙纳多","The Monado",4],["未来视","Vision Foresight",4]]
  },
  {
    id:"CM_PYRA", zh:"焰", en:"Pyra", gameZh:"异度神剑2", gameEn:"Xenoblade Chronicles 2", year:2017, region:"JP",
    packs:["nintendo","jrpg"], tier:2, gender:"F", roleZh:"天之圣杯", roleEn:"The Aegis of Flame",
    arch:"knight", pal:["#f8d8c8","#dc2626","#dc2626","#22c55e","#7f1d1d","#1c0a0a","#f97316"],
    quoteZh:"带我去乐园吧，莱克斯。", quoteEn:"Take me to Elysium, Rex.",
    stats:[122,106,124,110,120,96],
    talents:[["天之圣杯","Aegis Flame",4],["料理达人","Warm Hearth",2]]
  },
  {
    id:"CM_SABER", zh:"阿尔托莉雅 (Saber)", en:"Artoria Pendragon (Saber)", gameZh:"Fate/stay night", gameEn:"Fate/stay night", year:2004, region:"JP",
    packs:["jrpg"], tier:2, gender:"F", roleZh:"骑士王·剑阶从者", roleEn:"King of Knights",
    arch:"royal", pal:["#f7d8c6","#facc15","#1d4ed8","#e2e8f0","#1e3a8a","#0f172a","#fde047"],
    quoteZh:"试问，你就是我的Master吗？誓约胜利之剑！", quoteEn:"I ask of you. Are you my Master? Excalibur!",
    stats:[128,108,126,122,130,86],
    talents:[["誓约胜利之剑","Excalibur",4],["阿瓦隆","Avalon",4],["大胃王骑士","Bottomless Appetite",2]]
  },
  {
    id:"CM_STALKER_GHOST_COD", zh:"克莱门汀", en:"Clementine", gameZh:"行尸走肉", gameEn:"The Walking Dead", year:2012, region:"US",
    packs:["western","indie"], tier:2, gender:"F", roleZh:"末世孤女成长者", roleEn:"Enduring Survivor",
    arch:"cowboy", pal:["#d4a373","#1c1917","#2563eb","#f8fafc","#374151","#111827","#94a3b8"],
    quoteZh:"把头发剪短，永远别停下脚步。", quoteEn:"Keep that hair short.",
    stats:[94,104,118,112,130,82],
    talents:[["李的教诲","Lee's Legacy",4],["逆境成长","Unbreakable Spirit",3]]
  },
  {
    id:"CM_ISAAC_CLARKE", zh:"艾萨克·克拉克", en:"Isaac Clarke", gameZh:"死亡空间", gameEn:"Dead Space", year:2008, region:"US",
    packs:["western","souls"], tier:2, gender:"M", roleZh:"CEC宇宙工程师", roleEn:"CEC Systems Engineer",
    arch:"mecha", pal:["#d4a373","#44403c","#78350f","#38bdf8","#0f172a","#09090b","#38bdf8"],
    quoteZh:"切断四肢——我只是来修飞船的工程师啊！", quoteEn:"Cut off their limbs! I'm just an engineer!",
    stats:[108,120,104,112,126,74],
    talents:[["等离子切割枪","Plasma Cutter",4],["硬核工程师","Stasis & Kinesis",3]]
  },
  {
    id:"CM_AMATERASU", zh:"天照大神", en:"Amaterasu", gameZh:"大神", gameEn:"Ōkami", year:2006, region:"JP",
    packs:["jrpg","nintendo"], tier:2, gender:"F", roleZh:"白狼太阳神", roleEn:"Goddess of the Sun",
    arch:"creature", pal:["#f8fafc","#dc2626","#f8fafc","#dc2626","#9a3412","#1e1b4b","#facc15"],
    quoteZh:"笔神降世，一笔绘春风，驱散百妖常暗！", quoteEn:"With a stroke of the Celestial Brush, Nippon blooms anew.",
    stats:[126,104,124,110,122,116],
    talents:[["笔调神技","Celestial Brush",4],["太阳神威","Origin of All That Is Good",4]]
  },
  {
    id:"CM_SAM_BRIDGES", zh:"山姆·波特·布里吉斯", en:"Sam Porter Bridges", gameZh:"死亡搁浅", gameEn:"Death Stranding", year:2019, region:"JP",
    packs:["western","souls"], tier:2, gender:"M", roleZh:"传奇末世快递员", roleEn:"Legendary Porter",
    arch:"mecha", pal:["#e5be9e","#5c3d28","#1e3a8a","#facc15","#334155","#0f172a","#38bdf8"],
    quoteZh:"Keep on keeping on! 我是快递员，负责重新连接破碎的世界。", quoteEn:"Keep on keeping on! Reconnecting a fractured world.",
    stats:[98,96,112,112,134,104],
    talents:[["回归者","Repatriate",4],["点赞达人","100,000 Likes",3]]
  },
  {
    id:"CM_V1", zh:"V1", en:"V1", gameZh:"ULTRAKILL", gameEn:"ULTRAKILL", year:2020, region:"EU",
    packs:["indie","souls"], tier:2, gender:"X", roleZh:"嗜血战争机器", roleEn:"Blood-Fueled Machine",
    arch:"mecha", pal:["#1d4ed8","#facc15","#1e40af","#facc15","#7f1d1d","#09090b","#fbbf24"],
    quoteZh:"人类已灭，鲜血即燃料，地狱已满。", quoteEn:"MANKIND IS DEAD. BLOOD IS FUEL. HELL IS FULL.",
    stats:[132,96,104,106,120,104],
    talents:[["弹币射击","Marksman Coin",4],["鲜血回能","Blood Is Fuel",4]]
  },
  {
    id:"CM_NIKO", zh:"尼可", en:"Niko", gameZh:"OneShot", gameEn:"OneShot", year:2016, region:"US",
    packs:["indie"], tier:2, gender:"X", roleZh:"手捧太阳的旅者", roleEn:"Messiah of the Sun",
    arch:"pixel", pal:["#f6d6c4","#3b2314","#7c3aed","#facc15","#1e1b4b","#09090b","#fde047"],
    quoteZh:"我不是猫啦！……玩家，你还会一直陪着我吗？", quoteEn:"I'm not a cat! ...Player, are you still there?",
    stats:[64,96,130,108,118,114],
    talents:[["炽热灯泡","The Sun",4],["羁绊对话","Speaks to Player",4]]
  },
  {
    id:"CM_LAMB", zh:"咩咩圣羊", en:"The Lamb", gameZh:"咩咩启示录", gameEn:"Cult of the Lamb", year:2022, region:"AU",
    packs:["indie"], tier:2, gender:"X", roleZh:"红冠教主", roleEn:"Bearer of the Red Crown",
    arch:"creature", pal:["#f8fafc","#18181b","#dc2626","#f8fafc","#7f1d1d","#09090b","#ef4444"],
    quoteZh:"咩——！（一边经营温馨农庄，一边召唤红冠旧神）", quoteEn:"Baa! (Runs a cozy village and an eldritch cult)",
    stats:[110,102,122,108,114,108],
    talents:[["赤红王冠","The Red Crown",4],["可爱教主","Cozy Cult Leader",3]]
  }
];

// Main Application Controller for GameVerse Cards (游界万抽)
import {
  ALL_CHARACTERS, CHAR_BY_ID, TOTAL_CHARACTERS, RARITIES, REGION_LABELS, PACK_KINDS,
  TROPHY_TRACKS, TROPHY_GRADES, TROPHY_REWARDS,
  loadSave, persistSave, computeStats, recordPull, drawOne, getEffectiveWeights,
  xpForLevel, openLevelChest, getMarketShelf, getFreeClaimRemaining, claimFreeMarketPack,
  checkNewTrophies, claimDailyGift, todayKey,
} from './engine.js';
import { renderPortrait } from './portrait.js';
import { PackRenderer } from './pack3d.js';
import { sfx } from './audio.js';
import { startSky, ParticleFX, bindCardTilt, exportCardPNG, TIER_PARTICLE_COLORS } from './fx.js';

const $ = (id) => document.getElementById(id);

// ======================== I18N ========================
const STR = {
  zh: {
    titleMain: '<span class="number">游界</span>万抽',
    tagline: `收集跨越 45 年游戏史的 ${TOTAL_CHARACTERS.toLocaleString()} 名传奇角色！`,
    tearHint: '向右撕开 · 或点击开包 ➔',
    batch1: '×1 单抽', batch5: '×5 五连', batch10: '×10 十连',
    backHome: '返回开包', backBinder: '返回图鉴', backBatch: '返回连抽结果',
    favAdd: '收藏', favOn: '已收藏',
    savePng: '保存卡图', nextPack: '下一包',
    navHome: '主页', navBinder: '图鉴', navTrophy: '奖杯', navMarket: '市场',
    about: '关于', gift: '礼物', langBtn: 'EN',
    collected: (n) => `已收集 ${n.toLocaleString()} / ${TOTAL_CHARACTERS.toLocaleString()}`,
    binderTitle: '图鉴', binderAll: '全部', binderFav: '已收藏',
    binderPlaceholder: '搜索角色名或游戏名 (如 马力欧 / Zelda / 原神)...',
    binderEmpty: '还没有符合条件的角色，快去开几包试试手气吧！',
    sortNew: '最新获得', sortScore: '评分从高到低', sortTier: '稀有度从高到低', sortRank: '全球知名度排行', sortYear: '登场年份从早到晚',
    trophyTitle: '奖杯', marketTitle: '市场',
    mfTitle: '限时免费补给包', mfDesc: '每 30 分钟免费领取 1 个随机主题卡包', mfClaim: '免费领取',
    shelfLabel: '精选主题货架', refreshIn: (t) => `货架刷新 ${t}`,
    bought: '已售罄', buy: (p) => `✦ ${p}`,
    debutCol: '首次登场', roleCol: '角色定位', rankCol: '全球排行',
    quoteHead: '经典台词 / 角色信条', talentsHead: '招牌天赋',
    genderM: '男', genderF: '女', genderX: '未知/非人',
    newTag: 'NEW',
    oddsTitle: '抽卡概率与等级加成',
    chestTitle: '升级宝箱开启！',
    chestEmptyTitle: '升级宝箱',
    chestEmptyBody: '每次开包都会获得经验值，账号升级即可获得 1 个升级宝箱，内含稀有/主题卡包与星尘！',
    giftTitle: '每日游戏灵魂赠礼',
    aboutTitle: '关于 游界万抽 · GameVerse Cards',
  },
  en: {
    titleMain: '<span class="number">Game</span>Verse Cards',
    tagline: `Collect ${TOTAL_CHARACTERS.toLocaleString()} real video game souls across 45 years!`,
    tearHint: 'Swipe right to tear · or tap ➔',
    batch1: '×1 Pull', batch5: '×5 Multi', batch10: '×10 Mega',
    backHome: 'Back to Pack', backBinder: 'Back to Binder', backBatch: 'Back to Multi-Pull',
    favAdd: 'Favorite', favOn: 'Favorited',
    savePng: 'Save PNG', nextPack: 'Next Pack',
    navHome: 'Home', navBinder: 'Binder', navTrophy: 'Trophies', navMarket: 'Market',
    about: 'About', gift: 'Gift', langBtn: '中文',
    collected: (n) => `${n.toLocaleString()} / ${TOTAL_CHARACTERS.toLocaleString()} Collected`,
    binderTitle: 'Binder', binderAll: 'All', binderFav: 'Favorites',
    binderPlaceholder: 'Search character or game (e.g. Mario / Zelda / Elden Ring)...',
    binderEmpty: 'No matching characters yet — rip open some packs!',
    sortNew: 'Newest First', sortScore: 'Highest Score', sortTier: 'Highest Rarity', sortRank: 'Global Fame Rank', sortYear: 'Earliest Debut',
    trophyTitle: 'Trophies', marketTitle: 'Market',
    mfTitle: 'Free Supply Pack', mfDesc: 'Claim 1 random themed pack every 30 minutes', mfClaim: 'Claim Free',
    shelfLabel: 'Rotating Pack Shelf', refreshIn: (t) => `Refreshes in ${t}`,
    bought: 'Sold Out', buy: (p) => `✦ ${p}`,
    debutCol: 'Debut', roleCol: 'Archetype', rankCol: 'Global Rank',
    quoteHead: 'Iconic Quote / Wish', talentsHead: 'SIGNATURE TALENTS',
    genderM: 'Male', genderF: 'Female', genderX: 'Other',
    newTag: 'NEW',
    oddsTitle: 'Drop Rates & Level Bonus',
    chestTitle: 'Level-Up Chest Opened!',
    chestEmptyTitle: 'Level-Up Chest',
    chestEmptyBody: 'Earn XP from every pack! Each level-up grants a chest filled with themed/rare/gold packs & Star Shards.',
    giftTitle: 'Daily GameVerse Gift',
    aboutTitle: 'About GameVerse Cards',
  },
};

// ======================== STATE ========================
let save = loadSave();
let currentView = 'home';
let currentCard = null;
let resultSource = 'home'; // 'home' | 'binder' | 'batch'
let lastBatch = [];        // array of { char, isNew }
let binderTab = 'all';     // 'all' | 'fav'
let binderTier = -1;       // -1 = all, 0..4
let binderSort = 'new';
let binderQuery = '';
let binderPage = 1;
const PAGE_SIZE = 16;

let isRipping = false;
let toastQueue = [];
let toastTimer = null;

sfx.setEnabled(save.sound);

// Visual engines
startSky($('sky'));
const fx = new ParticleFX($('fx'));
const packRenderer = new PackRenderer($('pack3d'));
packRenderer.start();
bindCardTilt($('personCard'));

const T = () => STR[save.lang] || STR.zh;

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
}

function formatMs(ms) {
  const sec = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

// ======================== SOUND ICON ========================
function updateSoundIcon() {
  $('soundButton').innerHTML = save.sound
    ? '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 8h3l4-3.5v11L6 12H3z"/><path d="M13.5 7.5a3.8 3.8 0 0 1 0 5M15.8 5.2a7 7 0 0 1 0 9.6"/></svg>'
    : '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 8h3l4-3.5v11L6 12H3z"/><path d="M13.5 7.5l4 5m0-5l-4 5"/></svg>';
}

// ======================== MODAL DIALOG ========================
const dialog = $('dialog');
function openDialog(title, html) {
  $('dialogTitle').textContent = title;
  $('dialogBody').innerHTML = html;
  if (!dialog.open) dialog.showModal();
}
$('dialogClose').addEventListener('click', () => { sfx.click(); dialog.close(); });
dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });

// ======================== TROPHY TOAST ========================
function enqueueToast(title, sub) {
  toastQueue.push({ title, sub });
  if (!toastTimer) showNextToast();
}
function showNextToast() {
  if (!toastQueue.length) { toastTimer = null; return; }
  const item = toastQueue.shift();
  $('tbTitle').textContent = item.title;
  $('tbSub').textContent = item.sub;
  $('trophyBanner').classList.add('show');
  sfx.trophy();
  toastTimer = setTimeout(() => {
    $('trophyBanner').classList.remove('show');
    setTimeout(showNextToast, 420);
  }, 3000);
}
$('trophyBanner').addEventListener('click', () => {
  $('trophyBanner').classList.remove('show');
  switchView('trophy');
});

function runTrophyCheck() {
  const unlocked = checkNewTrophies(save);
  if (unlocked.length) {
    persistSave(save);
    for (const u of unlocked) {
      const name = save.lang === 'zh' ? u.track.zh : u.track.en;
      const goal = save.lang === 'zh' ? u.track.goalZh(u.goal) : u.track.goalEn(u.goal);
      const pack = PACK_KINDS[u.reward.pack];
      const pName = save.lang === 'zh' ? pack.nameZh : pack.nameEn;
      enqueueToast(
        `🏆 ${name} · ${goal}`,
        `+${u.reward.qty} ${pName}, +${u.reward.coins} ✦`
      );
    }
    refreshHeaderAndHome();
  }
}

// ======================== VIEW ROUTING ========================
function switchView(view) {
  currentView = view;
  ['home', 'result', 'binder', 'trophy', 'market'].forEach((v) => {
    $(v + 'View').hidden = v !== view;
  });
  // Update dock active state
  document.querySelectorAll('#sharedDock .entry').forEach((btn) => {
    const active = btn.dataset.view === view || (view === 'result' && resultSource === 'binder' && btn.dataset.view === 'binder') || (view === 'result' && resultSource !== 'binder' && btn.dataset.view === 'home');
    btn.classList.toggle('selected', active);
  });
  // Clear UR ceremony effects when leaving result
  if (view !== 'result') {
    $('rays').classList.remove('go');
    $('dim').classList.remove('on');
  }
  if (view === 'home') refreshHeaderAndHome();
  if (view === 'binder') renderBinder();
  if (view === 'trophy') renderTrophies();
  if (view === 'market') renderMarket();
}

// ======================== HOME & PACK SWITCHER ========================
function ensureValidActivePack() {
  if (save.activePack !== 'base' && !(save.inventory[save.activePack] > 0)) {
    save.activePack = 'base';
  }
}

function refreshHeaderAndHome() {
  ensureValidActivePack();
  const t = T();
  $('gameTitle').innerHTML = t.titleMain;
  $('gameTagline').textContent = t.tagline;
  $('tearHint').textContent = t.tearHint;
  $('navHome').textContent = t.navHome;
  $('navBinder').textContent = t.navBinder;
  $('navTrophy').textContent = t.navTrophy;
  $('navMarket').textContent = t.navMarket;
  $('aboutButton').textContent = t.about;
  $('giftLabel').textContent = t.gift;
  $('langButton').textContent = t.langBtn;
  $('shareLabel').textContent = t.savePng;
  $('againLabel').textContent = t.nextPack;

  // Counters
  const ownedCount = Object.keys(save.owned).length;
  $('homeCount').textContent = t.collected(ownedCount);
  $('coinCount').textContent = save.coins.toLocaleString();

  // Level bar & chest
  const need = xpForLevel(save.level);
  $('levelNum').textContent = `Lv.${save.level}`;
  $('levelBarFill').style.width = `${Math.min(100, (save.xp / need) * 100).toFixed(1)}%`;
  const chestBtn = $('levelChest');
  const badge = $('chestBadge');
  if (save.chests > 0) {
    chestBtn.classList.add('ready');
    badge.hidden = false;
    badge.textContent = save.chests;
  } else {
    chestBtn.classList.remove('ready');
    badge.hidden = true;
  }

  // Market badge if free claim ready
  $('marketBadge').hidden = getFreeClaimRemaining(save) > 0;

  // Batch buttons
  document.querySelectorAll('#batchRow .batch-pill').forEach((btn) => {
    const b = Number(btn.dataset.batch);
    btn.textContent = b === 1 ? t.batch1 : b === 5 ? t.batch5 : t.batch10;
    btn.classList.toggle('active', save.batchSize === b);
  });

  // Pack switcher chips
  const switcher = $('packSwitcher');
  const ownedPackIds = Object.keys(PACK_KINDS).filter((id) => id === 'base' || (save.inventory[id] > 0));
  switcher.innerHTML = ownedPackIds.map((id) => {
    const p = PACK_KINDS[id];
    const name = save.lang === 'zh' ? p.nameZh : p.nameEn;
    const qty = id === 'base' ? '∞' : `×${save.inventory[id]}`;
    const sel = save.activePack === id ? ' selected' : '';
    return `<button type="button" class="pack-chip${sel}" data-pack="${id}"><span>${p.icon}</span><span>${esc(name)}</span><span class="pc-qty">${qty}</span></button>`;
  }).join('');

  switcher.querySelectorAll('.pack-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      sfx.click();
      save.activePack = btn.dataset.pack;
      persistSave(save);
      refreshHeaderAndHome();
    });
  });

  // Update 3D Pack canvas
  packRenderer.setPack(PACK_KINDS[save.activePack] || PACK_KINDS.base, save.lang);
  if (!isRipping) {
    packRenderer.setTear(0);
    $('packWrap').classList.remove('gripped', 'torn');
  }
}

// ======================== PACK TEAR PHYSICS & OPENING ========================
function setupPackInteraction() {
  const pouch = $('pouch');
  const wrap = $('packWrap');
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let maxProgress = 0;
  let lastTickStep = 0;
  let moved = false;

  pouch.addEventListener('pointerdown', (e) => {
    if (isRipping) return;
    dragging = true;
    moved = false;
    maxProgress = 0;
    lastTickStep = 0;
    startX = e.clientX;
    startY = e.clientY;
    pouch.setPointerCapture(e.pointerId);
    pouch.classList.add('dragging');
    wrap.classList.add('gripped');
  });

  pouch.addEventListener('pointermove', (e) => {
    const rect = pouch.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    packRenderer.setTilt(nx, ny);

    if (!dragging || isRipping) return;
    const dx = e.clientX - startX;
    const dy = Math.abs(e.clientY - startY);
    if (Math.abs(dx) > 8 || dy > 8) moved = true;
    if (dx > 6) {
      const p = Math.min(1, dx / (rect.width * 0.62));
      maxProgress = Math.max(maxProgress, p);
      packRenderer.setTear(maxProgress);
      const step = Math.floor(maxProgress * 8);
      if (step > lastTickStep) {
        lastTickStep = step;
        sfx.tearTick(maxProgress);
        fx.emit(rect.left + rect.width * maxProgress, rect.top + 38, 4, {
          colors: ['#fffbeb', '#f6e6bd', PACK_KINDS[save.activePack].accent],
          speedMin: 40, speedMax: 130, lifeMin: 0.25, lifeMax: 0.45, sizeMax: 3,
        });
      }
      if (maxProgress >= 0.88) {
        dragging = false;
        pouch.classList.remove('dragging');
        triggerPackOpen();
      }
    }
  });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    pouch.classList.remove('dragging');
    if (isRipping) return;
    if (!moved || maxProgress >= 0.45) {
      // Tap or partial swipe completes the tear smoothly!
      animateAutoTear();
    } else {
      // Snap back
      packRenderer.setTear(0);
      wrap.classList.remove('gripped');
    }
  };

  pouch.addEventListener('pointerup', endDrag);
  pouch.addEventListener('pointercancel', endDrag);
  pouch.addEventListener('pointerleave', () => {
    if (!dragging) packRenderer.setTilt(0, 0);
  });
}

function animateAutoTear() {
  if (isRipping) return;
  isRipping = true;
  const wrap = $('packWrap');
  wrap.classList.add('gripped');
  const t0 = performance.now();
  const dur = 240;
  const startTear = packRenderer.tear;
  const rect = $('pouch').getBoundingClientRect();

  const step = (now) => {
    const p = Math.min(1, (now - t0) / dur);
    const tear = startTear + (1 - startTear) * p;
    packRenderer.setTear(tear);
    if (Math.random() < 0.45) {
      fx.emit(rect.left + rect.width * tear, rect.top + 38, 3, {
        colors: ['#ffffff', '#f6e6bd'], speedMin: 30, speedMax: 120, lifeMax: 0.4, sizeMax: 3,
      });
    }
    if (p < 1) {
      requestAnimationFrame(step);
    } else {
      isRipping = false;
      triggerPackOpen();
    }
  };
  sfx.tearTick(0.6);
  requestAnimationFrame(step);
}

function triggerPackOpen() {
  if (isRipping) return;
  ensureValidActivePack();
  const packId = save.activePack;
  const isBase = packId === 'base';
  const avail = isBase ? save.batchSize : Math.min(save.batchSize, save.inventory[packId] || 0);
  const count = Math.max(1, avail);

  if (!isBase) {
    save.inventory[packId] = Math.max(0, (save.inventory[packId] || 0) - count);
    if (save.inventory[packId] === 0) delete save.inventory[packId];
  }

  isRipping = true;
  $('packWrap').classList.add('torn');

  // Execute draws
  const pulls = [];
  const ownedSet = new Set(Object.keys(save.owned));
  let maxTier = 0;
  for (let i = 0; i < count; i++) {
    const char = drawOne(packId, save.level, ownedSet);
    const res = recordPull(save, char);
    ownedSet.add(char.id);
    pulls.push({ char, isNew: res.isNew });
    if (char.tier > maxTier) maxTier = char.tier;
  }
  persistSave(save);

  // Rip audio + flash
  sfx.rip(maxTier);
  const tierKey = RARITIES[maxTier].key;
  const flash = $('flash');
  flash.className = `flash ${tierKey}`;
  void flash.offsetWidth;
  flash.classList.add('go');

  const rect = $('packWrap').getBoundingClientRect();
  fx.emit(rect.left + rect.width / 2, rect.top + 48, 36 + maxTier * 14, {
    colors: TIER_PARTICLE_COLORS[maxTier],
    speedMin: 120, speedMax: 420, lifeMax: 1.0,
  });

  // UR dramatic splash if hit UR!
  const delay = maxTier === 4 ? 1050 : maxTier === 3 ? 420 : 240;
  if (maxTier === 4) {
    const sp = $('urSplash');
    sp.classList.remove('go');
    void sp.offsetWidth;
    sp.classList.add('go');
    setTimeout(() => sp.classList.remove('go'), 1550);
  }

  setTimeout(() => {
    isRipping = false;
    packRenderer.setTear(0);
    $('packWrap').classList.remove('gripped', 'torn');
    if (pulls.length === 1) {
      lastBatch = [];
      showSingleCard(pulls[0].char, 'home', true, pulls[0].isNew);
    } else {
      lastBatch = pulls;
      showBatchResults(pulls, maxTier);
    }
    runTrophyCheck();
  }, delay);
}

// ======================== CARD RADAR & MARKUP ========================
function buildRadarSVG(attributes) {
  const dirs = [
    [0, -1], [0.866, -0.5], [0.866, 0.5], [0, 1], [-0.866, 0.5], [-0.866, -0.5]
  ];
  const cx = 115, cy = 66, R = 44;
  const peak = Math.max(...attributes.map((a) => a.score));
  const scale = peak > 105 ? 40 : 45;
  const reach = (score) => (score <= 100 ? (scale * score) / 100 : scale + (50 - scale) * Math.min(1, (score - 100) / 45));

  const pt = (i, r) => [+(cx + dirs[i][0] * r).toFixed(1), +(cy + dirs[i][1] * r).toFixed(1)];
  const ring = (v) => dirs.map((_, i) => pt(i, reach(v)).join(',')).join(' ');

  const grids = [25, 50, 75, 100].map((v) =>
    `<polygon class="radar-grid${v === 100 ? ' radar-limit' : ''}" points="${ring(v)}"/>`
  ).join('');

  const axes = dirs.map((_, i) => {
    const [x, y] = pt(i, 48);
    return `<line class="radar-axis" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/>`;
  }).join('');

  const verts = attributes.map((a, i) => pt(i, reach(a.score)));
  const poly = `<polygon class="radar-poly" points="${verts.map((v) => v.join(',')).join(' ')}"/>`;
  const dots = verts.map(([x, y], i) => {
    const k = RARITIES[attributes[i].tier].key;
    return `<circle class="radar-dot ${k}" cx="${x}" cy="${y}" r="${attributes[i].tier >= 3 ? 3.5 : 2.6}"/>`;
  }).join('');

  const lblPos = [
    [115, 11, 'middle'],
    [172, 42, 'start'],
    [172, 95, 'start'],
    [115, 127, 'middle'],
    [58, 95, 'end'],
    [58, 42, 'end'],
  ];
  const labels = attributes.map((a, i) => {
    const [lx, ly, anc] = lblPos[i];
    const name = save.lang === 'zh' ? a.zh : a.en;
    return `<text x="${lx}" y="${ly}" text-anchor="${anc}" class="radar-lbl">${name} <tspan class="radar-val">${a.score}</tspan></text>`;
  }).join('');

  return `<div class="radar-box"><svg class="radar-svg" viewBox="0 0 230 132" aria-label="六维能力雷达图">${grids}${axes}${poly}${dots}${labels}</svg></div>`;
}

function showSingleCard(char, source = 'home', animate = false, isNew = false) {
  currentCard = char;
  resultSource = source;
  const t = T();
  const rInfo = RARITIES[char.tier];
  const rKey = rInfo.key;

  $('cardWrap').hidden = false;
  $('batchGridWrap').hidden = true;
  $('favoriteButton').hidden = false;
  $('shareButton').hidden = false;

  // Back button label
  $('resultBackLabel').textContent =
    source === 'binder' ? t.backBinder : source === 'batch' ? t.backBatch : t.backHome;

  // Next pack button visibility
  $('againButton').hidden = source === 'binder';
  if (source !== 'binder') {
    const p = PACK_KINDS[save.activePack] || PACK_KINDS.base;
    const pName = save.lang === 'zh' ? p.nameZh : p.nameEn;
    $('againLabel').textContent = save.lang === 'zh' ? `再来一包 · ${pName}` : `Open ${pName}`;
  }

  // Favorite state
  const isFav = !!(save.owned[char.id] && save.owned[char.id].fav);
  $('favoriteButton').classList.toggle('on', isFav);
  $('favoriteButton').innerHTML = `${isFav ? '★' : '☆'} <span id="favLabel">${isFav ? t.favOn : t.favAdd}</span>`;

  // Aura & UR cosmic backdrop
  $('cardWrap').className = `card-wrap ${rKey}`;
  $('rays').classList.toggle('go', char.tier === 4);
  $('dim').classList.toggle('on', animate && char.tier >= 3);

  // Build Card HTML
  const name = save.lang === 'zh' ? char.zh : char.en;
  const subName = save.lang === 'zh' ? (char.en !== char.zh ? char.en : '') : (char.zh !== char.en ? char.zh : '');
  const game = save.lang === 'zh' ? char.gameZh : char.gameEn;
  const role = save.lang === 'zh' ? char.roleZh : char.roleEn;
  const regObj = REGION_LABELS[char.region] || { zh: char.region, en: char.region };
  const reg = save.lang === 'zh' ? regObj.zh : regObj.en;
  const gender = char.gender === 'M' ? t.genderM : char.gender === 'F' ? t.genderF : t.genderX;
  const quote = save.lang === 'zh' ? char.quoteZh : char.quoteEn;
  const ageYears = Math.max(1, 2026 - char.year);
  const debutStr = save.lang === 'zh' ? `${char.year}年 (${ageYears}年)` : `${char.year} (${ageYears}y)`;
  const pct = char.percentile < 1 ? char.percentile.toFixed(2) : char.percentile.toFixed(1);
  const rankStr = save.lang === 'zh' ? `前 ${pct}%` : `Top ${pct}%`;
  const prestigePct = Math.max(8, Math.min(100, 100 - char.percentile));

  const twinkles = char.tier === 3
    ? `<div class="twinkles" aria-hidden="true">${Array.from({ length: 9 }, (_, i) =>
        `<i style="left:${10 + ((i * 19) % 82)}%;top:${6 + ((i * 23) % 86)}%;animation-delay:${(i * 0.24).toFixed(2)}s"></i>`
      ).join('')}</div>`
    : '';
  const motes = char.tier === 4
    ? `<div class="ur-motes" aria-hidden="true">${Array.from({ length: 12 }, (_, i) =>
        `<i style="left:${8 + ((i * 17) % 84)}%;bottom:${4 + ((i * 13) % 45)}%;animation-delay:${(i * 0.28).toFixed(2)}s"></i>`
      ).join('')}</div>`
    : '';

  const tagsHTML = (char.talents || []).map(([tz, te, tt]) => {
    const tk = RARITIES[tt].key;
    const label = save.lang === 'zh' ? tz : te;
    return `<button type="button" class="talent-pill ${tk}" data-talent="${esc(label)}" data-ttier="${tt}">${esc(label)}</button>`;
  }).join('');

  const card = $('personCard');
  card.className = `card ${rKey}${animate ? ' reveal-in' : ''}`;
  card.innerHTML = `
    <div class="card-body">
      <div class="card-inner">
        ${twinkles}${motes}
        <div class="portrait">
          <canvas width="672" height="352" aria-label="${esc(name)}"></canvas>
          ${isNew ? `<span class="portrait-new">${t.newTag}</span>` : ''}
          <span class="portrait-meta">#${String(char.rank).padStart(4, '0')} / ${TOTAL_CHARACTERS}</span>
        </div>
        <div class="record">
          <div class="name-row">
            <span class="rarity-chip">${rKey}</span>
            <h2 title="${esc(name)}">${esc(name)}</h2>
            <span class="card-score">${char.score}</span>
          </div>
          <p class="origin">
            <strong>${esc(game)}</strong>${subName ? ` · ${esc(subName)}` : ''}<br>
            ${esc(reg)} · ${gender} · ${esc(save.lang === 'zh' ? rInfo.rankZh : rInfo.rankEn)}
          </p>
          <dl class="spec-strip">
            <div><dt>${t.debutCol}</dt><dd>${debutStr}</dd></div>
            <div><dt>${t.roleCol}</dt><dd>${esc(role)}</dd></div>
            <div><dt>${t.rankCol}</dt><dd><button type="button" class="spec-rank-btn" id="rankInfoBtn">${rankStr}</button></dd></div>
          </dl>
          <div class="prestige-line" aria-hidden="true"><i style="width:${prestigePct.toFixed(1)}%"></i></div>
          <p class="wish"><b>${t.quoteHead}</b>「${esc(quote)}」</p>
          ${buildRadarSVG(char.attributes)}
          <div class="tags-head">${t.talentsHead}</div>
          <div class="tag-row">${tagsHTML}</div>
        </div>
      </div>
    </div>
  `;

  renderPortrait(card.querySelector('.portrait canvas'), char);

  // Rank & Talent modal triggers
  const rankBtn = $('rankInfoBtn');
  if (rankBtn) {
    rankBtn.addEventListener('click', () => {
      sfx.click();
      openDialog(
        save.lang === 'zh' ? `${char.zh} · 档案排名` : `${char.en} · Archive Rank`,
        `<p><strong>${save.lang === 'zh' ? '全球知名度排名' : 'Global Fame Rank'}:</strong> #${char.rank} / ${TOTAL_CHARACTERS.toLocaleString()} (${rankStr})</p>
         <p><strong>${save.lang === 'zh' ? '卡牌综合评分' : 'Overall Card Score'}:</strong> ${char.score}</p>
         <p><strong>${save.lang === 'zh' ? '已拥有张数' : 'Copies Owned'}:</strong> ×${save.owned[char.id]?.count || 1}</p>
         <p style="color:var(--dim);font-size:12px">${save.lang === 'zh' ? '数据基于维基数据多语言影响力、经典作品历史地位及六维能力综合评定。' : 'Ranked by global Wikipedia reach, historical legacy, and 6-axis attributes.'}</p>`
      );
    });
  }
  card.querySelectorAll('.talent-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      sfx.click();
      const tt = Number(pill.dataset.ttier);
      const r = RARITIES[tt];
      openDialog(
        pill.dataset.talent,
        `<p><span class="rarity-chip ${r.key}" style="margin-right:6px">${r.key}</span> ${save.lang === 'zh' ? r.labelZh : r.labelEn}</p>
         <p style="color:var(--dim)">${save.lang === 'zh' ? `角色「${char.zh}」的专属标志性天赋，大幅提升卡牌综合评分与收藏价值。` : `Signature trait of ${char.en}, boosting card score and collector prestige.`}</p>`
      );
    });
  });

  switchView('result');

  if (animate) {
    sfx.reveal(char.tier);
    fx.celebrateTier(char.tier);
    setTimeout(() => card.classList.remove('reveal-in'), 720);
  }
}

// ======================== MULTI-PULL BATCH VIEW ========================
function showBatchResults(pulls, maxTier) {
  currentCard = null;
  resultSource = 'home';
  const t = T();

  $('cardWrap').hidden = true;
  $('batchGridWrap').hidden = false;
  $('favoriteButton').hidden = true;
  $('shareButton').hidden = true;
  $('againButton').hidden = false;
  $('resultBackLabel').textContent = t.backHome;

  const p = PACK_KINDS[save.activePack] || PACK_KINDS.base;
  const pName = save.lang === 'zh' ? p.nameZh : p.nameEn;
  $('againLabel').textContent = save.lang === 'zh' ? `再抽 ${save.batchSize} 包 · ${pName}` : `Pull ×${save.batchSize} ${pName}`;

  $('rays').classList.toggle('go', maxTier === 4);
  $('dim').classList.toggle('on', maxTier >= 3);

  const newCount = pulls.filter((x) => x.isNew).length;
  const highCount = pulls.filter((x) => x.char.tier >= 3).length;
  $('batchSummaryBar').textContent = save.lang === 'zh'
    ? `本次开启 ${pulls.length} 包 · 新解锁 ${newCount} 名角色${highCount ? ` · 包含 ${highCount} 张 SSR/UR！` : ''}`
    : `Opened ${pulls.length} packs · ${newCount} NEW${highCount ? ` · ${highCount} SSR/UR!` : ''}`;

  const grid = $('batchGrid');
  grid.innerHTML = '';
  // Sort highest rarity first so best pulls shine at top!
  const ordered = [...pulls].sort((a, b) => b.char.tier - a.char.tier || b.char.score - a.char.score);
  ordered.forEach((item) => {
    const el = createMiniCardEl(item.char, item.isNew);
    el.addEventListener('click', () => {
      sfx.click();
      showSingleCard(item.char, 'batch', false, item.isNew);
    });
    grid.appendChild(el);
  });

  switchView('result');
  sfx.reveal(maxTier);
  fx.celebrateTier(maxTier);
}

function createMiniCardEl(char, isNew = false) {
  const rKey = RARITIES[char.tier].key;
  const name = save.lang === 'zh' ? char.zh : char.en;
  const game = save.lang === 'zh' ? char.gameZh : char.gameEn;
  const isFav = !!(save.owned[char.id] && save.owned[char.id].fav);
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = `mini-card ${rKey}`;
  btn.innerHTML = `
    <div class="mc-port">
      <canvas width="336" height="176"></canvas>
      ${isNew ? '<span class="mc-new">NEW</span>' : ''}
      ${isFav ? '<span class="mc-fav">★</span>' : ''}
    </div>
    <div class="mc-top">
      <span class="mc-r">${rKey}</span>
      <span class="mc-name">${esc(name)}</span>
      <span class="mc-score">${char.score}</span>
    </div>
    <div class="mc-game">${esc(game)} · ${char.year}</div>
  `;
  renderPortrait(btn.querySelector('canvas'), char);
  return btn;
}

// ======================== BINDER VIEW (图鉴) ========================
function renderBinder() {
  const t = T();
  $('binderTitle').textContent = t.binderTitle;
  $('allTab').textContent = t.binderAll;
  $('favoritesTab').textContent = t.binderFav;
  $('binderSearch').placeholder = t.binderPlaceholder;
  $('allTab').setAttribute('aria-pressed', String(binderTab === 'all'));
  $('favoritesTab').setAttribute('aria-pressed', String(binderTab === 'fav'));

  // Sort select
  const sel = $('binderSort');
  sel.innerHTML = `
    <option value="new">${t.sortNew}</option>
    <option value="score">${t.sortScore}</option>
    <option value="tier">${t.sortTier}</option>
    <option value="rank">${t.sortRank}</option>
    <option value="year">${t.sortYear}</option>
  `;
  sel.value = binderSort;

  const ownedIds = Object.keys(save.owned);
  $('binderCount').textContent = `${ownedIds.length.toLocaleString()} / ${TOTAL_CHARACTERS.toLocaleString()}`;

  // Tier filter pills with counts
  const tierCounts = [0, 0, 0, 0, 0];
  ownedIds.forEach((id) => {
    const c = CHAR_BY_ID.get(id);
    if (c) tierCounts[c.tier]++;
  });
  const tf = $('tierFilter');
  tf.innerHTML = [
    `<button type="button" class="tier-pill${binderTier === -1 ? ' active' : ''}" data-t="-1">${t.binderAll} (${ownedIds.length})</button>`,
    ...([4, 3, 2, 1, 0].map((ti) =>
      `<button type="button" class="tier-pill${binderTier === ti ? ' active' : ''}" data-t="${ti}">${RARITIES[ti].key} (${tierCounts[ti]})</button>`
    )),
  ].join('');
  tf.querySelectorAll('.tier-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      sfx.click();
      binderTier = Number(btn.dataset.t);
      binderPage = 1;
      renderBinder();
    });
  });

  // Filter & Sort
  const q = binderQuery.trim().toLowerCase();
  let items = ownedIds.map((id) => CHAR_BY_ID.get(id)).filter(Boolean);
  if (binderTab === 'fav') items = items.filter((c) => save.owned[c.id]?.fav);
  if (binderTier !== -1) items = items.filter((c) => c.tier === binderTier);
  if (q) {
    items = items.filter((c) =>
      c.zh.toLowerCase().includes(q) ||
      c.en.toLowerCase().includes(q) ||
      c.gameZh.toLowerCase().includes(q) ||
      c.gameEn.toLowerCase().includes(q)
    );
  }

  if (binderSort === 'new') items.sort((a, b) => (save.owned[b.id].firstAt || 0) - (save.owned[a.id].firstAt || 0));
  else if (binderSort === 'score') items.sort((a, b) => b.score - a.score);
  else if (binderSort === 'tier') items.sort((a, b) => b.tier - a.tier || b.score - a.score);
  else if (binderSort === 'rank') items.sort((a, b) => a.rank - b.rank);
  else if (binderSort === 'year') items.sort((a, b) => a.year - b.year);

  const list = $('binderList');
  list.innerHTML = '';
  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  binderPage = Math.min(binderPage, totalPages);

  if (!items.length) {
    list.innerHTML = `<div class="empty-state">${t.binderEmpty}</div>`;
    $('binderPager').hidden = true;
    return;
  }

  const slice = items.slice((binderPage - 1) * PAGE_SIZE, binderPage * PAGE_SIZE);
  slice.forEach((char) => {
    const el = createMiniCardEl(char, false);
    el.addEventListener('click', () => {
      sfx.click();
      showSingleCard(char, 'binder', false, false);
    });
    list.appendChild(el);
  });

  const pager = $('binderPager');
  pager.hidden = totalPages <= 1;
  if (!pager.hidden) {
    pager.innerHTML = `
      <button type="button" id="pgPrev" ${binderPage <= 1 ? 'disabled' : ''}>←</button>
      <span>${binderPage} / ${totalPages}</span>
      <button type="button" id="pgNext" ${binderPage >= totalPages ? 'disabled' : ''}>→</button>
    `;
    $('pgPrev').addEventListener('click', () => { sfx.click(); binderPage--; renderBinder(); });
    $('pgNext').addEventListener('click', () => { sfx.click(); binderPage++; renderBinder(); });
  }
}

// ======================== TROPHY VIEW (奖杯) ========================
function renderTrophies() {
  const t = T();
  $('trophyTitle').textContent = t.trophyTitle;
  const stats = computeStats(save);
  let totalSteps = 0, doneSteps = 0;

  const html = TROPHY_TRACKS.map((tr) => {
    const val = tr.val(stats);
    let nextGoal = tr.steps[tr.steps.length - 1][0];
    const dots = tr.steps.map(([goal, gIdx], i) => {
      totalSteps++;
      const done = val >= goal || save.claimedTrophies[`${tr.id}:${i}`];
      if (done) doneSteps++;
      else if (nextGoal === tr.steps[tr.steps.length - 1][0] && val < goal) nextGoal = goal;
      return `<span class="trophy-dot ${TROPHY_GRADES[gIdx]}${done ? ' done' : ''}" title="${goal}"></span>`;
    }).join('');
    // Find first incomplete goal
    const firstOpen = tr.steps.find(([g]) => val < g);
    const target = firstOpen ? firstOpen[0] : tr.steps[tr.steps.length - 1][0];
    const pct = Math.min(100, (val / target) * 100);
    const name = save.lang === 'zh' ? tr.zh : tr.en;
    const goalText = firstOpen
      ? (save.lang === 'zh' ? tr.goalZh(target) : tr.goalEn(target)) + ` (${Math.min(val, target)}/${target})`
      : (save.lang === 'zh' ? `已全部达成 (${val})` : `Completed (${val})`);

    return `
      <div class="trophy-card">
        <div class="trophy-top">
          <div>
            <div class="trophy-name">${esc(name)}</div>
            <div class="trophy-goal">${esc(goalText)}</div>
          </div>
          <div class="trophy-dots">${dots}</div>
        </div>
        <div class="trophy-bar"><i style="width:${pct.toFixed(1)}%"></i></div>
      </div>
    `;
  }).join('');

  $('trophyCount').textContent = `${doneSteps} / ${totalSteps}`;
  $('trophyList').innerHTML = html;
}

// ======================== MARKET VIEW (市场) ========================
function renderMarket() {
  const t = T();
  const now = Date.now();
  $('marketTitle').textContent = t.marketTitle;
  $('marketCoins').textContent = `✦ ${save.coins.toLocaleString()}`;
  $('mfTitle').textContent = t.mfTitle;
  $('mfDesc').textContent = t.mfDesc;
  $('marketShelfLabel').textContent = t.shelfLabel;

  // Free claim
  const rem = getFreeClaimRemaining(save, now);
  const mfBtn = $('mfClaimBtn');
  if (rem <= 0) {
    mfBtn.disabled = false;
    mfBtn.textContent = t.mfClaim;
  } else {
    mfBtn.disabled = true;
    mfBtn.textContent = formatMs(rem);
  }

  // Rotating shelf
  const shelf = getMarketShelf(now);
  $('marketTimer').textContent = t.refreshIn(formatMs(shelf.nextRefresh - now));

  const grid = $('marketGrid');
  grid.innerHTML = shelf.slots.map((slot) => {
    const p = PACK_KINDS[slot.packId];
    const boughtKey = `${shelf.seed}:${slot.slot}`;
    const isSold = !!save.shelfBought[boughtKey];
    const canAfford = save.coins >= slot.price;
    const name = save.lang === 'zh' ? p.nameZh : p.nameEn;
    const sub = save.lang === 'zh' ? p.subZh : p.subEn;
    const discBadge = slot.discount < 1 ? `<span class="mi-badge">-${Math.round((1 - slot.discount) * 100)}%</span>` : '';
    return `
      <div class="market-item">
        ${discBadge}
        <div class="mi-icon" style="background:linear-gradient(135deg,${p.colors[0]},${p.colors[1]});color:${p.accent}">${p.icon}</div>
        <div class="mi-name">${esc(name)}</div>
        <div class="mi-sub">${esc(sub)}</div>
        <button type="button" class="mi-buy" data-slot="${slot.slot}" data-pack="${slot.packId}" data-price="${slot.price}" data-seed="${shelf.seed}" ${isSold || !canAfford ? 'disabled' : ''}>
          ${isSold ? t.bought : t.buy(slot.price)}
        </button>
      </div>
    `;
  }).join('');

  grid.querySelectorAll('.mi-buy').forEach((btn) => {
    btn.addEventListener('click', () => {
      const price = Number(btn.dataset.price);
      const packId = btn.dataset.pack;
      const key = `${btn.dataset.seed}:${btn.dataset.slot}`;
      if (save.coins < price || save.shelfBought[key]) return;
      sfx.chest();
      save.coins -= price;
      save.shelfBought[key] = true;
      save.inventory[packId] = (save.inventory[packId] || 0) + 1;
      save.activePack = packId;
      persistSave(save);
      refreshHeaderAndHome();
      renderMarket();
      const p = PACK_KINDS[packId];
      enqueueToast(
        save.lang === 'zh' ? `已购入 ${p.nameZh}！` : `Purchased ${p.nameEn}!`,
        save.lang === 'zh' ? '已自动装备至主页，快去撕包吧' : 'Equipped on Home — ready to rip!'
      );
    });
  });
}

// Live market countdown ticker
setInterval(() => {
  if (currentView === 'market') {
    const now = Date.now();
    const shelf = getMarketShelf(now);
    $('marketTimer').textContent = T().refreshIn(formatMs(shelf.nextRefresh - now));
    const rem = getFreeClaimRemaining(save, now);
    const mfBtn = $('mfClaimBtn');
    if (rem <= 0 && mfBtn.disabled) renderMarket();
    else if (rem > 0) mfBtn.textContent = formatMs(rem);
  }
  $('marketBadge').hidden = getFreeClaimRemaining(save) > 0;
}, 1000);

// ======================== EVENT LISTENERS ========================
// Bottom Dock
document.querySelectorAll('#sharedDock .entry').forEach((btn) => {
  btn.addEventListener('click', () => {
    sfx.click();
    switchView(btn.dataset.view);
  });
});

// Sound toggle
$('soundButton').addEventListener('click', () => {
  save.sound = !save.sound;
  sfx.setEnabled(save.sound);
  persistSave(save);
  updateSoundIcon();
  if (save.sound) sfx.click();
});

// Language toggle
$('langButton').addEventListener('click', () => {
  sfx.click();
  save.lang = save.lang === 'zh' ? 'en' : 'zh';
  persistSave(save);
  refreshHeaderAndHome();
  if (currentView === 'binder') renderBinder();
  if (currentView === 'trophy') renderTrophies();
  if (currentView === 'market') renderMarket();
  if (currentView === 'result' && currentCard) showSingleCard(currentCard, resultSource, false, false);
});

// Batch selector
document.querySelectorAll('#batchRow .batch-pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    sfx.click();
    save.batchSize = Number(btn.dataset.batch);
    persistSave(save);
    refreshHeaderAndHome();
  });
});

// Level Info (Odds Modal)
$('levelInfo').addEventListener('click', () => {
  sfx.click();
  const pack = PACK_KINDS[save.activePack] || PACK_KINDS.base;
  const weights = getEffectiveWeights(pack.id, save.level);
  const sum = weights.reduce((a, b) => a + b, 0);
  const rows = [4, 3, 2, 1, 0].map((ti) => {
    const r = RARITIES[ti];
    const pct = ((weights[ti] / sum) * 100).toFixed(2);
    return `<div class="odds-row">
      <span><span class="rarity-chip ${r.key}" style="margin-right:8px">${r.key}</span>${save.lang === 'zh' ? r.labelZh : r.labelEn}</span>
      <strong>${pct}%</strong>
    </div>`;
  }).join('');
  openDialog(
    `${T().oddsTitle} · Lv.${save.level}`,
    `<p style="margin-top:0;color:var(--dim)">${save.lang === 'zh' ? `当前卡包：<strong>${pack.nameZh}</strong>（基础包概率随等级不断提升）` : `Active Pack: <strong>${pack.nameEn}</strong> (Base odds improve as you level up)`}</p>${rows}`
  );
});

// Level-Up Treasure Chest
$('levelChest').addEventListener('click', () => {
  if (save.chests <= 0) {
    sfx.click();
    openDialog(T().chestEmptyTitle, `<p>${T().chestEmptyBody}</p>`);
    return;
  }
  const reward = openLevelChest(save);
  if (!reward) return;
  persistSave(save);
  sfx.chest();
  fx.celebrateTier(3);
  refreshHeaderAndHome();
  const p = PACK_KINDS[reward.packId];
  const pName = save.lang === 'zh' ? p.nameZh : p.nameEn;
  openDialog(
    T().chestTitle,
    `<p style="font-size:15px;text-align:center;margin:8px 0">🎁 <strong>+${reward.qty} ${esc(pName)}</strong></p>
     <p style="font-size:14px;text-align:center;color:var(--gold2);margin:4px 0">✦ +${reward.coins} ${save.lang === 'zh' ? '星尘' : 'Star Shards'}</p>
     <div class="dialog-actions"><button type="button" class="dialog-btn" id="equipChestPack">${save.lang === 'zh' ? '立即装备开包' : 'Equip & Open'}</button></div>`
  );
  $('equipChestPack').addEventListener('click', () => {
    sfx.click();
    save.activePack = reward.packId;
    persistSave(save);
    dialog.close();
    refreshHeaderAndHome();
  });
});

// Market Free Claim
$('mfClaimBtn').addEventListener('click', () => {
  const packId = claimFreeMarketPack(save);
  if (!packId) return;
  persistSave(save);
  sfx.chest();
  const p = PACK_KINDS[packId];
  refreshHeaderAndHome();
  renderMarket();
  enqueueToast(
    save.lang === 'zh' ? `领取成功：${p.nameZh} ×1` : `Claimed: ${p.nameEn} ×1`,
    save.lang === 'zh' ? '快回主页撕开吧！' : 'Head Home to rip it open!'
  );
});

// Daily Gift Modal
$('giftButton').addEventListener('click', () => {
  sfx.click();
  const claimedToday = save.dailyGiftDay === todayKey();
  openDialog(
    T().giftTitle,
    claimedToday
      ? `<p>${save.lang === 'zh' ? '今天的每日补给已经领过啦！明天再来领取 1 个至尊黄金包 + 2 个星耀稀有包 + 150 星尘吧。' : "You've already claimed today's gift! Come back tomorrow for 1 Gold Pack, 2 Rare Packs & 150 Shards."}</p>`
      : `<p>${save.lang === 'zh' ? '每日登录即可免费领取：<strong>至尊黄金包 ×1</strong>、<strong>星耀稀有包 ×2</strong> 与 <strong>150 星尘</strong>！' : 'Claim your daily pack bundle: <strong>1× Imperial Gold Pack</strong>, <strong>2× Starlight Rare Pack</strong> & <strong>150 Star Shards</strong>!'}</p>
         <div class="dialog-actions"><button type="button" class="dialog-btn" id="claimGiftNow">${save.lang === 'zh' ? '立即领取礼物' : 'Claim Daily Gift'}</button></div>`
  );
  const btn = $('claimGiftNow');
  if (btn) {
    btn.addEventListener('click', () => {
      claimDailyGift(save);
      save.activePack = 'gold';
      persistSave(save);
      sfx.chest();
      fx.celebrateTier(4);
      dialog.close();
      refreshHeaderAndHome();
      enqueueToast(
        save.lang === 'zh' ? '🎁 每日礼物已到账！' : '🎁 Daily Gift Claimed!',
        save.lang === 'zh' ? '至尊黄金包已装备至主页' : 'Imperial Gold Pack equipped!'
      );
    });
  }
});

// About & Save Management Modal
$('aboutButton').addEventListener('click', () => {
  sfx.click();
  const stats = computeStats(save);
  openDialog(
    T().aboutTitle,
    `<p style="margin-top:0">${save.lang === 'zh'
      ? `灵感致敬 <strong>100bcards.com</strong>。本作收录了跨越 1978–2026 年的 <strong>${TOTAL_CHARACTERS.toLocaleString()}</strong> 名真实电子游戏角色（结合 Wikidata 全球影响力量化与 160+ 殿堂级传奇手工精校），涵盖任天堂、JRPG、欧美3A、魂系动作、格斗电竞、独立佳作与国产之光。`
      : `Inspired by <strong>100bcards.com</strong>. Features <strong>${TOTAL_CHARACTERS.toLocaleString()}</strong> real video game characters across 1978–2026 (Wikidata global reach + 160+ hand-crafted gaming legends).`
    }</p>
     <p style="font-size:12px;color:var(--dim)">${save.lang === 'zh'
      ? `当前进度：累计开包 ${stats.draws} 次 · 已收集 ${stats.unique} 角色 · 涉及 ${stats.games} 款作品（所有数据自动保存在浏览器本地）。`
      : `Progress: ${stats.draws} packs opened · ${stats.unique} souls · ${stats.games} games (saved locally in your browser).`
    }</p>
     <div class="dialog-actions">
       <button type="button" class="dialog-btn sec" id="exportSaveBtn">${save.lang === 'zh' ? '导出存档' : 'Export Save'}</button>
       <button type="button" class="dialog-btn sec" id="resetSaveBtn">${save.lang === 'zh' ? '重置存档' : 'Reset'}</button>
     </div>`
  );
  $('exportSaveBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(save, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `gameverse-save-${todayKey()}.json`;
    a.click();
  });
  $('resetSaveBtn').addEventListener('click', () => {
    const ok = confirm(save.lang === 'zh' ? '确定要清空所有收集记录并重新开始吗？' : 'Reset all progress and collection?');
    if (!ok) return;
    localStorage.removeItem('gameverse_cards_save_v1');
    location.reload();
  });
});

// Result controls
$('resultBackBtn').addEventListener('click', () => {
  sfx.click();
  if (resultSource === 'binder') switchView('binder');
  else if (resultSource === 'batch' && lastBatch.length) {
    const maxT = Math.max(...lastBatch.map((x) => x.char.tier));
    showBatchResults(lastBatch, maxT);
  } else switchView('home');
});

$('favoriteButton').addEventListener('click', () => {
  if (!currentCard || !save.owned[currentCard.id]) return;
  sfx.click();
  const rec = save.owned[currentCard.id];
  rec.fav = !rec.fav;
  persistSave(save);
  const t = T();
  $('favoriteButton').classList.toggle('on', rec.fav);
  $('favoriteButton').innerHTML = `${rec.fav ? '★' : '☆'} <span id="favLabel">${rec.fav ? t.favOn : t.favAdd}</span>`;
  runTrophyCheck();
});

$('shareButton').addEventListener('click', () => {
  if (!currentCard) return;
  sfx.click();
  exportCardPNG(currentCard, save.lang);
});

$('againButton').addEventListener('click', () => {
  sfx.click();
  switchView('home');
  setTimeout(() => animateAutoTear(), 160);
});

// Binder controls
$('allTab').addEventListener('click', () => { sfx.click(); binderTab = 'all'; binderPage = 1; renderBinder(); });
$('favoritesTab').addEventListener('click', () => { sfx.click(); binderTab = 'fav'; binderPage = 1; renderBinder(); });
$('binderSort').addEventListener('change', (e) => { sfx.click(); binderSort = e.target.value; binderPage = 1; renderBinder(); });
$('binderSearch').addEventListener('input', (e) => { binderQuery = e.target.value; binderPage = 1; renderBinder(); });

// ======================== BOOT ========================
updateSoundIcon();
setupPackInteraction();
refreshHeaderAndHome();

// Main Application Controller for GameVerse Cards (游界万抽) — V3 Polished Ceremony & Zero-Scroll Mobile Shell
import {
  ALL_CHARACTERS, CHAR_BY_ID, TOTAL_CHARACTERS, RARITIES, REGION_LABELS, PACK_KINDS,
  TROPHY_TRACKS, TROPHY_GRADES, CRAFT_COSTS,
  loadSave, persistSave, validateSaveJSON, computeStats, recordPull, drawOne, getEffectiveWeights,
  xpForLevel, openLevelChest, getMarketShelf, getFreeClaimRemaining, claimFreeMarketPack,
  checkNewTrophies, claimDailyGift, craftMissingCard, todayKey,
} from './engine.js';
import { renderPortrait, renderPortraitThumb, startPortraitAnim, stopPortraitAnim } from './portrait.js';
import { PackRenderer } from './pack3d.js';
import { sfx } from './audio.js';
import { startSky, ParticleFX, bindCardTilt, exportCardPNG } from './fx.js';

const $ = (id) => document.getElementById(id);

// ======================== I18N ========================
const STR = {
  zh: {
    titleMain: '<span class="number">游界</span>万抽',
    tagline: `收集跨越 45 年游戏史的 ${TOTAL_CHARACTERS.toLocaleString()} 名传奇角色`,
    tearHint: '向右撕开 · 或点击开包 ➔',
    tearHintLimited: (n) => `将开启 ${n} 包 · 滑动或点击 ➔`,
    batch1: '×1 单抽', batch5: '×5 五连', batch10: '×10 十连',
    backHome: '返回开包', backBinder: '返回图鉴', backBatch: '返回总览',
    favAdd: '收藏', favOn: '已收藏',
    savePng: '保存卡图', nextPack: '下一包', nextCard: '下一张', viewSummary: '查看总览',
    outOfStock: '已用完 · 返回主页', skipAll: '跳过 ⏭',
    navHome: '主页', navBinder: '图鉴', navTrophy: '奖杯', navMarket: '市场',
    about: '关于', gift: '礼物', langBtn: 'EN',
    collected: (n) => `已收集 ${n.toLocaleString()} / ${TOTAL_CHARACTERS.toLocaleString()}`,
    binderTitle: '图鉴', binderOwned: '已收集', binderFav: '收藏', binderMissing: '未收集',
    binderPlaceholder: '搜索全库角色或游戏名 (马力欧 / Zelda / 原神)...',
    binderEmpty: '还没有符合条件的角色，快去开包试试手气吧！',
    sortNew: '最新获得', sortScore: '评分最高', sortTier: '稀有度最高', sortRank: '全球排行', sortYear: '登场最早',
    trophyTitle: '奖杯', marketTitle: '市场',
    mfTitle: '限时免费补给包', mfDesc: '每 30 分钟免费领取 1 个随机主题卡包', mfClaim: '免费领取',
    shelfLabel: '精选主题货架', refreshIn: (t) => `刷新 ${t}`,
    bought: '已售罄', buy: (p) => `✦ ${p}`, shortCoins: (p) => `星尘不足 (✦${p})`,
    debutCol: '首次登场', roleCol: '角色定位', rankCol: '全球排行',
    quoteHead: '经典台词 / 角色信条', talentsHead: '招牌天赋',
    genderM: '男', genderF: '女', genderX: '未知/非人',
    newTag: 'NEW',
    oddsTitle: '抽卡概率与规则',
    chestTitle: '升级宝箱开启！',
    chestEmptyTitle: '升级宝箱',
    chestEmptyBody: '每次开包都会获得经验值，升级即可获得 1 个升级宝箱，内含稀有/主题卡包与星尘！',
    giftTitle: '每日游戏灵魂赠礼',
    aboutTitle: '关于 游界万抽 · GameVerse Cards',
    soundOn: '关闭音效', soundOff: '开启音效',
    pouchAria: '点击开包，或向右拖动封口',
    radarAria: '六维能力雷达图',
    yearUnknown: '未知',
    craftBtn: (c) => `✦ 消耗 ${c} 星尘定向兑换`,
    craftShort: (c) => `星尘不足 (需 ✦${c})`,
    craftedTitle: '定向兑换成功！',
  },
  en: {
    titleMain: '<span class="number">Game</span>Verse',
    tagline: `Collect ${TOTAL_CHARACTERS.toLocaleString()} real video game souls across 45 years`,
    tearHint: 'Swipe right to tear · or tap ➔',
    tearHintLimited: (n) => `Will open ${n} packs · Tap/Swipe ➔`,
    batch1: '×1 Pull', batch5: '×5 Multi', batch10: '×10 Mega',
    backHome: 'Back', backBinder: 'Binder', backBatch: 'Summary',
    favAdd: 'Fav', favOn: 'Saved',
    savePng: 'Save PNG', nextPack: 'Next Pack', nextCard: 'Next Card', viewSummary: 'View Summary',
    outOfStock: 'Out of Stock · Home', skipAll: 'Skip ⏭',
    navHome: 'Home', navBinder: 'Binder', navTrophy: 'Trophies', navMarket: 'Market',
    about: 'About', gift: 'Gift', langBtn: '中文',
    collected: (n) => `${n.toLocaleString()} / ${TOTAL_CHARACTERS.toLocaleString()} Collected`,
    binderTitle: 'Binder', binderOwned: 'Owned', binderFav: 'Favs', binderMissing: 'Missing',
    binderPlaceholder: 'Search any character or game (Mario / Zelda / Elden Ring)...',
    binderEmpty: 'No matching characters yet — rip open some packs!',
    sortNew: 'Newest', sortScore: 'Top Score', sortTier: 'Rarity', sortRank: 'Fame Rank', sortYear: 'Earliest',
    trophyTitle: 'Trophies', marketTitle: 'Market',
    mfTitle: 'Free Supply Pack', mfDesc: 'Claim 1 random themed pack every 30 min', mfClaim: 'Claim Free',
    shelfLabel: 'Rotating Shelf', refreshIn: (t) => `Refreshes ${t}`,
    bought: 'Sold Out', buy: (p) => `✦ ${p}`, shortCoins: (p) => `Need ✦${p}`,
    debutCol: 'Debut', roleCol: 'Archetype', rankCol: 'Global Rank',
    quoteHead: 'Iconic Quote / Wish', talentsHead: 'SIGNATURE TALENTS',
    genderM: 'Male', genderF: 'Female', genderX: 'Other',
    newTag: 'NEW',
    oddsTitle: 'Drop Rates & Mechanics',
    chestTitle: 'Level-Up Chest Opened!',
    chestEmptyTitle: 'Level-Up Chest',
    chestEmptyBody: 'Earn XP from every pull! Leveling up grants a chest filled with themed/rare/gold packs & Shards.',
    giftTitle: 'Daily GameVerse Gift',
    aboutTitle: 'About GameVerse Cards',
    soundOn: 'Mute audio', soundOff: 'Unmute audio',
    pouchAria: 'Tap to open pack, or swipe right to tear',
    radarAria: '6-axis attribute radar chart',
    yearUnknown: 'Unknown',
    craftBtn: (c) => `✦ Craft with ${c} Shards`,
    craftShort: (c) => `Need ✦${c} Shards`,
    craftedTitle: 'Soul Crafted!',
  },
};

// ======================== STATE ========================
let save = loadSave();
let currentView = 'home';
let currentCard = null;
let currentCardIsNew = false;
let resultSource = 'home'; // 'home' | 'binder' | 'batch-seq' | 'batch-inspect'
let lastBatch = [];        // array of { char, isNew } in exact pull order
let batchSeqIdx = 0;       // current index during sequential multi-pull ceremony
let binderListCache = [];  // current filtered binder items for swipe/arrow navigation
let binderIdx = -1;
let binderSavedScroll = 0;
let binderRestorePending = false;

let binderTab = 'owned';   // 'owned' | 'fav' | 'missing'
let binderMode = 'grid';   // 'grid' | 'list'
let binderTier = -1;       // -1 = all, 0..4
let binderSort = 'new';
let binderQuery = '';
let binderPage = 1;
const PAGE_SIZE = 20;

let isRipping = false;
let openToken = 0;         // cancellation generation token so aborted ceremonies & stale timers NEVER fire
let flipTimers = [];
let pendingTrophyToasts = [];
let toastQueue = [];
let toastTimer = null;
let renderedMarketSeed = -1;

sfx.setEnabled(save.sound);

// Unlock Web Audio inside trusted user gestures (iOS Safari / WebKit safe)
const unlockAudioOnce = () => sfx.unlock();
window.addEventListener('pointerdown', unlockAudioOnce, { passive: true });
window.addEventListener('keydown', unlockAudioOnce, { passive: true });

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

function yearDisplay(char) {
  return char.yearKnown ? String(char.year) : T().yearUnknown;
}

function formatMs(ms) {
  const sec = Math.max(0, Math.ceil(ms / 1000));
  return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
}

function clearCeremonyTimers() {
  flipTimers.forEach((id) => clearTimeout(id));
  flipTimers = [];
}

function abortCeremony(clearParticles = false) {
  clearCeremonyTimers();
  fx.cancelScheduled();
  if (clearParticles) fx.clear();
  sfx.cancelReveal();
  $('flash').classList.remove('go');
  $('urSplash').classList.remove('go');
}

// ======================== AUTO-FIT SINGLE-SCREEN CARD SCALER ========================
// Guarantees the opened collectible card is dead-centered inside .card-wrap with ZERO clipping even with safe areas!
function fitCardToStage() {
  const wrap = $('cardWrap');
  const card = $('personCard');
  if (!wrap || !card || wrap.hidden || currentView !== 'result') return;
  const body = card.querySelector('.card-body') || card;
  const availH = wrap.clientHeight - 4;
  const availW = wrap.clientWidth - 4;
  const naturalH = body.offsetHeight;
  const naturalW = body.offsetWidth;
  if (!naturalH || !naturalW || availH <= 0 || availW <= 0) return;
  const scale = Math.min(1, availH / naturalH, availW / naturalW);
  card.style.setProperty('--card-scale', scale.toFixed(4));
}

if (typeof ResizeObserver === 'function') {
  new ResizeObserver(() => fitCardToStage()).observe($('cardWrap'));
}
window.addEventListener('resize', fitCardToStage);

// ======================== SOUND ICON & A11Y LANG SYNC ========================
function updateSoundIcon() {
  const t = T();
  const btn = $('soundButton');
  const label = save.sound ? t.soundOn : t.soundOff;
  btn.setAttribute('aria-label', label);
  btn.setAttribute('title', label);
  btn.innerHTML = save.sound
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

// ======================== TROPHY TOAST (ATOMIC SETTLEMENT + DEFERRED PRESENTATION) ========================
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
    setTimeout(showNextToast, 400);
  }, 2900);
}
$('trophyBanner').addEventListener('click', () => {
  $('trophyBanner').classList.remove('show');
  switchView('trophy');
});

function settleTrophies({ deferToast = false } = {}) {
  const unlocked = checkNewTrophies(save);
  if (!unlocked.length) return [];
  persistSave(save);
  if (deferToast) {
    pendingTrophyToasts.push(...unlocked);
  } else {
    emitTrophyToasts(unlocked);
    refreshHeaderAndHome();
  }
  return unlocked;
}

function emitTrophyToasts(list) {
  for (const u of list) {
    const name = save.lang === 'zh' ? u.track.zh : u.track.en;
    const goal = save.lang === 'zh' ? u.track.goalZh(u.goal) : u.track.goalEn(u.goal);
    const pack = PACK_KINDS[u.reward.pack];
    const pName = save.lang === 'zh' ? pack.nameZh : pack.nameEn;
    enqueueToast(`${name} · ${goal}`, `+${u.reward.qty} ${pName}, +${u.reward.coins} ✦`);
  }
}

function flushPendingTrophyToasts() {
  if (!pendingTrophyToasts.length) return;
  const items = pendingTrophyToasts.splice(0);
  emitTrophyToasts(items);
}

// ======================== VIEW ROUTING ========================
function switchView(view) {
  const prevView = currentView;
  if (view !== 'result') {
    openToken++;
    abortCeremony(true);
    stopPortraitAnim();
    isRipping = false;
    $('rays').classList.remove('go');
    $('dim').classList.remove('on');
    flushPendingTrophyToasts();
  }
  currentView = view;
  document.body.dataset.view = view;
  ['home', 'result', 'binder', 'trophy', 'market'].forEach((v) => {
    $(v + 'View').hidden = v !== view;
  });
  document.querySelectorAll('#sharedDock .entry').forEach((btn) => {
    btn.classList.toggle('selected', btn.dataset.view === view);
  });

  // Pause Pack3D RAF when off Home to save mobile GPU/battery
  if (view === 'home') {
    refreshHeaderAndHome();
    packRenderer.start();
  } else {
    packRenderer.stop();
  }

  if (view === 'binder') {
    if (prevView === 'result' && resultSource === 'binder' && binderIdx >= 0) {
      binderPage = Math.floor(binderIdx / PAGE_SIZE) + 1;
      binderRestorePending = true;
    }
    renderBinder();
  }
  if (view === 'trophy') renderTrophies();
  if (view === 'market') renderMarket();
}

// ======================== HOME & PACK SWITCHER (SINGLE SOURCE OF TRUTH!) ========================
function ensureValidActivePack() {
  if (save.activePack !== 'base' && !(save.inventory[save.activePack] > 0)) {
    save.activePack = 'base';
  }
}

function getEffectivePullCount(packId = save.activePack) {
  if (packId === 'base') return save.batchSize;
  return Math.min(save.batchSize, Math.max(0, Math.floor(Number(save.inventory[packId]) || 0)));
}

// Unified plan used by BOTH Result CTA label AND Result CTA click handler so label & action NEVER diverge!
function getNextPackPlan() {
  const packId = save.activePack;
  const pack = PACK_KINDS[packId] || PACK_KINDS.base;
  const stock = packId === 'base' ? Infinity : Math.max(0, Math.floor(Number(save.inventory[packId]) || 0));
  const hasStock = packId === 'base' || stock > 0;
  const count = packId === 'base' ? save.batchSize : Math.min(save.batchSize, stock);
  return { packId, pack, hasStock, count };
}

function refreshHeaderAndHome() {
  ensureValidActivePack();
  const t = T();
  document.documentElement.lang = save.lang === 'zh' ? 'zh-CN' : 'en';
  updateSoundIcon();
  $('pouch').setAttribute('aria-label', t.pouchAria);
  $('gameTitle').innerHTML = t.titleMain;
  $('gameTagline').textContent = t.tagline;
  const effCount = getEffectivePullCount();
  $('tearHint').textContent =
    (save.activePack !== 'base' && save.batchSize > 1 && effCount < save.batchSize)
      ? t.tearHintLimited(effCount)
      : t.tearHint;

  $('navHome').textContent = t.navHome;
  $('navBinder').textContent = t.navBinder;
  $('navTrophy').textContent = t.navTrophy;
  $('navMarket').textContent = t.navMarket;
  $('aboutButton').textContent = t.about;
  $('giftLabel').textContent = t.gift;
  $('langButton').textContent = t.langBtn;
  $('shareLabel').textContent = t.savePng;
  $('skipBatchBtn').textContent = t.skipAll;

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
    badge.textContent = String(save.chests);
  } else {
    chestBtn.classList.remove('ready');
    badge.hidden = true;
  }

  // Notification badges (Market Free Pack + Daily Gift!)
  $('marketBadge').hidden = getFreeClaimRemaining(save) > 0;
  $('giftDot').hidden = save.dailyGiftDay === todayKey();

  // Batch selector pills
  document.querySelectorAll('#batchRow .batch-pill').forEach((btn) => {
    const b = Number(btn.dataset.batch);
    btn.textContent = b === 1 ? t.batch1 : b === 5 ? t.batch5 : t.batch10;
    btn.classList.toggle('active', save.batchSize === b);
  });

  // Pack switcher — rendered with textContent (ZERO HTML injection risk!)
  const switcher = $('packSwitcher');
  switcher.textContent = '';
  const ownedPackIds = Object.keys(PACK_KINDS).filter((id) => id === 'base' || (save.inventory[id] > 0));
  for (const id of ownedPackIds) {
    const p = PACK_KINDS[id];
    const name = save.lang === 'zh' ? p.nameZh : p.nameEn;
    const qtyNum = id === 'base' ? Infinity : Math.max(0, Math.floor(Number(save.inventory[id]) || 0));
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `pack-chip${save.activePack === id ? ' selected' : ''}`;
    btn.dataset.pack = id;

    const spIcon = document.createElement('span');
    spIcon.textContent = p.icon;
    const spName = document.createElement('span');
    spName.textContent = name;
    const spQty = document.createElement('span');
    spQty.className = 'pc-qty';
    spQty.textContent = id === 'base' ? '∞' : `×${qtyNum}`;

    btn.append(spIcon, spName, spQty);
    btn.addEventListener('click', () => {
      if (isRipping) return;
      sfx.click();
      save.activePack = id;
      persistSave(save);
      refreshHeaderAndHome();
    });
    switcher.appendChild(btn);
  }

  packRenderer.setPack(PACK_KINDS[save.activePack] || PACK_KINDS.base, save.lang);
  if (!isRipping) {
    packRenderer.setTear(0);
    $('packWrap').classList.remove('gripped', 'torn');
  }
}

// ======================== PACK TEAR PHYSICS (POINTER-ID TRACKED, SAFE POINTERCANCEL) ========================
function setupPackInteraction() {
  const pouch = $('pouch');
  const wrap = $('packWrap');
  let activePointerId = null;
  let startX = 0, startY = 0, maxProgress = 0, lastStep = 0, moved = false;
  let ignoreNextClick = false;

  const resetSealed = () => {
    activePointerId = null;
    pouch.classList.remove('dragging');
    if (!isRipping) {
      packRenderer.setTear(0);
      wrap.classList.remove('gripped');
    }
  };

  pouch.addEventListener('pointerdown', (e) => {
    sfx.unlock();
    if (isRipping || activePointerId !== null) return;
    activePointerId = e.pointerId;
    moved = false; maxProgress = 0; lastStep = 0;
    startX = e.clientX; startY = e.clientY;
    try { pouch.setPointerCapture(e.pointerId); } catch {}
    pouch.classList.add('dragging');
    wrap.classList.add('gripped');
  });

  pouch.addEventListener('pointermove', (e) => {
    const rect = pouch.getBoundingClientRect();
    if (rect.width && rect.height) {
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      packRenderer.setTilt(nx, ny);
    }
    if (activePointerId !== e.pointerId || isRipping) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 8 || Math.abs(e.clientY - startY) > 8) moved = true;
    if (dx > 6 && rect.width > 0) {
      const p = Math.min(1, dx / (rect.width * 0.6));
      maxProgress = Math.max(maxProgress, p);
      packRenderer.setTear(maxProgress);
      const step = Math.floor(maxProgress * 7);
      if (step > lastStep) {
        lastStep = step;
        sfx.tearTick(maxProgress);
        fx.emit(rect.left + rect.width * maxProgress, rect.top + rect.height * 0.12, 4, {
          colors: ['#fffbeb', '#f6e6bd', (PACK_KINDS[save.activePack] || PACK_KINDS.base).accent],
          speedMin: 40, speedMax: 130, lifeMin: 0.22, lifeMax: 0.42, sizeMax: 3,
        });
      }
      if (maxProgress >= 0.86) {
        activePointerId = null;
        ignoreNextClick = true;
        pouch.classList.remove('dragging');
        triggerPackOpen();
      }
    }
  });

  pouch.addEventListener('pointerup', (e) => {
    if (activePointerId !== e.pointerId) return;
    activePointerId = null;
    pouch.classList.remove('dragging');
    ignoreNextClick = true;
    setTimeout(() => { ignoreNextClick = false; }, 80);
    if (isRipping) return;
    if (!moved || maxProgress >= 0.42) animateAutoTear();
    else {
      packRenderer.setTear(0);
      wrap.classList.remove('gripped');
    }
  });

  // Cancel ALWAYS springs back cleanly to sealed state (never submits an unintended rip!)
  pouch.addEventListener('pointercancel', (e) => {
    if (activePointerId !== e.pointerId) return;
    ignoreNextClick = true;
    setTimeout(() => { ignoreNextClick = false; }, 80);
    resetSealed();
  });

  // Native keyboard Enter/Space activation on focused #pouch button!
  pouch.addEventListener('click', (e) => {
    if (ignoreNextClick) { ignoreNextClick = false; return; }
    sfx.unlock();
    if (!isRipping && currentView === 'home' && !dialog.open) {
      animateAutoTear();
    }
  });

  pouch.addEventListener('pointerleave', () => {
    if (activePointerId === null) packRenderer.setTilt(0, 0);
  });
}

// Token-guarded scheduled auto-tear used by "Next Pack" and "Chest -> Rip Now"
function scheduleHomeAutoTear(expectedPackId, delayMs = 140) {
  const myToken = ++openToken;
  const tid = setTimeout(() => {
    if (myToken !== openToken) return;
    if (currentView !== 'home' || dialog.open || isRipping) return;
    if (save.activePack !== expectedPackId) return;
    animateAutoTear(myToken);
  }, delayMs);
  flipTimers.push(tid);
}

function animateAutoTear(existingToken = null) {
  if (isRipping || currentView !== 'home' || dialog.open) return;
  ensureValidActivePack();
  if (save.activePack !== 'base' && !(save.inventory[save.activePack] > 0)) {
    refreshHeaderAndHome();
    return;
  }
  const myToken = existingToken ?? ++openToken;
  const targetPackId = save.activePack;
  isRipping = true;
  const wrap = $('packWrap');
  wrap.classList.add('gripped');
  const t0 = performance.now();
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dur = reduced ? 40 : 210;
  const startTear = packRenderer.tear;
  const rect = $('pouch').getBoundingClientRect();

  const step = (now) => {
    // Stale callback exits immediately WITHOUT mutating isRipping of any newer flow!
    if (myToken !== openToken) return;
    const p = Math.min(1, (now - t0) / dur);
    const tear = startTear + (1 - startTear) * p;
    packRenderer.setTear(tear);
    if (!reduced && Math.random() < 0.45 && rect.width > 0) {
      fx.emit(rect.left + rect.width * tear, rect.top + rect.height * 0.12, 3, {
        colors: ['#ffffff', '#f6e6bd'], speedMin: 30, speedMax: 120, lifeMax: 0.38, sizeMax: 2.8,
      });
    }
    if (p < 1) requestAnimationFrame(step);
    else {
      if (myToken !== openToken || currentView !== 'home' || dialog.open || save.activePack !== targetPackId) return;
      isRipping = false;
      triggerPackOpen(myToken);
    }
  };
  sfx.tearTick(0.5);
  requestAnimationFrame(step);
}

// ======================== PACK OPEN -> ATOMIC SETTLEMENT + TRUE CARD-BACK CEREMONY ========================
function triggerPackOpen(existingToken = null) {
  if (isRipping || currentView !== 'home' || dialog.open) return;
  ensureValidActivePack();
  const packId = save.activePack;
  const isBase = packId === 'base';
  const count = getEffectivePullCount(packId);
  if (count <= 0) {
    refreshHeaderAndHome();
    return;
  }

  const myToken = existingToken ?? ++openToken;
  if (!isBase) {
    save.inventory[packId] = Math.max(0, (save.inventory[packId] || 0) - count);
    if (save.inventory[packId] === 0) delete save.inventory[packId];
  }

  isRipping = true;
  $('packWrap').classList.add('torn');

  // Resolve draws in exact pull order & settle trophies/coins/inventory ATOMICALLY before animation!
  const pulls = [];
  const ownedSet = new Set(Object.keys(save.owned));
  for (let i = 0; i < count; i++) {
    const char = drawOne(packId, save.level, ownedSet);
    const res = recordPull(save, char);
    ownedSet.add(char.id);
    pulls.push({ char, isNew: res.isNew });
  }
  // Settle trophies & rewards atomically so leaving mid-animation NEVER loses earned rewards!
  const newlyUnlocked = checkNewTrophies(save);
  if (newlyUnlocked.length) pendingTrophyToasts.push(...newlyUnlocked);
  // Keep activePack honest immediately after stock deduction & trophy reward grants
  ensureValidActivePack();
  persistSave(save);

  // Dry tactile foil rip (DOES NOT spoil rarity before the flip!)
  sfx.rip();
  const rect = $('packWrap').getBoundingClientRect();
  if (rect.width > 0) {
    fx.emit(rect.left + rect.width / 2, rect.top + rect.height * 0.16, 26, {
      colors: ['#fffbeb', '#f6e6bd', (PACK_KINDS[packId] || PACK_KINDS.base).accent],
      speedMin: 90, speedMax: 300, lifeMax: 0.72,
    });
  }

  // Clean handoff to Card-Back Flip Ceremony (190ms after foil snap)
  const tid = setTimeout(() => {
    if (myToken !== openToken) return;
    isRipping = false;
    packRenderer.setTear(0);
    $('packWrap').classList.remove('gripped', 'torn');
    if (pulls.length === 1) {
      lastBatch = [];
      presentCard(pulls[0].char, 'home', true, pulls[0].isNew, myToken);
    } else {
      lastBatch = pulls;
      batchSeqIdx = 0;
      presentCard(pulls[0].char, 'batch-seq', true, pulls[0].isNew, myToken);
    }
  }, 190);
  flipTimers.push(tid);
}

// ======================== CARD RADAR & TRUE LAYERED 3D FLIP ========================
function buildRadarSVG(attributes) {
  const dirs = [[0, -1], [0.866, -0.5], [0.866, 0.5], [0, 1], [-0.866, 0.5], [-0.866, -0.5]];
  const cx = 105, cy = 48;
  const peak = Math.max(...attributes.map((a) => a.score));
  const scale = peak > 105 ? 30 : 33;
  const reach = (score) => (score <= 100 ? (scale * score) / 100 : scale + (37 - scale) * Math.min(1, (score - 100) / 45));
  const pt = (i, r) => [+(cx + dirs[i][0] * r).toFixed(1), +(cy + dirs[i][1] * r).toFixed(1)];
  const ring = (v) => dirs.map((_, i) => pt(i, reach(v)).join(',')).join(' ');

  const grids = [25, 50, 75, 100].map((v) =>
    `<polygon class="radar-grid${v === 100 ? ' radar-limit' : ''}" points="${ring(v)}"/>`
  ).join('');
  const axes = dirs.map((_, i) => {
    const [x, y] = pt(i, 36);
    return `<line class="radar-axis" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/>`;
  }).join('');
  const verts = attributes.map((a, i) => pt(i, reach(a.score)));
  const poly = `<polygon class="radar-poly" points="${verts.map((v) => v.join(',')).join(' ')}"/>`;
  const dots = verts.map(([x, y], i) => {
    const k = RARITIES[attributes[i].tier].key;
    return `<circle class="radar-dot ${k}" cx="${x}" cy="${y}" r="${attributes[i].tier >= 3 ? 3.2 : 2.3}"/>`;
  }).join('');
  const lblPos = [
    [105, 8, 'middle'], [148, 30, 'start'], [148, 70, 'start'],
    [105, 93, 'middle'], [62, 70, 'end'], [62, 30, 'end'],
  ];
  const labels = attributes.map((a, i) => {
    const [lx, ly, anc] = lblPos[i];
    const name = save.lang === 'zh' ? a.zh : a.en;
    return `<text x="${lx}" y="${ly}" text-anchor="${anc}" class="radar-lbl">${name} <tspan class="radar-val">${a.score}</tspan></text>`;
  }).join('');
  return `<div class="radar-box"><svg class="radar-svg" viewBox="0 0 210 96" aria-label="${esc(T().radarAria)}">${grids}${axes}${poly}${dots}${labels}</svg></div>`;
}

function setResultCardInteractive(enabled) {
  $('favoriteButton').disabled = !enabled;
  $('shareButton').disabled = !enabled;
  $('againButton').disabled = !enabled;
}

function updateResultCTA() {
  const t = T();
  const again = $('againButton');
  const share = $('shareButton');
  const pill = $('resultProgressPill');
  const skip = $('skipBatchBtn');

  if (resultSource === 'batch-seq') {
    pill.hidden = false;
    pill.textContent = `${batchSeqIdx + 1} / ${lastBatch.length}`;
    skip.hidden = false;
    share.hidden = false;
    again.hidden = false;
    const isLast = batchSeqIdx >= lastBatch.length - 1;
    $('againLabel').textContent = isLast ? t.viewSummary : `${t.nextCard} (${batchSeqIdx + 2}/${lastBatch.length})`;
    $('resultBackLabel').textContent = t.backHome;
    return;
  }

  pill.hidden = true;
  skip.hidden = true;
  share.hidden = false;

  if (resultSource === 'binder' || resultSource === 'batch-inspect') {
    again.hidden = true;
    $('resultBackLabel').textContent = resultSource === 'binder' ? t.backBinder : t.backBatch;
    return;
  }

  // Single pull from Home — uses exact same getNextPackPlan() as click handler!
  $('resultBackLabel').textContent = t.backHome;
  again.hidden = false;
  const plan = getNextPackPlan();
  if (plan.hasStock) {
    const pName = save.lang === 'zh' ? plan.pack.nameZh : plan.pack.nameEn;
    $('againLabel').textContent = plan.count > 1
      ? (save.lang === 'zh' ? `再抽 ${plan.count} 包 · ${pName}` : `Pull ×${plan.count} ${pName}`)
      : (save.lang === 'zh' ? `下一包 · ${pName}` : `Open ${pName}`);
  } else {
    $('againLabel').textContent = t.outOfStock;
  }
}

function presentCard(char, source = 'home', animate = false, isNew = false, token = null) {
  abortCeremony(false);
  stopPortraitAnim();
  const myToken = token ?? ++openToken;
  currentCard = char;
  currentCardIsNew = isNew;
  resultSource = source;

  const t = T();
  const rInfo = RARITIES[char.tier];
  const rKey = rInfo.key;

  $('cardWrap').hidden = false;
  $('batchGridWrap').hidden = true;
  $('favoriteButton').hidden = false;
  updateResultCTA();

  // Favorite button state
  const rec = save.owned[char.id];
  const isFav = !!(rec && rec.fav);
  $('favoriteButton').classList.toggle('on', isFav);
  $('favoriteButton').innerHTML = `${isFav ? '★' : '☆'} <span id="favLabel">${isFav ? t.favOn : t.favAdd}</span>`;

  // Build layered double-sided card DOM (.card-hover-wrap > .card-tilt-wrap > .card-body)
  const name = save.lang === 'zh' ? char.zh : char.en;
  const subName = save.lang === 'zh' ? (char.en !== char.zh ? char.en : '') : (char.zh !== char.en ? char.zh : '');
  const game = save.lang === 'zh' ? char.gameZh : char.gameEn;
  const role = save.lang === 'zh' ? char.roleZh : char.roleEn;
  const regObj = REGION_LABELS[char.region] || { zh: char.region, en: char.region };
  const reg = save.lang === 'zh' ? regObj.zh : regObj.en;
  const gender = char.gender === 'M' ? t.genderM : char.gender === 'F' ? t.genderF : t.genderX;
  const quote = save.lang === 'zh' ? char.quoteZh : char.quoteEn;
  let debutStr;
  if (char.yearKnown) {
    const ageYears = Math.max(1, 2026 - char.year);
    debutStr = save.lang === 'zh' ? `${char.year}年 (${ageYears}年)` : `${char.year} (${ageYears}y)`;
  } else {
    debutStr = t.yearUnknown;
  }
  const pct = char.percentile < 1 ? char.percentile.toFixed(2) : char.percentile.toFixed(1);
  const rankStr = save.lang === 'zh' ? `前 ${pct}%` : `Top ${pct}%`;
  const prestigePct = Math.max(8, Math.min(100, 100 - char.percentile));
  const dupCount = rec ? rec.count : 1;

  const twinkles = char.tier === 3
    ? `<div class="twinkles" aria-hidden="true">${Array.from({ length: 8 }, (_, i) =>
        `<i style="left:${10 + ((i * 21) % 80)}%;top:${8 + ((i * 23) % 82)}%;animation-delay:${(i * 0.25).toFixed(2)}s"></i>`
      ).join('')}</div>`
    : '';
  const motes = char.tier === 4
    ? `<div class="ur-motes" aria-hidden="true">${Array.from({ length: 10 }, (_, i) =>
        `<i style="left:${10 + ((i * 19) % 80)}%;bottom:${5 + ((i * 13) % 42)}%;animation-delay:${(i * 0.3).toFixed(2)}s"></i>`
      ).join('')}</div>`
    : '';

  const tagsHTML = (char.talents || []).slice(0, 3).map(([tz, te, tt]) => {
    const tk = RARITIES[tt].key;
    const label = save.lang === 'zh' ? tz : te;
    return `<button type="button" class="talent-pill ${tk}" data-talent="${esc(label)}" data-ttier="${tt}">${esc(label)}</button>`;
  }).join('');

  const card = $('personCard');
  card.dataset.swipeLocked = '';
  card.style.setProperty('--rx', '0deg');
  card.style.setProperty('--ry', '0deg');
  card.style.setProperty('--mx', '50%');
  card.className = `card ${rKey}${animate ? ' face-down' : ' idle-sway'}`;
  card.innerHTML = `
    <div class="card-hover-wrap">
      <div class="card-tilt-wrap">
        <div class="card-body">
          <div class="card-face card-face-back" aria-hidden="true">
            <div class="card-back-ornament">
              <div class="card-back-ring">✦</div>
              <div class="card-back-label">GAMEVERSE</div>
            </div>
          </div>
          <div class="card-face card-face-front">
            ${twinkles}${motes}
            <div class="portrait">
              <canvas width="672" height="352" aria-label="${esc(name)}"></canvas>
              ${isNew ? `<span class="portrait-new">${t.newTag}</span>` : ''}
              ${dupCount > 1 ? `<span class="portrait-dup">×${dupCount}</span>` : ''}
              <span class="portrait-meta">#${String(char.rank).padStart(4, '0')} / ${TOTAL_CHARACTERS}</span>
            </div>
            <div class="record">
              <div class="name-row">
                <span class="rarity-chip">${rKey}</span>
                <h2 title="${esc(name)}">${esc(name)}</h2>
                <span class="card-score">${char.score}</span>
              </div>
              <p class="origin"><strong>${esc(game)}</strong>${subName ? ` · ${esc(subName)}` : ''} · ${esc(reg)} · ${gender}</p>
              <dl class="spec-strip">
                <div><dt>${t.debutCol}</dt><dd>${esc(debutStr)}</dd></div>
                <div><dt>${t.roleCol}</dt><dd title="${esc(role)}">${esc(role)}</dd></div>
                <div><dt>${t.rankCol}</dt><dd><button type="button" class="spec-rank-btn" id="rankInfoBtn">${rankStr}</button></dd></div>
              </dl>
              <div class="prestige-line" aria-hidden="true"><i style="width:${prestigePct.toFixed(1)}%"></i></div>
              <button type="button" class="wish" id="quoteDetailBtn"><b>${t.quoteHead}</b><span>「${esc(quote)}」</span></button>
              ${buildRadarSVG(char.attributes)}
              <div class="tags-head">${t.talentsHead}</div>
              <div class="tag-row">${tagsHTML}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const pCanvas = card.querySelector('.portrait canvas');
  startPortraitAnim(pCanvas, char);

  // Modals on rank, full quote/role & talents
  $('rankInfoBtn')?.addEventListener('click', () => {
    sfx.click();
    openDialog(
      save.lang === 'zh' ? `${char.zh} · 档案排名` : `${char.en} · Archive Rank`,
      `<p><strong>${save.lang === 'zh' ? '全球知名度排名' : 'Global Fame Rank'}:</strong> #${char.rank} / ${TOTAL_CHARACTERS.toLocaleString()} (${rankStr})</p>
       <p><strong>${save.lang === 'zh' ? '综合评分' : 'Card Score'}:</strong> ${char.score}</p>
       <p><strong>${save.lang === 'zh' ? '拥有数量' : 'Owned Copies'}:</strong> ×${dupCount}</p>
       <p style="color:var(--dim);font-size:12px">${save.lang === 'zh' ? '基于 Wikidata 全球多语言影响力、经典作品历史地位及六维能力综合评定。' : 'Ranked by global Wikipedia reach, historical legacy, and 6-axis stats.'}</p>`
    );
  });
  $('quoteDetailBtn')?.addEventListener('click', () => {
    sfx.click();
    openDialog(
      name,
      `<p style="margin-top:0"><strong>${esc(game)}</strong> · ${esc(debutStr)} · ${esc(role)}</p>
       <p style="font-style:italic;padding:10px 12px;border-radius:10px;background:#ffffff0d;border-left:3px solid var(--gold)">「${esc(quote)}」</p>
       <p style="font-size:11.5px;color:var(--dim);margin-bottom:0">${save.lang === 'zh' ? '招牌天赋' : 'Signature Talents'}: ${(char.talents || []).map((x) => esc(save.lang === 'zh' ? x[0] : x[1])).join(' · ')}</p>`
    );
  });
  card.querySelectorAll('.talent-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      sfx.click();
      const tt = Number(pill.dataset.ttier);
      const r = RARITIES[tt];
      openDialog(
        pill.dataset.talent,
        `<p><span class="rarity-chip ${r.key}" style="margin-right:6px">${r.key}</span> ${save.lang === 'zh' ? r.labelZh : r.labelEn}</p>
         <p style="color:var(--dim)">${save.lang === 'zh' ? `「${char.zh}」的招牌天赋技能，显著提升卡牌评分与收藏稀有度。` : `Signature trait of ${char.en}, boosting score and prestige.`}</p>`
      );
    });
  });

  switchView('result');
  requestAnimationFrame(() => fitCardToStage());

  // Ceremony vs instant display
  if (!animate) {
    setResultCardInteractive(true);
    $('cardWrap').className = `card-wrap ${rKey}`;
    $('rays').classList.toggle('go', char.tier === 4);
    $('dim').classList.remove('on');
    return;
  }

  // PHASE 1: Lock card-front & actions while holding on ornate Card Back (NO premature peeking!)
  setResultCardInteractive(false);
  $('cardWrap').className = 'card-wrap holding';
  $('rays').classList.remove('go');
  $('dim').classList.toggle('on', char.tier >= 2);

  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const holdMs = reduced ? 90 : ([180, 300, 500, 740, 980][char.tier] || 220);
  sfx.swell(char.tier, holdMs);

  // PHASE 2: Explicit Keyframe 3D Flip Reveal -> Sync Impact Sound, Particles & UR Burst at midpoint (180ms)!
  const tid1 = setTimeout(() => {
    if (myToken !== openToken) return;
    sfx.flip();
    card.classList.remove('face-down');
    void card.offsetWidth;
    card.classList.add('flipping');

    const impactDelay = reduced ? 20 : 185;
    const tid2 = setTimeout(() => {
      if (myToken !== openToken) return;
      setResultCardInteractive(true);
      $('cardWrap').className = `card-wrap ${rKey}`;
      $('rays').classList.toggle('go', char.tier === 4);
      sfx.reveal(char.tier);
      fx.celebrateTier(char.tier);

      if (char.tier >= 3 && !reduced) {
        const flash = $('flash');
        flash.className = `flash ${rKey}`;
        void flash.offsetWidth;
        flash.classList.add('go');
      }
      if (char.tier === 4 && !reduced) {
        const sp = $('urSplash');
        sp.classList.remove('go');
        void sp.offsetWidth;
        sp.classList.add('go');
        flipTimers.push(setTimeout(() => sp.classList.remove('go'), 820));
      }
      flipTimers.push(setTimeout(() => {
        if (myToken !== openToken) return;
        card.classList.remove('flipping');
        card.classList.add('idle-sway');
        $('dim').classList.remove('on');
        if (source === 'home') flushPendingTrophyToasts();
      }, reduced ? 80 : 480));
    }, impactDelay);
    flipTimers.push(tid2);
  }, holdMs);
  flipTimers.push(tid1);
}

// ======================== MULTI-PULL BATCH SUMMARY (NO RE-FANFARE ON BACK!) ========================
function showBatchSummary(playCelebration = false) {
  openToken++;
  abortCeremony(true);
  stopPortraitAnim();
  currentCard = null;
  resultSource = 'home';
  const t = T();

  $('cardWrap').hidden = true;
  $('batchGridWrap').hidden = false;
  $('favoriteButton').hidden = true;
  $('shareButton').hidden = true;
  $('resultProgressPill').hidden = true;
  $('skipBatchBtn').hidden = true;
  $('againButton').hidden = false;
  setResultCardInteractive(true);
  $('resultBackLabel').textContent = t.backHome;

  const plan = getNextPackPlan();
  if (plan.hasStock) {
    const pName = save.lang === 'zh' ? plan.pack.nameZh : plan.pack.nameEn;
    $('againLabel').textContent = plan.count > 1
      ? (save.lang === 'zh' ? `再抽 ${plan.count} 包 · ${pName}` : `Pull ×${plan.count} ${pName}`)
      : (save.lang === 'zh' ? `下一包 · ${pName}` : `Open ${pName}`);
  } else {
    $('againLabel').textContent = t.outOfStock;
  }

  const maxTier = Math.max(0, ...lastBatch.map((x) => x.char.tier));
  $('rays').classList.toggle('go', maxTier === 4);
  $('dim').classList.remove('on');

  const newCount = lastBatch.filter((x) => x.isNew).length;
  const highCount = lastBatch.filter((x) => x.char.tier >= 3).length;
  $('batchSummaryBar').textContent = save.lang === 'zh'
    ? `本次开启 ${lastBatch.length} 包 · 新解锁 ${newCount} 名${highCount ? ` · 含 ${highCount} 张 SSR/UR！` : ''}`
    : `Opened ${lastBatch.length} packs · ${newCount} NEW${highCount ? ` · ${highCount} SSR/UR!` : ''}`;

  const grid = $('batchGrid');
  grid.innerHTML = '';
  lastBatch.forEach((item, idx) => {
    const el = createMiniCardEl(item.char, item.isNew, false);
    el.addEventListener('click', () => {
      sfx.click();
      batchSeqIdx = idx;
      presentCard(item.char, 'batch-inspect', false, item.isNew);
    });
    grid.appendChild(el);
  });

  switchView('result');
  if (playCelebration) {
    sfx.reveal(maxTier);
    fx.celebrateTier(maxTier);
  }
  flushPendingTrophyToasts();
}

function createMiniCardEl(char, isNew = false, locked = false) {
  const rKey = RARITIES[char.tier].key;
  const name = locked ? '???' : (save.lang === 'zh' ? char.zh : char.en);
  const game = save.lang === 'zh' ? char.gameZh : char.gameEn;
  const rec = save.owned[char.id];
  const isFav = !locked && !!(rec && rec.fav);
  const dupCount = !locked && rec ? rec.count : 0;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = `mini-card ${rKey}${locked ? ' locked' : ''}`;
  btn.dataset.cid = char.id;
  btn.innerHTML = `
    <div class="mc-port">
      <canvas width="336" height="176"></canvas>
      ${isNew ? '<span class="mc-new">NEW</span>' : ''}
      ${isFav ? '<span class="mc-fav">★</span>' : ''}
      ${dupCount > 1 ? `<span class="mc-dup">×${dupCount}</span>` : ''}
    </div>
    <div class="mc-top">
      <span class="mc-r">${rKey}</span>
      <span class="mc-name">${esc(name)}</span>
      <span class="mc-score">${locked ? '—' : char.score}</span>
    </div>
    <div class="mc-game">${esc(game)} · ${esc(yearDisplay(char))}</div>
  `;
  renderPortrait(btn.querySelector('canvas'), char, 0);
  return btn;
}

function createListRowEl(char, locked = false) {
  const rKey = RARITIES[char.tier].key;
  const name = locked ? '???' : (save.lang === 'zh' ? char.zh : char.en);
  const game = save.lang === 'zh' ? char.gameZh : char.gameEn;
  const rec = save.owned[char.id];
  const isFav = !locked && !!(rec && rec.fav);
  const dupCount = !locked && rec ? rec.count : 0;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = `list-row ${rKey}${locked ? ' locked' : ''}`;
  btn.dataset.cid = char.id;
  btn.innerHTML = `
    <div class="lr-thumb"><canvas width="108" height="64"></canvas></div>
    <div class="lr-info">
      <div class="lr-top">
        <span class="rarity-chip">${rKey}</span>
        <span class="lr-name">${esc(name)}${isFav ? ' ★' : ''}</span>
      </div>
      <div class="lr-sub">${esc(game)} · ${esc(yearDisplay(char))}</div>
    </div>
    <div class="lr-right">
      <span class="lr-score">${locked ? `#${char.rank}` : char.score}</span>
      <span class="lr-dup">${locked ? (save.lang === 'zh' ? '未解锁' : 'Locked') : `×${dupCount}`}</span>
    </div>
  `;
  renderPortraitThumb(btn.querySelector('canvas'), char);
  return btn;
}

function showMissingHintDialog(char) {
  sfx.click();
  const t = T();
  const r = RARITIES[char.tier];
  const game = save.lang === 'zh' ? char.gameZh : char.gameEn;
  const matchingPacks = Object.values(PACK_KINDS)
    .filter((p) => p.bit && (char.packMask & p.bit))
    .map((p) => save.lang === 'zh' ? p.nameZh : p.nameEn);
  const packList = matchingPacks.length ? matchingPacks.join(' / ') : (save.lang === 'zh' ? '万界基础包' : 'GameVerse Base');
  const craftCost = CRAFT_COSTS[char.tier] ?? 1600;
  const canCraft = save.coins >= craftCost;

  openDialog(
    save.lang === 'zh' ? '未收集角色线索' : 'Uncollected Soul Clue',
    `<p><span class="rarity-chip ${r.key}" style="margin-right:6px">${r.key}</span> <strong>${esc(game)}</strong> (${esc(yearDisplay(char))})</p>
     <p style="color:var(--dim)">${save.lang === 'zh'
      ? `全球档案编号 #${char.rank} · 推荐获取卡包：<strong>${esc(packList)}</strong>`
      : `Archive #${char.rank} · Recommended packs: <strong>${esc(packList)}</strong>`
    }</p>
     <p style="font-size:11.5px;color:var(--dim)">${save.lang === 'zh'
      ? `也可直接消耗星尘定向合成该角色（当前拥有 ✦${save.coins.toLocaleString()}）。`
      : `Or craft this missing soul directly with Star Shards (You have ✦${save.coins.toLocaleString()}).`
    }</p>
     <div class="dialog-actions">
       <button type="button" class="dialog-btn" id="craftSoulBtn" ${canCraft ? '' : 'disabled'}>${canCraft ? t.craftBtn(craftCost) : t.craftShort(craftCost)}</button>
     </div>`
  );

  $('craftSoulBtn')?.addEventListener('click', () => {
    const res = craftMissingCard(save, char.id);
    if (!res) return;
    settleTrophies({ deferToast: false });
    persistSave(save);
    sfx.chest();
    dialog.close();
    refreshHeaderAndHome();
    renderBinder();
    enqueueToast(t.craftedTitle, save.lang === 'zh' ? `已解锁「${char.zh}」` : `Unlocked ${char.en}`);
    presentCard(char, 'binder', false, true);
  });
}

// ======================== BINDER VIEW (OWNED / FAV / MISSING + GRID/LIST + CONTINUITY) ========================
function renderBinder() {
  const t = T();
  $('binderTitle').textContent = t.binderTitle;
  $('allTab').textContent = t.binderOwned;
  $('favoritesTab').textContent = t.binderFav;
  $('missingTab').textContent = t.binderMissing;
  $('binderSearch').placeholder = t.binderPlaceholder;
  $('allTab').setAttribute('aria-pressed', String(binderTab === 'owned'));
  $('favoritesTab').setAttribute('aria-pressed', String(binderTab === 'fav'));
  $('missingTab').setAttribute('aria-pressed', String(binderTab === 'missing'));
  $('viewToggle').textContent = binderMode === 'grid' ? '☰' : '⊞';

  if (binderTab === 'missing' && binderSort === 'new') {
    binderSort = 'rank';
  }
  const sel = $('binderSort');
  sel.innerHTML = binderTab === 'missing'
    ? `
      <option value="rank">${t.sortRank}</option>
      <option value="tier">${t.sortTier}</option>
      <option value="score">${t.sortScore}</option>
      <option value="year">${t.sortYear}</option>
    `
    : `
      <option value="new">${t.sortNew}</option>
      <option value="score">${t.sortScore}</option>
      <option value="tier">${t.sortTier}</option>
      <option value="rank">${t.sortRank}</option>
      <option value="year">${t.sortYear}</option>
    `;
  sel.value = binderSort;

  // Choose base source pool according to tab
  let baseItems;
  if (binderTab === 'missing') {
    baseItems = ALL_CHARACTERS.filter((c) => !save.owned[c.id]);
  } else if (binderTab === 'fav') {
    baseItems = Object.keys(save.owned).filter((id) => save.owned[id]?.fav).map((id) => CHAR_BY_ID.get(id)).filter(Boolean);
  } else {
    baseItems = Object.keys(save.owned).map((id) => CHAR_BY_ID.get(id)).filter(Boolean);
  }

  // Tier counts for current tab
  const tierCounts = [0, 0, 0, 0, 0];
  baseItems.forEach((c) => tierCounts[c.tier]++);
  const tf = $('tierFilter');
  tf.innerHTML = [
    `<button type="button" class="tier-pill${binderTier === -1 ? ' active' : ''}" data-t="-1">${save.lang === 'zh' ? '全部' : 'All'} (${baseItems.length})</button>`,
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

  // Filter by tier & search query
  let items = binderTier === -1 ? [...baseItems] : baseItems.filter((c) => c.tier === binderTier);
  const q = binderQuery.trim().toLowerCase();
  if (q) {
    items = items.filter((c) =>
      c.gameZh.toLowerCase().includes(q) ||
      c.gameEn.toLowerCase().includes(q) ||
      c.zh.toLowerCase().includes(q) ||
      c.en.toLowerCase().includes(q)
    );
  }

  // Show live hit count when searching or filtering
  const ownedCount = Object.keys(save.owned).length;
  const isFiltered = q.length > 0 || binderTier !== -1 || binderTab !== 'owned';
  $('binderCount').textContent = isFiltered
    ? (save.lang === 'zh' ? `命中 ${items.length.toLocaleString()} · 已收 ${ownedCount.toLocaleString()}/${TOTAL_CHARACTERS.toLocaleString()}` : `${items.length.toLocaleString()} shown · ${ownedCount.toLocaleString()}/${TOTAL_CHARACTERS.toLocaleString()}`)
    : `${ownedCount.toLocaleString()} / ${TOTAL_CHARACTERS.toLocaleString()}`;

  // Sort (unknown years placed at the end when sorting by debut year!)
  if (binderSort === 'new' && binderTab !== 'missing') {
    items.sort((a, b) => (save.owned[b.id]?.firstAt || 0) - (save.owned[a.id]?.firstAt || 0));
  } else if (binderSort === 'score') {
    items.sort((a, b) => b.score - a.score);
  } else if (binderSort === 'tier') {
    items.sort((a, b) => b.tier - a.tier || a.rank - b.rank);
  } else if (binderSort === 'year') {
    items.sort((a, b) => {
      const ya = a.yearKnown ? a.year : 9999;
      const yb = b.yearKnown ? b.year : 9999;
      return ya - yb || a.rank - b.rank;
    });
  } else {
    items.sort((a, b) => a.rank - b.rank);
  }

  binderListCache = items;

  const list = $('binderList');
  list.className = `binder-list${binderMode === 'list' ? ' list-mode' : ''}`;
  list.innerHTML = '';

  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  binderPage = Math.max(1, Math.min(binderPage, totalPages));

  if (!items.length) {
    list.innerHTML = `<div class="empty-state">${t.binderEmpty}</div>`;
    $('binderPager').hidden = true;
    return;
  }

  const startIdx = (binderPage - 1) * PAGE_SIZE;
  const slice = items.slice(startIdx, startIdx + PAGE_SIZE);
  const isLocked = binderTab === 'missing';

  let focusTargetEl = null;
  slice.forEach((char, i) => {
    const el = binderMode === 'list' ? createListRowEl(char, isLocked) : createMiniCardEl(char, false, isLocked);
    if (binderRestorePending && startIdx + i === binderIdx) {
      focusTargetEl = el;
    }
    el.addEventListener('click', () => {
      if (isLocked) {
        showMissingHintDialog(char);
      } else {
        sfx.click();
        binderSavedScroll = $('binderScroll').scrollTop;
        binderIdx = startIdx + i;
        presentCard(char, 'binder', false, false);
      }
    });
    list.appendChild(el);
  });

  if (binderRestorePending) {
    binderRestorePending = false;
    $('binderScroll').scrollTop = binderSavedScroll;
    if (focusTargetEl) {
      focusTargetEl.scrollIntoView({ block: 'nearest' });
      focusTargetEl.focus({ preventScroll: true });
    }
  } else {
    $('binderScroll').scrollTop = 0;
  }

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

// ======================== TROPHY VIEW ========================
function renderTrophies() {
  $('trophyTitle').textContent = T().trophyTitle;
  const stats = computeStats(save);
  let totalSteps = 0, doneSteps = 0;

  const html = TROPHY_TRACKS.map((tr) => {
    const val = tr.val(stats);
    const dots = tr.steps.map(([goal, gIdx], i) => {
      totalSteps++;
      const done = val >= goal || save.claimedTrophies[`${tr.id}:${i}`];
      if (done) doneSteps++;
      return `<span class="trophy-dot ${TROPHY_GRADES[gIdx]}${done ? ' done' : ''}" title="${goal}"></span>`;
    }).join('');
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

// ======================== MARKET VIEW (LIVE SEED ROLLOVER + PURCHASE RE-VALIDATION!) ========================
function renderMarket() {
  const t = T();
  const now = Date.now();
  $('marketTitle').textContent = t.marketTitle;
  $('marketCoins').textContent = `✦ ${save.coins.toLocaleString()}`;
  $('mfTitle').textContent = t.mfTitle;
  $('mfDesc').textContent = t.mfDesc;
  $('marketShelfLabel').textContent = t.shelfLabel;

  const rem = getFreeClaimRemaining(save, now);
  const mfBtn = $('mfClaimBtn');
  if (rem <= 0) { mfBtn.disabled = false; mfBtn.textContent = t.mfClaim; }
  else { mfBtn.disabled = true; mfBtn.textContent = formatMs(rem); }

  const shelf = getMarketShelf(now);
  renderedMarketSeed = shelf.seed;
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
    const btnLabel = isSold ? t.bought : canAfford ? t.buy(slot.price) : t.shortCoins(slot.price);
    return `
      <div class="market-item">
        ${discBadge}
        <div class="mi-icon" style="background:linear-gradient(135deg,${p.colors[0]},${p.colors[1]});color:${p.accent}">${p.icon}</div>
        <div class="mi-name">${esc(name)}</div>
        <div class="mi-sub">${esc(sub)}</div>
        <button type="button" class="mi-buy" data-slot="${slot.slot}" data-pack="${slot.packId}" data-price="${slot.price}" data-seed="${shelf.seed}" ${isSold || !canAfford ? 'disabled' : ''}>
          ${btnLabel}
        </button>
      </div>
    `;
  }).join('');

  grid.querySelectorAll('.mi-buy').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slotIdx = Number(btn.dataset.slot);
      const uiSeed = Number(btn.dataset.seed);
      // Live cycle re-validation so stale shelf slots can NEVER be purchased after rollover!
      const liveShelf = getMarketShelf(Date.now());
      if (liveShelf.seed !== uiSeed) {
        renderMarket();
        enqueueToast(
          save.lang === 'zh' ? '货架已刷新！' : 'Shelf Refreshed!',
          save.lang === 'zh' ? '请查看本轮最新精选卡包' : 'Check out the new rotating packs'
        );
        return;
      }
      const liveSlot = liveShelf.slots.find((s) => s.slot === slotIdx);
      if (!liveSlot) return;
      const key = `${liveShelf.seed}:${liveSlot.slot}`;
      if (save.coins < liveSlot.price || save.shelfBought[key]) return;

      sfx.chest();
      save.coins -= liveSlot.price;
      save.shelfBought[key] = true;
      save.inventory[liveSlot.packId] = (save.inventory[liveSlot.packId] || 0) + 1;
      save.activePack = liveSlot.packId;
      persistSave(save);
      refreshHeaderAndHome();
      renderMarket();
      const p = PACK_KINDS[liveSlot.packId];
      enqueueToast(
        save.lang === 'zh' ? `已购入 ${p.nameZh}！` : `Purchased ${p.nameEn}!`,
        save.lang === 'zh' ? '已自动装备至主页' : 'Equipped on Home!'
      );
    });
  });
}

setInterval(() => {
  if (currentView === 'market') {
    const now = Date.now();
    const shelf = getMarketShelf(now);
    if (shelf.seed !== renderedMarketSeed) {
      renderMarket();
      return;
    }
    $('marketTimer').textContent = T().refreshIn(formatMs(shelf.nextRefresh - now));
    const rem = getFreeClaimRemaining(save, now);
    const mfBtn = $('mfClaimBtn');
    if (rem <= 0 && mfBtn.disabled) renderMarket();
    else if (rem > 0) mfBtn.textContent = formatMs(rem);
  }
  $('marketBadge').hidden = getFreeClaimRemaining(save) > 0;
}, 1000);

// ======================== HORIZONTAL SWIPE (TILT-SAFE!) & KEYBOARD NAVIGATION ========================
function walkCard(delta) {
  if (currentView !== 'result' || !currentCard) return;
  const card = $('personCard');
  if (card.classList.contains('face-down') || card.classList.contains('flipping')) return;

  if (resultSource === 'batch-inspect' && lastBatch.length > 1) {
    const next = batchSeqIdx + delta;
    if (next >= 0 && next < lastBatch.length) {
      batchSeqIdx = next;
      sfx.click();
      presentCard(lastBatch[next].char, 'batch-inspect', false, lastBatch[next].isNew);
    }
  } else if (resultSource === 'binder' && binderListCache.length > 1 && binderIdx >= 0) {
    const next = binderIdx + delta;
    if (next >= 0 && next < binderListCache.length) {
      binderIdx = next;
      sfx.click();
      presentCard(binderListCache[next], 'binder', false, false);
    }
  } else if (resultSource === 'batch-seq' && delta > 0) {
    advanceBatchSeq();
  }
}

// Touch swipe on Result card (>= 48px horizontal); pauses 3D tilt once horizontal swipe locks!
(() => {
  let sx = 0, sy = 0, tracking = false, pointerId = null;
  const wrap = $('cardWrap');
  const card = $('personCard');

  const releaseSwipe = () => {
    tracking = false;
    pointerId = null;
    card.dataset.swipeLocked = '';
  };

  wrap.addEventListener('pointerdown', (e) => {
    if (tracking) return;
    sx = e.clientX; sy = e.clientY; tracking = true; pointerId = e.pointerId;
  });
  wrap.addEventListener('pointermove', (e) => {
    if (!tracking || e.pointerId !== pointerId) return;
    const dx = Math.abs(e.clientX - sx);
    const dy = Math.abs(e.clientY - sy);
    if (dx > 12 && dx > dy * 1.2) {
      card.dataset.swipeLocked = '1';
      card.classList.remove('tilting');
    }
  });
  wrap.addEventListener('pointerup', (e) => {
    if (!tracking || e.pointerId !== pointerId) return;
    const dx = e.clientX - sx;
    const dy = Math.abs(e.clientY - sy);
    releaseSwipe();
    if (Math.abs(dx) >= 48 && Math.abs(dx) > dy * 1.4) {
      walkCard(dx < 0 ? 1 : -1);
    }
  });
  wrap.addEventListener('pointercancel', releaseSwipe);
})();

window.addEventListener('keydown', (e) => {
  if (dialog.open) return;
  const el = e.target;
  const isInteractive = el && (
    el.tagName === 'INPUT' || el.tagName === 'SELECT' || el.tagName === 'TEXTAREA' ||
    el.tagName === 'BUTTON' || el.tagName === 'A'
  );
  // NEVER hijack Enter/Space when focus is on another interactive button (like Gift/Binder/Market)!
  if (currentView === 'home' && !isInteractive && (e.code === 'Space' || e.code === 'Enter')) {
    e.preventDefault();
    animateAutoTear();
  } else if (currentView === 'result' && !(el && (el.tagName === 'INPUT' || el.tagName === 'SELECT'))) {
    if (e.key === 'ArrowRight') walkCard(1);
    else if (e.key === 'ArrowLeft') walkCard(-1);
    else if (e.key === 'Escape') $('resultBackBtn').click();
  }
});

// ======================== EVENT LISTENERS ========================
document.querySelectorAll('#sharedDock .entry').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (isRipping) return;
    sfx.click();
    switchView(btn.dataset.view);
  });
});

$('soundButton').addEventListener('click', () => {
  save.sound = !save.sound;
  sfx.setEnabled(save.sound);
  persistSave(save);
  updateSoundIcon();
  if (save.sound) { sfx.unlock(); sfx.click(); }
});

$('langButton').addEventListener('click', () => {
  sfx.click();
  save.lang = save.lang === 'zh' ? 'en' : 'zh';
  persistSave(save);
  refreshHeaderAndHome();
  if (currentView === 'binder') renderBinder();
  if (currentView === 'trophy') renderTrophies();
  if (currentView === 'market') renderMarket();
  if (currentView === 'result') {
    if (currentCard) presentCard(currentCard, resultSource, false, currentCardIsNew);
    else if (lastBatch.length) showBatchSummary(false);
  }
});

document.querySelectorAll('#batchRow .batch-pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (isRipping) return;
    sfx.click();
    save.batchSize = Number(btn.dataset.batch);
    persistSave(save);
    refreshHeaderAndHome();
  });
});

// Odds Modal (transparent rules!)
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
    `<p style="margin-top:0;color:var(--dim)">${save.lang === 'zh' ? `当前卡包：<strong>${pack.nameZh}</strong>（基础包爆率随账号等级持续提升）` : `Active Pack: <strong>${pack.nameEn}</strong> (Base rates improve with level)`}</p>
     ${rows}
     <p style="font-size:11.5px;color:var(--dim);margin-bottom:0">${save.lang === 'zh'
      ? '说明：若某个主题包在目标稀有度角色不足，将自动平滑回退至相邻稀有度；抽到已拥有角色时享有 35% 防重复重抽保护并返还星尘，在图鉴「未收集」中可用星尘定向兑换缺卡。'
      : 'Note: Themed packs smoothly fall back to an adjacent rarity if sparse. Duplicates get 35% reroll protection + bonus Shards, which can directly craft missing souls in Binder → Missing.'
    }</p>`
  );
});

// Chest Modal — Token-guarded "Rip Now" (never fires if user leaves Home!)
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
    `<p style="font-size:15px;text-align:center;margin:6px 0">🎁 <strong>+${reward.qty} ${esc(pName)}</strong></p>
     <p style="font-size:13.5px;text-align:center;color:var(--gold2);margin:4px 0">✦ +${reward.coins} ${save.lang === 'zh' ? '星尘' : 'Star Shards'}</p>
     <div class="dialog-actions"><button type="button" class="dialog-btn" id="openChestPackNow">${save.lang === 'zh' ? '立即撕开' : 'Rip Now'}</button></div>`
  );
  $('openChestPackNow').addEventListener('click', () => {
    sfx.click();
    save.activePack = reward.packId;
    persistSave(save);
    dialog.close();
    switchView('home');
    scheduleHomeAutoTear(reward.packId, 140);
  });
});

// Market Free Claim — auto-equips claimed pack!
$('mfClaimBtn').addEventListener('click', () => {
  const packId = claimFreeMarketPack(save);
  if (!packId) return;
  save.activePack = packId;
  persistSave(save);
  sfx.chest();
  const p = PACK_KINDS[packId];
  refreshHeaderAndHome();
  renderMarket();
  enqueueToast(
    save.lang === 'zh' ? `领取成功：${p.nameZh} ×1` : `Claimed: ${p.nameEn} ×1`,
    save.lang === 'zh' ? '已自动装备至主页，快去撕开吧！' : 'Equipped on Home — ready to rip!'
  );
});

// Daily Gift Modal
$('giftButton').addEventListener('click', () => {
  sfx.click();
  const claimedToday = save.dailyGiftDay === todayKey();
  openDialog(
    T().giftTitle,
    claimedToday
      ? `<p>${save.lang === 'zh' ? '今天的每日补给已领取！明天再来领取 1×至尊黄金包 + 2×星耀稀有包 + 150 星尘。' : "Today's gift is already claimed! Return tomorrow for 1× Gold Pack, 2× Rare Pack & 150 Shards."}</p>`
      : `<p>${save.lang === 'zh' ? '每日登录即可免费领取：<strong>至尊黄金包 ×1</strong>、<strong>星耀稀有包 ×2</strong> 与 <strong>150 星尘</strong>！' : 'Claim your daily bundle: <strong>1× Imperial Gold Pack</strong>, <strong>2× Starlight Rare Pack</strong> & <strong>150 Star Shards</strong>!'}</p>
         <div class="dialog-actions"><button type="button" class="dialog-btn" id="claimGiftNow">${save.lang === 'zh' ? '立即领取礼物' : 'Claim Daily Gift'}</button></div>`
  );
  $('claimGiftNow')?.addEventListener('click', () => {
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
});

// About + Export + Import + Reset Modal
$('aboutButton').addEventListener('click', () => {
  sfx.click();
  const stats = computeStats(save);
  openDialog(
    T().aboutTitle,
    `<p style="margin-top:0">${save.lang === 'zh'
      ? `灵感致敬 <strong>100bcards.com</strong>。收录 1978–2026 年 <strong>${TOTAL_CHARACTERS.toLocaleString()}</strong> 名真实游戏角色（Wikidata 全球影响力量化 + 160+ 传奇手工精校与 35/35 全 UR 专属像素立绘）。`
      : `Inspired by <strong>100bcards.com</strong>. Features <strong>${TOTAL_CHARACTERS.toLocaleString()}</strong> real video game characters from 1978–2026.`
    }</p>
     <p style="font-size:11.5px;color:var(--dim)">${save.lang === 'zh'
      ? `进度：累计开包 ${stats.draws} 次 · 已收集 ${stats.unique} 角色 · 涉及 ${stats.games} 款作品（本地自动存档）。`
      : `Progress: ${stats.draws} packs · ${stats.unique} souls · ${stats.games} games (saved locally).`
    }</p>
     <div class="dialog-actions">
       <button type="button" class="dialog-btn sec" id="exportSaveBtn">${save.lang === 'zh' ? '导出存档' : 'Export'}</button>
       <button type="button" class="dialog-btn sec" id="importSaveBtn">${save.lang === 'zh' ? '导入存档' : 'Import'}</button>
       <button type="button" class="dialog-btn sec" id="resetSaveBtn">${save.lang === 'zh' ? '重置' : 'Reset'}</button>
     </div>`
  );
  $('exportSaveBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(save, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `gameverse-save-${todayKey()}.json`;
    a.click();
  });
  $('importSaveBtn').addEventListener('click', () => {
    $('importSaveInput').click();
  });
  $('resetSaveBtn').addEventListener('click', () => {
    if (!confirm(save.lang === 'zh' ? '确定清空所有收集记录并重新开始吗？' : 'Reset all progress?')) return;
    localStorage.removeItem('gameverse_cards_save_v1');
    location.reload();
  });
});

// Strict validated Save Import — verifies schema & localStorage write BEFORE replacing live save!
$('importSaveInput').addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  e.target.value = '';
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const sanitized = validateSaveJSON(reader.result);
      if (!confirm(save.lang === 'zh' ? '确认覆盖当前进度并导入该存档吗？' : 'Overwrite current progress with this save?')) return;
      if (!persistSave(sanitized)) {
        alert(save.lang === 'zh' ? '本地存储写入失败，当前存档未被修改。' : 'Storage write failed; current save was preserved.');
        return;
      }
      location.reload();
    } catch {
      alert(save.lang === 'zh' ? '存档文件格式无效，导入失败（当前进度已保留）。' : 'Invalid save JSON file (current progress preserved).');
    }
  };
  reader.readAsText(file);
});

// Result screen controls
function advanceBatchSeq() {
  if (batchSeqIdx < lastBatch.length - 1) {
    batchSeqIdx++;
    const item = lastBatch[batchSeqIdx];
    presentCard(item.char, 'batch-seq', true, item.isNew);
  } else {
    showBatchSummary(false);
  }
}

$('skipBatchBtn').addEventListener('click', () => {
  sfx.click();
  showBatchSummary(true);
});

$('resultBackBtn').addEventListener('click', () => {
  sfx.click();
  if (resultSource === 'binder') switchView('binder');
  else if (resultSource === 'batch-inspect' && lastBatch.length) showBatchSummary(false);
  else switchView('home');
});

$('favoriteButton').addEventListener('click', () => {
  if (!currentCard || !save.owned[currentCard.id] || $('favoriteButton').disabled) return;
  const rec = save.owned[currentCard.id];
  rec.fav = !rec.fav;
  if (rec.fav) sfx.fav(); else sfx.click();
  persistSave(save);
  const t = T();
  $('favoriteButton').classList.toggle('on', rec.fav);
  $('favoriteButton').innerHTML = `${rec.fav ? '★' : '☆'} <span id="favLabel">${rec.fav ? t.favOn : t.favAdd}</span>`;
  settleTrophies({ deferToast: false });
});

$('shareButton').addEventListener('click', () => {
  if (!currentCard || $('shareButton').disabled) return;
  sfx.click();
  exportCardPNG(currentCard, save.lang);
});

$('againButton').addEventListener('click', () => {
  if ($('againButton').disabled) return;
  sfx.click();
  if (resultSource === 'batch-seq') {
    advanceBatchSeq();
    return;
  }
  const plan = getNextPackPlan();
  switchView('home');
  if (plan.hasStock) {
    scheduleHomeAutoTear(plan.packId, 140);
  }
});

// Binder controls
$('allTab').addEventListener('click', () => { sfx.click(); binderTab = 'owned'; binderPage = 1; renderBinder(); });
$('favoritesTab').addEventListener('click', () => { sfx.click(); binderTab = 'fav'; binderPage = 1; renderBinder(); });
$('missingTab').addEventListener('click', () => {
  sfx.click();
  binderTab = 'missing';
  if (binderSort === 'new') binderSort = 'rank';
  binderPage = 1;
  renderBinder();
});
$('viewToggle').addEventListener('click', () => {
  sfx.click();
  binderMode = binderMode === 'grid' ? 'list' : 'grid';
  renderBinder();
});
$('binderSort').addEventListener('change', (e) => { sfx.click(); binderSort = e.target.value; binderPage = 1; renderBinder(); });
$('binderSearch').addEventListener('input', (e) => { binderQuery = e.target.value; binderPage = 1; renderBinder(); });

// ======================== BOOT ========================
updateSoundIcon();
setupPackInteraction();
refreshHeaderAndHome();

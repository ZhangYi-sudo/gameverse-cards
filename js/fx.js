// Visual FX: Cosmic Starfield, Celebration Particle System, 3D Card Tilt & PNG Card Export
import { RARITIES } from './engine.js';
import { renderPortrait } from './portrait.js';

export const TIER_PARTICLE_COLORS = [
  ['#e4dccd', '#ffffff', '#b4ad9f'],
  ['#6ea8ff', '#d6ebff', '#3b82f6', '#ffffff'],
  ['#c084fc', '#f0dcff', '#a855f7', '#ffffff'],
  ['#facc15', '#fff2b8', '#f59e0b', '#fbbf24', '#ffffff'],
  ['#ff6b9d', '#ffe7a3', '#56f0b0', '#7dd3fc', '#d8b4fe', '#ffffff'],
];

// ======================== STARFIELD SKY ========================
export function startSky(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0;
  let stars = [];
  let shoot = null;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(130, Math.max(55, Math.floor((w * h) / 11000)));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.5 + Math.random() * 1.4,
      a: 0.18 + Math.random() * 0.6,
      sp: 0.4 + Math.random() * 1.6,
      ph: Math.random() * Math.PI * 2,
      tint: Math.random() < 0.25 ? '#f6e6bd' : Math.random() < 0.2 ? '#c4b5fd' : '#ffffff',
    }));
  }

  resize();
  window.addEventListener('resize', resize);

  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const t = now / 1000;
    ctx.clearRect(0, 0, w, h);

    for (const s of stars) {
      const alpha = reduced ? s.a * 0.78 : s.a * (0.55 + 0.45 * Math.sin(t * s.sp + s.ph));
      ctx.globalAlpha = alpha;
      ctx.fillStyle = s.tint;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (reduced) {
      ctx.globalAlpha = 1;
      return;
    }

    // Occasional gentle shooting star
    if (!shoot && Math.random() < dt * 0.14) {
      shoot = {
        x: Math.random() * w * 0.8 + w * 0.1,
        y: Math.random() * h * 0.35,
        vx: (Math.random() > 0.5 ? 1 : -1) * (240 + Math.random() * 160),
        vy: 110 + Math.random() * 90,
        life: 0,
        maxLife: 0.75,
      };
    }
    if (shoot) {
      shoot.life += dt;
      shoot.x += shoot.vx * dt;
      shoot.y += shoot.vy * dt;
      const p = shoot.life / shoot.maxLife;
      const alpha = Math.sin(p * Math.PI) * 0.7;
      ctx.globalAlpha = Math.max(0, alpha);
      const grad = ctx.createLinearGradient(shoot.x, shoot.y, shoot.x - shoot.vx * 0.12, shoot.y - shoot.vy * 0.12);
      grad.addColorStop(0, '#fff9eb');
      grad.addColorStop(1, 'transparent');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(shoot.x, shoot.y);
      ctx.lineTo(shoot.x - shoot.vx * 0.12, shoot.y - shoot.vy * 0.12);
      ctx.stroke();
      if (shoot.life >= shoot.maxLife) shoot = null;
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

// ======================== PARTICLE BURST ENGINE ========================
export class ParticleFX {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this._timers = [];
    this._dirty = false;
    this.w = 0;
    this.h = 0;
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this._last = performance.now();
    this._loop = this._loop.bind(this);
    requestAnimationFrame(this._loop);
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    this.canvas.width = Math.round(this.w * dpr);
    this.canvas.height = Math.round(this.h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  cancelScheduled() {
    this._timers.forEach((id) => clearTimeout(id));
    this._timers = [];
  }

  clear() {
    this.cancelScheduled();
    this.particles.length = 0;
    this.ctx.clearRect(0, 0, this.w, this.h);
    this._dirty = false;
  }

  emit(x, y, count, opts = {}) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = opts.colors || TIER_PARTICLE_COLORS[3];
    const speedMin = opts.speedMin ?? 80;
    const speedMax = opts.speedMax ?? 340;
    const gravity = opts.gravity ?? 260;
    const lifeMin = opts.lifeMin ?? 0.55;
    const lifeMax = opts.lifeMax ?? 1.25;
    const sizeMin = opts.sizeMin ?? 2;
    const sizeMax = opts.sizeMax ?? 5.5;
    const baseAngle = opts.angle ?? -Math.PI / 2;
    const spread = opts.spread ?? Math.PI * 2;
    const shape = opts.shape || 'mix';

    for (let i = 0; i < count; i++) {
      const ang = baseAngle + (Math.random() - 0.5) * spread;
      const sp = speedMin + Math.random() * (speedMax - speedMin);
      this.particles.push({
        x: x + (Math.random() - 0.5) * (opts.jitter || 16),
        y: y + (Math.random() - 0.5) * (opts.jitter || 16),
        vx: Math.cos(ang) * sp,
        vy: Math.sin(ang) * sp,
        gravity,
        drag: opts.drag ?? 1.4,
        life: 0,
        maxLife: lifeMin + Math.random() * (lifeMax - lifeMin),
        size: sizeMin + Math.random() * (sizeMax - sizeMin),
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 10,
        shape: shape === 'mix' ? (Math.random() < 0.35 ? 'diamond' : Math.random() < 0.5 ? 'rect' : 'dot') : shape,
      });
    }
    this._dirty = true;
  }

  celebrateTier(tier, cx = this.w / 2, cy = this.h * 0.44) {
    this.cancelScheduled();
    const colors = TIER_PARTICLE_COLORS[tier] || TIER_PARTICLE_COLORS[0];
    const counts = [14, 28, 48, 86, 145];
    this.emit(cx, cy, counts[tier] || 20, {
      colors,
      speedMin: 90,
      speedMax: tier >= 3 ? 520 : 320,
      gravity: tier >= 3 ? 210 : 280,
      lifeMin: 0.65,
      lifeMax: tier >= 3 ? 1.85 : 1.1,
      sizeMin: 2.2,
      sizeMax: tier >= 3 ? 7 : 4.5,
      jitter: 40,
    });
    if (tier === 4) {
      const tid = setTimeout(() => {
        this.emit(cx - 80, cy - 40, 55, { colors, speedMax: 440, lifeMax: 1.7 });
        this.emit(cx + 80, cy - 40, 55, { colors, speedMax: 440, lifeMax: 1.7 });
      }, 280);
      this._timers.push(tid);
    }
  }

  _loop(now) {
    const dt = Math.min(0.05, (now - this._last) / 1000);
    this._last = now;
    if (this.particles.length || this._dirty) {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.w, this.h);
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          this.particles.splice(i, 1);
          continue;
        }
        const damp = Math.exp(-p.drag * dt);
        p.vx *= damp;
        p.vy = p.vy * damp + p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vrot * dt;

        const alpha = 1 - Math.pow(p.life / p.maxLife, 1.8);
        ctx.save();
        ctx.globalAlpha = Math.max(0, alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.shape === 'diamond') {
          const s = p.size;
          ctx.beginPath();
          ctx.moveTo(0, -s * 1.4);
          ctx.lineTo(s * 0.85, 0);
          ctx.lineTo(0, s * 1.4);
          ctx.lineTo(-s * 0.85, 0);
          ctx.closePath();
          ctx.fill();
        } else if (p.shape === 'rect') {
          ctx.fillRect(-p.size, -p.size * 0.55, p.size * 2, p.size * 1.1);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.75, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      if (!this.particles.length) this._dirty = false;
    }
    requestAnimationFrame(this._loop);
  }
}

// ======================== 3D CARD POINTER TILT (ONLY WHEN REVEALED & NOT SWIPING!) ========================
export function bindCardTilt(cardEl) {
  if (!cardEl) return;
  let active = false;

  const canTilt = () =>
    !cardEl.classList.contains('face-down') &&
    !cardEl.classList.contains('flipping') &&
    cardEl.dataset.swipeLocked !== '1';

  const reset = () => {
    active = false;
    cardEl.classList.remove('tilting');
    cardEl.style.setProperty('--rx', '0deg');
    cardEl.style.setProperty('--ry', '0deg');
    cardEl.style.setProperty('--mx', '50%');
  };

  const update = (clientX, clientY) => {
    if (!canTilt()) {
      if (active) reset();
      return;
    }
    const r = cardEl.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const nx = Math.max(-1, Math.min(1, ((clientX - r.left) / r.width) * 2 - 1));
    const ny = Math.max(-1, Math.min(1, ((clientY - r.top) / r.height) * 2 - 1));
    cardEl.style.setProperty('--rx', (-ny * 9).toFixed(2) + 'deg');
    cardEl.style.setProperty('--ry', (nx * 11).toFixed(2) + 'deg');
    cardEl.style.setProperty('--mx', (Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100))).toFixed(1) + '%');
  };

  cardEl.addEventListener('pointerenter', () => {
    if (!canTilt()) return;
    active = true;
    cardEl.classList.add('tilting');
  });
  cardEl.addEventListener('pointermove', (e) => {
    if (!canTilt()) {
      if (active) reset();
      return;
    }
    if (!active) {
      active = true;
      cardEl.classList.add('tilting');
    }
    update(e.clientX, e.clientY);
  });
  cardEl.addEventListener('pointerleave', reset);
  cardEl.addEventListener('pointercancel', reset);
}

// ======================== EXPORT CARD AS HIGH-RES PNG (DYNAMIC TEXT & PILL WRAPPING!) ========================
export function exportCardPNG(char, lang = 'zh') {
  const W = 720;
  const pad = 42;
  const cw = W - pad * 2;
  const cx = pad, cy = pad;
  const px = cx + 18, py = cy + 18, pw = cw - 36, ph = 320;
  const tierColors = ['#b4ad9f', '#6ea8ff', '#b78cff', '#f1c253', '#ff9fd4'];
  const rc = tierColors[char.tier] || '#b4ad9f';

  // Measure dynamic blocks on a scratch context first so nothing EVER overflows!
  const mCtx = document.createElement('canvas').getContext('2d');

  // 1. Meta lines
  const yearLabel = char.yearKnown ? String(char.year) : (lang === 'zh' ? '未知年份' : 'Unknown Year');
  const game = lang === 'zh' ? char.gameZh : char.gameEn;
  const role = lang === 'zh' ? char.roleZh : char.roleEn;
  const metaText = `${yearLabel} · ${game} · ${role}`;
  mCtx.font = '500 20px system-ui, "PingFang SC", sans-serif';
  const metaLines = measureWrapLines(mCtx, metaText, pw, 2);

  // 2. Quote lines
  const quote = '「' + (lang === 'zh' ? char.quoteZh : char.quoteEn) + '」';
  mCtx.font = 'italic 500 20px system-ui, "PingFang SC", sans-serif';
  const quoteLines = measureWrapLines(mCtx, quote, pw - 36, 4);
  const quoteBoxH = Math.max(88, 28 + quoteLines.length * 28);

  // 3. Flow-wrapped talent pill rows
  mCtx.font = '700 18px system-ui, "PingFang SC", sans-serif';
  const pills = (char.talents || []).map((t) => {
    const label = lang === 'zh' ? t[0] : t[1];
    const w = Math.min(pw, Math.max(118, Math.ceil(mCtx.measureText(label).width) + 40));
    return { label, tier: t[2], w };
  });
  const pillRows = [];
  let row = [], rowW = 0;
  for (const p of pills) {
    const gap = row.length ? 10 : 0;
    if (row.length && rowW + gap + p.w > pw) {
      pillRows.push({ items: row, totalW: rowW });
      row = [p];
      rowW = p.w;
    } else {
      row.push(p);
      rowW += gap + p.w;
    }
  }
  if (row.length) pillRows.push({ items: row, totalW: rowW });

  // Vertical layout coordinates
  const ny = py + ph + 54;
  const metaStartY = ny + 38;
  const qy = metaStartY + metaLines.length * 26 + 14;
  const rcy = qy + quoteBoxH + 178;
  const R = 114;
  const ty = rcy + R + 82;
  const pillsStartY = ty + 20;
  const pillsEndY = pillsStartY + Math.max(1, pillRows.length) * 56;
  const ch = (pillsEndY + 26) - cy;
  const H = cy + ch + 76;

  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');

  // Outer night background
  const bg = ctx.createRadialGradient(W / 2, 120, 40, W / 2, H / 2, H * 0.8);
  bg.addColorStop(0, '#232253');
  bg.addColorStop(0.55, '#12122b');
  bg.addColorStop(1, '#07070d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Card frame
  ctx.save();
  ctx.shadowColor = rc;
  ctx.shadowBlur = 32;
  ctx.fillStyle = '#f5eee1';
  ctx.beginPath();
  ctx.roundRect(cx, cy, cw, ch, 26);
  ctx.fill();
  ctx.restore();

  ctx.lineWidth = 6;
  ctx.strokeStyle = rc;
  ctx.beginPath();
  ctx.roundRect(cx + 3, cy + 3, cw - 6, ch - 6, 24);
  ctx.stroke();

  // Portrait area
  const pCanvas = document.createElement('canvas');
  pCanvas.width = 672;
  pCanvas.height = 352;
  renderPortrait(pCanvas, char, 0);

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, 16);
  ctx.clip();
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(pCanvas, px, py, pw, ph);
  ctx.restore();

  // Serial badge on portrait
  ctx.fillStyle = 'rgba(7,7,13,0.68)';
  ctx.beginPath();
  ctx.roundRect(px + pw - 150, py + 12, 138, 30, 15);
  ctx.fill();
  ctx.fillStyle = '#f6e6bd';
  ctx.font = '700 16px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(`#${String(char.rank).padStart(4, '0')}`, px + pw - 81, py + 32);

  // Rarity Pill + Clamped Name + Score
  const rKey = RARITIES[char.tier].key;
  ctx.fillStyle = rc;
  ctx.beginPath();
  ctx.roundRect(px, ny - 30, 74, 38, 10);
  ctx.fill();
  ctx.fillStyle = char.tier >= 3 ? '#2b1c40' : '#ffffff';
  ctx.font = '800 22px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(rKey, px + 37, ny - 4);

  // Score measured first so title never overlaps score!
  const scoreStr = String(char.score);
  ctx.fillStyle = '#96672c';
  ctx.font = '800 32px system-ui, sans-serif';
  ctx.textAlign = 'right';
  const scoreW = Math.ceil(ctx.measureText(scoreStr).width) + 16;
  ctx.fillText(scoreStr, px + pw, ny);

  const title = lang === 'zh' ? char.zh : char.en;
  const maxTitleW = pw - 88 - scoreW;
  let titleSize = 34;
  ctx.font = `800 ${titleSize}px system-ui, "PingFang SC", sans-serif`;
  while (titleSize > 20 && ctx.measureText(title).width > maxTitleW) {
    titleSize -= 2;
    ctx.font = `800 ${titleSize}px system-ui, "PingFang SC", sans-serif`;
  }
  ctx.fillStyle = '#221b25';
  ctx.textAlign = 'left';
  ctx.fillText(fitEllipsis(ctx, title, maxTitleW), px + 88, ny);

  // Wrapped Meta origin
  ctx.fillStyle = '#6d6272';
  ctx.font = '500 20px system-ui, "PingFang SC", sans-serif';
  ctx.textAlign = 'left';
  metaLines.forEach((line, i) => {
    ctx.fillText(line, px, metaStartY + i * 26);
  });

  // Quote box
  ctx.fillStyle = '#ece3d2';
  ctx.beginPath();
  ctx.roundRect(px, qy, pw, quoteBoxH, 14);
  ctx.fill();
  ctx.fillStyle = '#221b25';
  ctx.font = 'italic 500 20px system-ui, "PingFang SC", sans-serif';
  quoteLines.forEach((line, i) => {
    ctx.fillText(line, px + 18, qy + 34 + i * 28);
  });

  // 6-Axis Radar
  const rcx = W / 2;
  const dirs = [
    [0, -1], [0.866, -0.5], [0.866, 0.5], [0, 1], [-0.866, 0.5], [-0.866, -0.5]
  ];
  [0.25, 0.5, 0.75, 1].forEach((sc) => {
    ctx.strokeStyle = sc === 1 ? '#b8ab9a' : '#d8cebe';
    ctx.lineWidth = sc === 1 ? 2 : 1;
    ctx.beginPath();
    dirs.forEach(([dx, dy], i) => {
      const x = rcx + dx * R * sc, y = rcy + dy * R * sc;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.stroke();
  });
  ctx.fillStyle = rc + '44';
  ctx.strokeStyle = rc;
  ctx.lineWidth = 3;
  ctx.beginPath();
  char.attributes.forEach((a, i) => {
    const reach = Math.min(1.18, a.score / 110);
    const x = rcx + dirs[i][0] * R * reach;
    const y = rcy + dirs[i][1] * R * reach;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  char.attributes.forEach((a, i) => {
    const lx = rcx + dirs[i][0] * (R + 40);
    const ly = rcy + dirs[i][1] * (R + 30);
    ctx.fillStyle = '#4a404f';
    ctx.font = '700 17px system-ui, "PingFang SC", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${lang === 'zh' ? a.zh : a.en} ${a.score}`, lx, ly + 6);
  });

  // Flow-wrapped Talents
  ctx.fillStyle = '#7d7282';
  ctx.font = '700 18px system-ui, "PingFang SC", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(lang === 'zh' ? '— 招牌天赋 —' : '— SIGNATURE TALENTS —', W / 2, ty);

  pillRows.forEach((pr, rowIdx) => {
    let tx = px + (pw - pr.totalW) / 2;
    const pyRow = pillsStartY + rowIdx * 56;
    pr.items.forEach((p) => {
      ctx.fillStyle = tierColors[p.tier] || '#b4ad9f';
      ctx.beginPath();
      ctx.roundRect(tx, pyRow, p.w, 44, 22);
      ctx.fill();
      ctx.fillStyle = p.tier >= 3 ? '#2b1c40' : '#ffffff';
      ctx.font = '700 18px system-ui, "PingFang SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(fitEllipsis(ctx, p.label, p.w - 24), tx + p.w / 2, pyRow + 28);
      tx += p.w + 10;
    });
  });

  // Footer watermark
  ctx.fillStyle = '#dcbd84cc';
  ctx.font = '700 18px system-ui, "PingFang SC", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('GAMEVERSE CARDS · 游界万抽 · 2,600+ GAME SOULS', W / 2, H - 28);

  const link = document.createElement('a');
  link.download = `gameverse-${char.en.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
  link.href = c.toDataURL('image/png');
  link.click();
}

function fitEllipsis(ctx, text, maxW) {
  if (ctx.measureText(text).width <= maxW) return text;
  let s = text;
  while (s.length > 1 && ctx.measureText(s + '…').width > maxW) s = s.slice(0, -1);
  return s + '…';
}

function measureWrapLines(ctx, text, maxW, maxLines) {
  const lines = [];
  let line = '';
  const hasSpaces = /\s/.test(text);
  const tokens = hasSpaces ? text.split(/(\s+)/) : [...text];

  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    const test = line + tok;
    if (ctx.measureText(test).width > maxW && line.trim()) {
      lines.push(line.trimEnd());
      if (lines.length >= maxLines) {
        lines[maxLines - 1] = fitEllipsis(ctx, lines[maxLines - 1], maxW);
        return lines;
      }
      line = tok.trimStart();
    } else {
      line = test;
    }
  }
  if (line.trim()) {
    if (lines.length >= maxLines) {
      lines[maxLines - 1] = fitEllipsis(ctx, lines[maxLines - 1], maxW);
    } else {
      lines.push(fitEllipsis(ctx, line.trimEnd(), maxW));
    }
  }
  return lines.length ? lines : [''];
}

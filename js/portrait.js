// Museum-Grade Scenic Pixel-Art Portrait & Bespoke Iconic Character Renderer
// Internal crisp pixel stage: 168 x 88 (4x integer upscale to 672 x 352)
import { hashStr, mulberry32 } from './engine.js';
import { PACK_BITS } from './data.js';

const W = 168;
const H = 88;

const BAYER4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

function hexToRgb(hex) {
  const h = (hex || '#888888').replace('#', '');
  const v = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
}
function shade(hex, f) {
  const [r, g, b] = hexToRgb(hex);
  const cl = v => Math.max(0, Math.min(255, Math.round(v)));
  return `rgb(${cl(r * f)},${cl(g * f)},${cl(b * f)})`;
}
function mix(h1, h2, t) {
  const a = hexToRgb(h1), b = hexToRgb(h2);
  const c = i => Math.round(a[i] + (b[i] - a[i]) * t);
  return `rgb(${c(0)},${c(1)},${c(2)})`;
}

// Helper drawing primitives on pixel buffer
function makePen(ctx) {
  const px = (x, y, w, h, col) => {
    ctx.fillStyle = col;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };
  const circ = (cx, cy, r, col) => {
    ctx.fillStyle = col;
    const r2 = r * r;
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        if (dx * dx + dy * dy <= r2) ctx.fillRect(Math.round(cx + dx), Math.round(cy + dy), 1, 1);
      }
    }
  };
  const ell = (cx, cy, rx, ry, col) => {
    ctx.fillStyle = col;
    for (let dy = -ry; dy <= ry; dy++) {
      for (let dx = -rx; dx <= rx; dx++) {
        if ((dx * dx) / (rx * rx) + (dy * dy) / (ry * ry) <= 1) {
          ctx.fillRect(Math.round(cx + dx), Math.round(cy + dy), 1, 1);
        }
      }
    }
  };
  const line = (x0, y0, x1, y1, w, col) => {
    ctx.fillStyle = col;
    const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      ctx.fillRect(Math.round(x0 + (x1 - x0) * t), Math.round(y0 + (y1 - y0) * t), w, w);
    }
  };
  return { px, circ, ell, line };
}

// ======================== SCENIC WORLD BACKDROPS ========================
function drawScene(ctx, pen, char, rng, frame) {
  const { px, circ, ell } = pen;
  const pal = char.pal || ['#f4cfa8', '#3b2314', '#2563eb', '#facc15', '#1e3a8a', '#0f172a', '#fbbf24'];
  const [, , , accent, bgTop, bgBot, weapon] = pal;
  const tier = char.tier || 0;
  const arch = char.arch || 'hero';
  const id = char.id;

  // 1. Ordered Bayer-dithered sky gradient
  const cTop = hexToRgb(bgTop), cBot = hexToRgb(bgBot);
  const cMid = [0, 1, 2].map(i => Math.round((cTop[i] + cBot[i]) * 0.54));
  const sTop = `rgb(${cTop})`, sMid = `rgb(${cMid})`, sBot = `rgb(${cBot})`;
  for (let y = 0; y < H; y++) {
    const t = y / (H - 1);
    for (let x = 0; x < W; x++) {
      const b = BAYER4[y & 3][x & 3] / 16;
      ctx.fillStyle = t < 0.5 ? ((t * 2) > b ? sMid : sTop) : (((t - 0.5) * 2) > b ? sBot : sMid);
      ctx.fillRect(x, y, 1, 1);
    }
  }

  // 2. Rarity celestial sunbeams / aurora behind world
  if (tier >= 3) {
    const prism = ['#ff6b9d', '#ffe7a3', '#56f0b0', '#7dd3fc', '#d8b4fe'];
    const rays = tier === 4 ? 14 : 8;
    for (let i = 0; i < rays; i++) {
      const ang = (i / rays) * Math.PI * 2 + (frame ? 0.04 : 0);
      const col = tier === 4 ? prism[i % prism.length] + '33' : '#fde04726';
      for (let r = 10; r < 82; r += 2) {
        px(84 + Math.cos(ang) * r, 40 + Math.sin(ang) * r * 0.6, 2, 2, col);
      }
    }
  }

  // 3. Twinkling sky stars
  const starN = tier >= 3 ? 34 : 18;
  for (let i = 0; i < starN; i++) {
    const sx = Math.floor(rng() * W);
    const sy = Math.floor(rng() * 52);
    const tw = ((i + frame) % 3 === 0);
    px(sx, sy, 1, 1, tw ? '#ffffffdd' : '#ffffff55');
    if (tw && tier >= 2 && i % 2 === 0) {
      px(sx - 1, sy, 3, 1, '#ffffff38');
      px(sx, sy - 1, 1, 3, '#ffffff38');
    }
  }

  // 4. Bespoke / World-specific Scenic Architecture
  const sil1 = shade(bgBot, 0.72);
  const sil2 = shade(bgBot, 0.48);
  const groundY = 74;

  if (id === 'Q1054289') {
    // Pac-Man Neon Arcade Maze
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 2;
    ctx.strokeRect(6, 8, W - 12, H - 16);
    px(18, 18, 36, 12, '#1d4ed8'); px(20, 20, 32, 8, bgBot);
    px(114, 18, 36, 12, '#1d4ed8'); px(116, 20, 32, 8, bgBot);
    px(18, 56, 32, 12, '#1d4ed8'); px(20, 58, 28, 8, bgBot);
    px(118, 56, 32, 12, '#1d4ed8'); px(120, 58, 28, 8, bgBot);
    // Maze dots
    for (let x = 22; x <= 146; x += 12) {
      if (Math.abs(x - 84) > 22) px(x, 44, 3, 3, '#fef08a');
    }
    // Blinky (red ghost) & Inky (cyan ghost) in background
    const drawGhost = (gx, gy, col) => {
      px(gx, gy + 2, 10, 9, col); px(gx + 2, gy, 6, 3, col);
      px(gx + 2, gy + 3, 2, 3, '#fff'); px(gx + 6, gy + 3, 2, 3, '#fff');
      px(gx + 2, gy + 4, 1, 2, '#1e3a8a'); px(gx + 6, gy + 4, 1, 2, '#1e3a8a');
    };
    drawGhost(24, 38 + (frame ? -1 : 0), '#ef4444');
    drawGhost(134, 38 + (frame ? 1 : 0), '#38bdf8');
    return;
  }

  if (id === 'Q12379' || id === 'Q12382') {
    // Mushroom Kingdom: drifting clouds, green hills, brick blocks, green pipe!
    px(16, 12, 22, 6, '#ffffffcc'); px(20, 9, 14, 4, '#ffffffdd');
    px(126, 16, 24, 6, '#ffffffbb'); px(131, 13, 14, 4, '#ffffffcc');
    // Question block floating left
    px(22, 32, 12, 12, '#92400e'); px(23, 33, 10, 10, '#facc15');
    px(26, 35, 4, 2, '#fff'); px(28, 37, 2, 2, '#fff'); px(27, 40, 2, 2, '#fff');
    // Green Pipe on right
    px(130, 52, 22, 6, '#15803d'); px(132, 53, 5, 4, '#4ade80');
    px(132, 58, 18, 18, '#166534'); px(134, 58, 4, 18, '#22c55e');
    // Brick ground
    px(0, groundY, W, H - groundY, '#b45309');
    px(0, groundY, W, 2, '#f59e0b');
    for (let x = 0; x < W; x += 12) {
      px(x, groundY, 1, H - groundY, '#78350f');
      px(x + 6, groundY + 7, 1, 7, '#78350f');
    }
    px(0, groundY + 7, W, 1, '#78350f');
    return;
  }

  if (id === 'Q840319') {
    // Master Chief: Halo Ring arcing across deep space sky!
    for (let x = 10; x < W - 10; x++) {
      const y = 62 - Math.sin(((x - 10) / (W - 20)) * Math.PI) * 50;
      px(x, y, 2, 4, '#38bdf866');
      px(x, y + 1, 2, 2, '#bae6fd99');
    }
  } else if (id === 'Q19960506' || id === 'Q22908670') {
    // Minecraft Voxel Sun & Blocky Clouds & Grass Blocks
    px(132, 10, 14, 14, '#fef08a'); px(134, 12, 10, 10, '#ffffff');
    px(14, 14, 30, 6, '#ffffffcc'); px(94, 20, 26, 5, '#ffffffaa');
    px(0, groundY, W, 4, '#22c55e'); px(0, groundY + 4, W, H - groundY - 4, '#78350f');
    for (let x = 0; x < W; x += 8) px(x, groundY + 3, 4, 2, '#16a34a');
    return;
  } else if (id === 'Q211827') {
    // Sonic Green Hill checkered ground + golden rings!
    circ(28, 38 + (frame ? -1 : 0), 5, '#facc15'); circ(28, 38 + (frame ? -1 : 0), 3, bgTop);
    circ(138, 36 + (frame ? 1 : 0), 5, '#facc15'); circ(138, 36 + (frame ? 1 : 0), 3, bgTop);
    px(0, groundY, W, 3, '#22c55e');
    for (let y = groundY + 3; y < H; y += 5) {
      for (let x = 0; x < W; x += 6) {
        px(x, y, 6, 5, ((x / 6 + (y - groundY) / 5) % 2 === 0) ? '#92400e' : '#b45309');
      }
    }
    return;
  }

  // Regional / Archetype Landscapes
  const isCN = (char.packMask & PACK_BITS.cn) !== 0;
  if (isCN) {
    // Eastern Misty Ink Peaks + Pagoda silhouette + Moon
    circ(132, 22, 11, '#fef3c7aa');
    for (let x = 0; x < W; x++) {
      const h1 = 22 + Math.round(Math.sin(x * 0.045) * 14 + Math.cos(x * 0.11) * 7);
      const h2 = 12 + Math.round(Math.cos(x * 0.07 + 1) * 6);
      px(x, groundY - h1, 1, h1, sil1);
      px(x, groundY - h2, 1, h2, sil2);
    }
    // Distant pagoda spire left
    px(22, 46, 12, 2, sil2); px(24, 42, 8, 4, sil2); px(26, 39, 4, 3, sil2); px(27, 36, 2, 3, accent);
  } else if (arch === 'mecha' || arch === 'gunner') {
    // Cyber City Skyline with neon windows
    for (let bx = 2; bx < W; bx += 11 + Math.floor(rng() * 8)) {
      const bw = 8 + Math.floor(rng() * 8);
      const bh = 18 + Math.floor(rng() * 34);
      px(bx, groundY - bh, bw, bh, sil2);
      px(bx, groundY - bh, bw, 1, accent + '66');
      for (let wy = groundY - bh + 3; wy < groundY - 3; wy += 4) {
        for (let wx = bx + 2; wx < bx + bw - 2; wx += 3) {
          if (rng() > 0.55) px(wx, wy, 1, 2, accent + '99');
        }
      }
    }
  } else if (arch === 'boss' || arch === 'souls') {
    // Eclipse & Jagged Volcanic Spires + Rising Embers
    circ(84, 28, 16, '#f97316aa');
    circ(84, 28, 14, '#09090b');
    for (let x = 0; x < W; x++) {
      const h = 10 + Math.abs(((x * 7) % 28) - 14) + Math.round(Math.sin(x * 0.06) * 8);
      px(x, groundY - h, 1, h, sil2);
    }
    for (let i = 0; i < 12; i++) {
      const ex = Math.floor(rng() * W);
      const ey = (Math.floor(rng() * 70) - frame * 3 + 70) % 70;
      px(ex, ey, 1, 1, i % 2 ? '#f97316cc' : '#fde047cc');
    }
  } else if (arch === 'pixel') {
    // Synthwave / Arcade Horizon Grid
    circ(84, 38, 16, '#f472b666');
    for (let y = 26; y < 52; y += 4) px(66, y, 36, 1, bgBot);
    for (let y = groundY; y < H; y += 3) px(0, y, W, 1, accent + '66');
    for (let x = 4; x < W; x += 14) px(x, groundY, 1, H - groundY, accent + '44');
    return;
  } else if (arch === 'mage') {
    // Celestial Arcane Circle & Floating Crystals
    for (let a = 0; a < 64; a++) {
      const ang = (a / 64) * Math.PI * 2;
      px(84 + Math.cos(ang) * 28, 42 + Math.sin(ang) * 28, 1, 1, accent + '88');
      if (a % 8 === 0) px(84 + Math.cos(ang) * 22, 42 + Math.sin(ang) * 22, 2, 2, weapon + 'cc');
    }
    for (let x = 0; x < W; x++) {
      const h = 10 + Math.round(Math.sin(x * 0.05) * 6);
      px(x, groundY - h, 1, h, sil2);
    }
  } else if (arch === 'cowboy') {
    // Blazing Western Sunset & Mesa Cliffs
    circ(122, 42, 16, '#fb923c99');
    px(10, 50, 32, 24, sil2); px(16, 44, 20, 6, sil2);
    px(124, 54, 34, 20, sil2); px(132, 48, 18, 6, sil2);
  } else {
    // Classic Fantasy Plains / Distant Castle / Moon
    circ(134, 20, 9, '#fef3c799');
    for (let x = 0; x < W; x++) {
      const h1 = 16 + Math.round(Math.sin(x * 0.04 + 0.8) * 9);
      const h2 = 8 + Math.round(Math.cos(x * 0.08) * 5);
      px(x, groundY - h1, 1, h1, sil1);
      px(x, groundY - h2, 1, h2, sil2);
    }
    // Distant castle silhouette
    px(20, 48, 14, 18, sil1); px(22, 42, 3, 6, sil1); px(29, 44, 3, 4, sil1);
  }

  // Ground Plane + Soft Shadow Ellipse under Character
  px(0, groundY, W, H - groundY, shade(bgBot, 0.42));
  px(0, groundY, W, 1, accent + '44');
  ell(84, groundY + 4, 24, 4, '#05040a99');
}

// ======================== BESPOKE ICONIC CHARACTER SPRITES ========================
function drawBespoke(pen, char, frame) {
  const { px, circ, ell, line } = pen;
  const cx = 84;
  const bob = frame ? -1 : 0;
  const by = 76 + bob; // feet baseline
  const O = '#110d18'; // crisp 1px contour outline

  switch (char.id) {
    case 'Q12379': // MARIO
    case 'Q12382': { // LUIGI
      const isLuigi = char.id === 'Q12382';
      const shirt = isLuigi ? '#16a34a' : '#dc2626';
      const shirtHi = isLuigi ? '#4ade80' : '#f87171';
      const hOff = isLuigi ? -3 : 0;
      // Shoes
      px(cx - 11, by - 5, 9, 5, '#5c2e0e'); px(cx + 2, by - 5, 9, 5, '#5c2e0e');
      // Blue Overalls & legs
      px(cx - 10, by - 25 + hOff, 20, 21, '#1d4ed8');
      px(cx - 2, by - 12, 4, 8, O);
      // Shirt & raised hero fist!
      px(cx - 14, by - 31 + hOff, 28, 11, shirt);
      px(cx - 12, by - 31 + hOff, 8, 3, shirtHi);
      // Raised right arm + white glove
      px(cx + 10, by - 46 + hOff, 6, 16, shirt);
      px(cx + 9, by - 51 + hOff, 8, 7, '#f8fafc');
      // Left white glove
      px(cx - 17, by - 24 + hOff, 6, 6, '#f8fafc');
      // Overall straps + gold buttons
      px(cx - 7, by - 30 + hOff, 4, 12, '#2563eb'); px(cx + 3, by - 30 + hOff, 4, 12, '#2563eb');
      px(cx - 6, by - 22 + hOff, 3, 3, '#facc15'); px(cx + 3, by - 22 + hOff, 3, 3, '#facc15');
      // Head
      px(cx - 10, by - 49 + hOff, 20, 18, '#f4c7a1');
      px(cx - 11, by - 44 + hOff, 4, 7, '#4a2c18'); // sideburn
      // Eyes & Big Nose & Mustache!
      px(cx - 4, by - 44 + hOff, 3, 5, '#111827'); px(cx - 4, by - 44 + hOff, 1, 2, '#fff');
      px(cx + 3, by - 44 + hOff, 3, 5, '#111827'); px(cx + 3, by - 44 + hOff, 1, 2, '#fff');
      px(cx - 1, by - 40 + hOff, 8, 5, '#eab38c'); // iconic nose
      px(cx - 5, by - 36 + hOff, 14, 4, '#29180d'); // mustache!
      // Iconic Cap with white M/L emblem
      px(cx - 11, by - 56 + hOff, 22, 9, shirt);
      px(cx - 10, by - 56 + hOff, 14, 3, shirtHi);
      px(cx - 8, by - 49 + hOff, 23, 3, shade(shirt, 0.72)); // cap brim
      px(cx - 3, by - 54 + hOff, 6, 5, '#ffffff');
      px(cx - 1, by - 53 + hOff, 2, 3, shirt);
      return true;
    }

    case 'Q568557': { // LINK
      // Boots & tunic
      px(cx - 9, by - 7, 7, 7, '#78350f'); px(cx + 2, by - 7, 7, 7, '#78350f');
      px(cx - 8, by - 16, 16, 10, '#f5eee1');
      px(cx - 11, by - 34, 22, 22, '#16a34a');
      px(cx - 10, by - 33, 8, 5, '#4ade80');
      px(cx - 11, by - 20, 22, 3, '#78350f'); px(cx - 2, by - 20, 4, 3, '#facc15'); // belt
      // Iconic Hylian Shield on left arm
      px(cx - 21, by - 33, 12, 16, '#1d4ed8');
      px(cx - 22, by - 34, 14, 2, '#cbd5e1'); px(cx - 21, by - 17, 12, 2, '#cbd5e1');
      px(cx - 18, by - 30, 6, 4, '#facc15'); // Triforce crest
      px(cx - 17, by - 24, 4, 5, '#dc2626'); // crimson bird
      // Master Sword raised on right!
      px(cx + 12, by - 31, 5, 5, '#f4c7a1');
      px(cx + 10, by - 35, 11, 3, '#2563eb'); // winged crossguard
      px(cx + 14, by - 64, 4, 30, '#cbd5e1');
      px(cx + 15, by - 64, 2, 28, '#e0f2fe');
      px(cx + 15, by - 66, 2, 3, '#7dd3fc');
      // Head, blonde bangs, pointed elf ears, green Hero Cap
      px(cx - 9, by - 50, 18, 16, '#f5cfa8');
      px(cx - 12, by - 44, 3, 3, '#f5cfa8'); px(cx + 9, by - 44, 3, 3, '#f5cfa8'); // elf ears
      px(cx - 5, by - 44, 3, 4, '#1e3a8a'); px(cx + 3, by - 44, 3, 4, '#1e3a8a');
      px(cx - 5, by - 44, 1, 1, '#fff'); px(cx + 3, by - 44, 1, 1, '#fff');
      px(cx - 10, by - 52, 20, 6, '#facc15'); // golden bangs
      px(cx - 11, by - 58, 22, 7, '#16a34a'); // Hero cap
      px(cx - 18, by - 55, 9, 6, '#15803d'); // trailing cap tail
      return true;
    }

    case 'Q9351': { // PIKACHU
      // Jagged lightning tail on right!
      px(cx + 12, by - 16, 7, 5, '#92400e');
      px(cx + 16, by - 26, 7, 12, '#facc15');
      px(cx + 21, by - 38, 10, 14, '#fde047');
      // Electric sparks
      if (frame) {
        px(cx - 24, by - 34, 4, 2, '#fef08a'); px(cx + 28, by - 44, 4, 2, '#fef08a');
      } else {
        px(cx - 22, by - 26, 3, 3, '#fde047'); px(cx + 30, by - 28, 3, 3, '#fde047');
      }
      // Feet & plump yellow body
      px(cx - 12, by - 5, 8, 5, '#eab308'); px(cx + 4, by - 5, 8, 5, '#eab308');
      ell(cx, by - 20, 15, 16, '#facc15');
      ell(cx - 3, by - 24, 9, 10, '#fde047');
      // Cute arms
      px(cx - 16, by - 25, 6, 8, '#eab308'); px(cx + 10, by - 25, 6, 8, '#eab308');
      // Round head
      ell(cx, by - 40, 14, 12, '#facc15');
      ell(cx - 3, by - 43, 8, 6, '#fde047');
      // Iconic long black-tipped ears!
      line(cx - 8, by - 49, cx - 18, by - 64, 5, '#facc15');
      line(cx - 15, by - 60, cx - 19, by - 65, 5, '#18181b');
      line(cx + 8, by - 49, cx + 19, by - 61, 5, '#facc15');
      line(cx + 16, by - 58, cx + 20, by - 62, 5, '#18181b');
      // Big sparkly eyes + Bright Red Cheeks + smile
      circ(cx - 6, by - 41, 2.5, '#111827'); px(cx - 7, by - 42, 2, 2, '#fff');
      circ(cx + 6, by - 41, 2.5, '#111827'); px(cx + 5, by - 42, 2, 2, '#fff');
      circ(cx - 10, by - 36, 3, '#ef4444');
      circ(cx + 10, by - 36, 3, '#ef4444');
      px(cx - 1, by - 38, 2, 1, '#111827');
      px(cx - 3, by - 35, 6, 2, '#b91c1c');
      return true;
    }

    case 'Q211827': { // SONIC
      // Red speed shoes with white strap
      px(cx - 14, by - 7, 12, 7, '#dc2626'); px(cx - 11, by - 5, 6, 2, '#fff');
      px(cx + 2, by - 7, 13, 7, '#dc2626'); px(cx + 5, by - 5, 6, 2, '#fff');
      // Blue legs & torso with peach belly
      px(cx - 8, by - 17, 5, 10, '#2563eb'); px(cx + 3, by - 17, 5, 10, '#2563eb');
      ell(cx, by - 25, 10, 10, '#2563eb');
      ell(cx + 1, by - 25, 6, 7, '#f3c69f');
      // White gloves
      px(cx - 17, by - 28, 7, 7, '#ffffff'); px(cx + 11, by - 28, 7, 7, '#ffffff');
      // Iconic Swept-back Blue Quills!
      line(cx - 4, by - 44, cx - 22, by - 50, 7, '#1d4ed8');
      line(cx - 5, by - 39, cx - 23, by - 41, 7, '#2563eb');
      line(cx - 4, by - 35, cx - 20, by - 32, 6, '#1d4ed8');
      // Head + ears
      circ(cx + 1, by - 42, 12, '#2563eb');
      px(cx - 6, by - 56, 5, 6, '#1d4ed8'); px(cx + 4, by - 56, 5, 6, '#2563eb');
      // Connected white eye mask + emerald irises + peach muzzle
      px(cx - 4, by - 47, 13, 8, '#ffffff');
      px(cx - 1, by - 45, 3, 5, '#16a34a'); px(cx + 5, by - 45, 3, 5, '#16a34a');
      px(cx, by - 44, 1, 2, '#111827'); px(cx + 6, by - 44, 1, 2, '#111827');
      ell(cx + 3, by - 37, 9, 4, '#f3c69f');
      px(cx + 10, by - 40, 4, 2, '#111827'); // nose
      return true;
    }

    case 'Q1054289': { // PAC-MAN
      const pcx = 84, pcy = 44, r = 21;
      const mouthAngle = frame ? 0.22 : 0.62;
      for (let dy = -r; dy <= r; dy++) {
        for (let dx = -r; dx <= r; dx++) {
          const d = dx * dx + dy * dy;
          if (d <= r * r) {
            const ang = Math.atan2(dy, dx);
            if (Math.abs(ang) > mouthAngle) {
              const col = (dx < -4 && dy < -4) ? '#fef08a' : (dy > 9 ? '#eab308' : '#facc15');
              px(pcx + dx, pcy + dy, 1, 1, col);
            }
          }
        }
      }
      // Classic eye
      px(pcx + 1, pcy - 12, 4, 5, '#111827');
      px(pcx + 2, pcy - 11, 1, 1, '#fff');
      // Glowing power pellet right in front of mouth!
      circ(pcx + 26, pcy, frame ? 4 : 3, '#fef08a');
      return true;
    }

    case 'Q494494': { // CLOUD STRIFE
      // HUGE Iconic Buster Sword diagonally across back!
      line(cx - 18, by - 14, cx + 24, by - 64, 9, '#94a3b8');
      line(cx - 17, by - 15, cx + 23, by - 63, 4, '#e2e8f0');
      // Two glowing Materia slots in Buster Sword!
      circ(cx + 6, by - 43, 2, '#22c55e');
      circ(cx + 12, by - 49, 2, '#38bdf8');
      // Boots & dark SOLDIER outfit
      px(cx - 9, by - 9, 7, 9, '#18181b'); px(cx + 2, by - 9, 7, 9, '#18181b');
      px(cx - 10, by - 36, 20, 28, '#1e293b');
      // Single spiked metallic left shoulder pauldron!
      px(cx - 16, by - 38, 10, 9, '#475569'); px(cx - 15, by - 37, 8, 2, '#cbd5e1');
      // Arms
      px(cx + 10, by - 34, 5, 15, '#f3d2b8');
      px(cx - 14, by - 30, 5, 13, '#f3d2b8');
      // Head + Mako-glow cyan eyes
      px(cx - 8, by - 51, 16, 15, '#f3d2b8');
      px(cx - 5, by - 45, 3, 3, '#38bdf8'); px(cx + 3, by - 45, 3, 3, '#38bdf8');
      // Unmistakable Spiky Blond Chocobo Hair!
      px(cx - 10, by - 56, 20, 8, '#facc15');
      line(cx - 8, by - 55, cx - 18, by - 63, 4, '#facc15');
      line(cx - 2, by - 56, cx - 6, by - 67, 5, '#fde047');
      line(cx + 4, by - 56, cx + 14, by - 66, 5, '#facc15');
      line(cx + 8, by - 52, cx + 18, by - 57, 4, '#eab308');
      return true;
    }

    case 'Q1047471': { // KRATOS
      // Twin Blazing Blades of Chaos chained on both sides!
      line(cx - 26, by - 16, cx - 16, by - 36, 4, '#f97316');
      line(cx - 25, by - 18, cx - 17, by - 34, 2, '#fef08a');
      line(cx + 26, by - 16, cx + 16, by - 36, 4, '#f97316');
      line(cx + 25, by - 18, cx + 17, by - 34, 2, '#fef08a');
      // Spartan skirt & armor belt
      px(cx - 10, by - 12, 7, 12, '#78350f'); px(cx + 3, by - 12, 7, 12, '#78350f');
      px(cx - 12, by - 24, 24, 14, '#7f1d1d');
      px(cx - 12, by - 26, 24, 4, '#d97706');
      // Muscular Ash-White Torso + Iconic Crimson Spartan Tattoo!
      px(cx - 14, by - 42, 28, 17, '#e5e7eb');
      px(cx - 13, by - 42, 7, 16, '#b91c1c'); // red shoulder tattoo!
      px(cx + 6, by - 43, 10, 9, '#78350f'); // leather shoulder strap
      // Powerful arms with chained bracers
      px(cx - 20, by - 40, 6, 17, '#e5e7eb'); px(cx - 20, by - 28, 6, 6, '#92400e');
      px(cx + 14, by - 40, 6, 17, '#e5e7eb'); px(cx + 14, by - 28, 6, 6, '#92400e');
      // Bald Ash-White Head + Red Eye Stripe + Thick Norse Beard!
      px(cx - 9, by - 58, 18, 16, '#e5e7eb');
      px(cx - 7, by - 58, 4, 12, '#dc2626'); // iconic eye stripe
      px(cx - 5, by - 52, 3, 2, '#111827'); px(cx + 3, by - 52, 3, 2, '#111827');
      px(cx - 9, by - 47, 18, 7, '#292524'); // beard
      px(cx - 6, by - 41, 12, 4, '#1c1917');
      return true;
    }

    case 'Q840319': { // MASTER CHIEF
      // Heavy Olive Mjolnir Armor
      px(cx - 11, by - 14, 9, 14, '#365314'); px(cx + 2, by - 14, 9, 14, '#365314');
      px(cx - 14, by - 41, 28, 28, '#3f6212');
      px(cx - 12, by - 39, 24, 14, '#4d7c0f'); // chest plate
      px(cx - 8, by - 32, 16, 4, '#18181b'); // abdomen undersuit
      // Heavy Pauldrons + Assault Rifle
      px(cx - 21, by - 41, 9, 12, '#4d7c0f');
      px(cx + 12, by - 41, 9, 12, '#4d7c0f');
      px(cx + 8, by - 26, 20, 6, '#1e293b'); px(cx + 12, by - 28, 12, 2, '#38bdf8');
      // Iconic Spartan Helmet + Reflective Gold Visor!
      px(cx - 10, by - 58, 20, 17, '#3f6212');
      px(cx - 9, by - 59, 18, 4, '#65a30d');
      px(cx - 8, by - 53, 16, 8, '#f59e0b'); // GOLD VISOR
      px(cx - 6, by - 52, 10, 3, '#fef08a'); // visor specular glare
      px(cx - 5, by - 44, 10, 3, '#18181b'); // chin respirator
      return true;
    }

    case 'Q19960506': { // STEVE (MINECRAFT)
      // Blocky Indigo Pants + Shoes
      px(cx - 9, by - 6, 9, 6, '#57534e'); px(cx, by - 6, 9, 6, '#57534e');
      px(cx - 9, by - 24, 18, 18, '#3730a3'); px(cx - 1, by - 22, 2, 16, '#1e1b4b');
      // Cyan Tunic
      px(cx - 9, by - 42, 18, 18, '#06b6d4');
      // Blocky Arms
      px(cx - 16, by - 42, 7, 18, '#c68b59'); px(cx - 16, by - 42, 7, 7, '#06b6d4');
      px(cx + 9, by - 42, 7, 18, '#c68b59'); px(cx + 9, by - 42, 7, 7, '#06b6d4');
      // Iconic Pixelated Diamond Sword!
      line(cx + 14, by - 28, cx + 30, by - 46, 4, '#22d3ee');
      line(cx + 15, by - 29, cx + 29, by - 45, 2, '#a5f3fc');
      px(cx + 12, by - 28, 6, 4, '#78350f');
      // True Voxel Square Head!
      px(cx - 10, by - 62, 20, 20, '#c68b59');
      px(cx - 10, by - 62, 20, 6, '#3d2616'); // blocky hair
      px(cx - 10, by - 56, 3, 3, '#3d2616'); px(cx + 7, by - 56, 3, 3, '#3d2616');
      // Classic Steve Eyes (white + indigo iris) + beard smile
      px(cx - 7, by - 52, 5, 3, '#ffffff'); px(cx - 4, by - 52, 2, 3, '#312e81');
      px(cx + 2, by - 52, 5, 3, '#ffffff'); px(cx + 2, by - 52, 2, 3, '#312e81');
      px(cx - 3, by - 48, 6, 3, '#8d5524'); // nose
      px(cx - 5, by - 45, 10, 3, '#4a2c18'); // smile/beard
      return true;
    }

    case 'Q22908670': { // CREEPER
      // Four blocky feet + tall green voxel body + iconic Creeper face!
      px(cx - 14, by - 12, 10, 12, '#16a34a'); px(cx + 4, by - 12, 10, 12, '#16a34a');
      px(cx - 10, by - 40, 20, 30, '#22c55e');
      px(cx - 12, by - 62, 24, 24, '#22c55e');
      // Pixel camo speckles
      px(cx - 10, by - 60, 4, 4, '#4ade80'); px(cx + 6, by - 46, 4, 4, '#15803d');
      px(cx - 8, by - 32, 4, 5, '#4ade80'); px(cx + 4, by - 20, 5, 4, '#15803d');
      // Unmistakable Black Creeper Face!
      px(cx - 8, by - 56, 5, 5, '#111827'); px(cx + 3, by - 56, 5, 5, '#111827');
      px(cx - 3, by - 51, 6, 7, '#111827');
      px(cx - 6, by - 48, 3, 8, '#111827'); px(cx + 3, by - 48, 3, 8, '#111827');
      return true;
    }

    case 'Q22908660': { // SANS
      // Pink slippers!
      px(cx - 11, by - 5, 9, 5, '#f9a8d4'); px(cx + 2, by - 5, 9, 5, '#f9a8d4');
      // Black basketball shorts with white stripe
      px(cx - 10, by - 18, 20, 13, '#18181b'); px(cx - 10, by - 18, 2, 12, '#f8fafc'); px(cx + 8, by - 18, 2, 12, '#f8fafc');
      // Blue unzipped Hoodie + white tee + fluffy hood collar
      px(cx - 14, by - 39, 28, 22, '#2563eb');
      px(cx - 5, by - 38, 10, 20, '#f8fafc');
      px(cx - 12, by - 42, 24, 5, '#cbd5e1');
      // Round Skeleton Skull Head
      ell(cx, by - 51, 12, 10, '#ffffff');
      px(cx - 9, by - 46, 18, 6, '#ffffff');
      // Left dark eye socket, RIGHT GLOWING CYAN EYE!!
      circ(cx - 5, by - 52, 3, '#09090b');
      circ(cx + 5, by - 52, 3, '#09090b');
      circ(cx + 5, by - 52, frame ? 3 : 2, '#38bdf8');
      px(cx + 5, by - 52, 1, 1, '#ffffff');
      if (frame) { line(cx + 7, by - 53, cx + 16, by - 58, 2, '#38bdf8aa'); }
      // Wide skeleton grin!
      px(cx - 1, by - 48, 2, 2, '#09090b');
      px(cx - 7, by - 44, 14, 3, '#09090b');
      px(cx - 5, by - 44, 2, 3, '#ffffff'); px(cx - 1, by - 44, 2, 3, '#ffffff'); px(cx + 3, by - 44, 2, 3, '#ffffff');
      return true;
    }

    case 'Q162506': { // KIRBY
      // Glowing Golden Warp Star underneath!
      const sy = by - 11;
      px(cx - 22, sy - 2, 44, 5, '#facc15');
      px(cx - 14, sy - 6, 28, 12, '#fde047');
      px(cx - 6, sy - 11, 12, 20, '#fef08a');
      // Cute Red Shoes
      ell(cx - 10, by - 18, 7, 4, '#e11d48');
      ell(cx + 10, by - 18, 7, 4, '#e11d48');
      // Plump Pink Sphere Body + Raised Stubby Arms
      circ(cx - 16, by - 36 + (frame ? -1 : 0), 5, '#f9a8d4');
      circ(cx + 16, by - 36 + (frame ? -1 : 0), 5, '#f9a8d4');
      circ(cx, by - 34, 16, '#f9a8d4');
      circ(cx - 4, by - 39, 9, '#fbcfe8');
      // Big oval kawaii Kirby eyes + rosy cheeks + tiny open smile
      px(cx - 6, by - 41, 4, 8, '#111827'); px(cx - 5, by - 40, 2, 3, '#fff'); px(cx - 5, by - 35, 2, 2, '#2563eb');
      px(cx + 2, by - 41, 4, 8, '#111827'); px(cx + 3, by - 40, 2, 3, '#fff'); px(cx + 3, by - 35, 2, 2, '#2563eb');
      px(cx - 11, by - 33, 4, 2, '#fb7185'); px(cx + 7, by - 33, 4, 2, '#fb7185');
      px(cx - 2, by - 32, 4, 3, '#be123c');
      return true;
    }

    case 'Q494499': { // THE KNIGHT (HOLLOW KNIGHT)
      // Pure Nail held diagonally
      line(cx + 8, by - 16, cx + 28, by - 44, 3, '#cbd5e1');
      line(cx + 9, by - 17, cx + 27, by - 43, 1, '#ffffff');
      // Void body & tattered mothwing cloak
      px(cx - 12, by - 30, 24, 24, '#334155');
      px(cx - 14, by - 26, 28, 16, '#475569');
      px(cx - 10, by - 10, 4, 8, '#09090b'); px(cx + 6, by - 10, 4, 8, '#09090b');
      // Iconic Pale Horned Vessel Mask!
      ell(cx, by - 44, 13, 12, '#f8fafc');
      // Twin curved pale horns
      line(cx - 9, by - 53, cx - 12, by - 66, 4, '#f8fafc');
      line(cx + 9, by - 53, cx + 12, by - 66, 4, '#f8fafc');
      // Deep hollow black void eyes
      ell(cx - 5, by - 43, 3.5, 4.5, '#09090b');
      ell(cx + 5, by - 43, 3.5, 4.5, '#09090b');
      return true;
    }

    case 'Q28922668': { // 2B (NIER AUTOMATA)
      // Floating Pod 042 in top-right!
      px(cx + 26, by - 56 + (frame ? -2 : 0), 8, 9, '#94a3b8');
      px(cx + 28, by - 53 + (frame ? -2 : 0), 3, 2, '#38bdf8');
      // Virtuous Contract White Katana behind shoulder
      line(cx - 24, by - 54, cx + 16, by - 14, 3, '#f8fafc');
      // Tall black boots & gothic YoRHa dress with white trim
      px(cx - 8, by - 14, 5, 14, '#18181b'); px(cx + 3, by - 14, 5, 14, '#18181b');
      px(cx - 14, by - 26, 28, 14, '#18181b');
      px(cx - 14, by - 14, 28, 2, '#f8fafc'); // white lace hem
      px(cx - 9, by - 40, 18, 15, '#18181b');
      px(cx - 3, by - 38, 6, 5, '#f5ebe0'); // chest cutout
      // Head, sleek silver-white bob hair & UNMISTAKABLE BLACK BLINDFOLD!
      px(cx - 9, by - 56, 18, 16, '#f5ebe0');
      px(cx - 11, by - 58, 22, 10, '#f1f5f9'); // white hair
      px(cx - 11, by - 52, 4, 12, '#e2e8f0'); px(cx + 7, by - 52, 4, 12, '#e2e8f0');
      px(cx - 9, by - 57, 18, 2, '#18181b'); // black headband
      px(cx - 9, by - 50, 18, 5, '#09090b'); // BLACK BLINDFOLD!
      px(cx - 2, by - 42, 4, 1, '#e11d48');
      return true;
    }

    case 'CM_WUKONG': { // 天命人 (BLACK MYTH: WUKONG)
      // Golden Ruyi Jingu Bang (如意金箍棒) diagonally across shoulders!
      line(cx - 30, by - 22, cx + 30, by - 50, 4, '#b91c1c');
      line(cx - 32, by - 21, cx - 25, by - 24, 5, '#facc15'); // golden end-cap
      line(cx + 25, by - 48, cx + 32, by - 51, 5, '#facc15'); // golden end-cap
      // Ornate Great Sage Gold-Bronze Armor & crimson cape
      px(cx - 15, by - 36, 30, 30, '#7f1d1d'); // flowing crimson cape
      px(cx - 11, by - 38, 22, 26, '#78350f');
      px(cx - 10, by - 37, 20, 12, '#d97706'); // golden chest armor
      px(cx - 4, by - 34, 8, 6, '#facc15');
      px(cx - 16, by - 39, 8, 8, '#f59e0b'); px(cx + 8, by - 39, 8, 8, '#f59e0b'); // pauldrons
      px(cx - 9, by - 12, 7, 12, '#292524'); px(cx + 2, by - 12, 7, 12, '#292524');
      // Monkey Warrior Head + Golden Crown + TWIN LONG PHOENIX PLUMES (凤翅紫金冠)!!
      px(cx - 9, by - 53, 18, 15, '#92400e'); // fur
      px(cx - 7, by - 50, 14, 10, '#e5b896'); // face mask
      px(cx - 5, by - 48, 3, 2, '#facc15'); px(cx + 2, by - 48, 3, 2, '#facc15'); // fiery golden eyes
      px(cx - 9, by - 55, 18, 4, '#facc15'); // golden circlet/crown
      // Twin sweeping golden-red phoenix feathers!
      line(cx - 4, by - 56, cx - 24, by - 70 + (frame ? -2 : 0), 2, '#facc15');
      line(cx - 24, by - 70 + (frame ? -2 : 0), cx - 32, by - 64, 2, '#ef4444');
      line(cx + 4, by - 56, cx + 24, by - 70 + (frame ? 2 : 0), 2, '#facc15');
      line(cx + 24, by - 70 + (frame ? 2 : 0), cx + 32, by - 64, 2, '#ef4444');
      return true;
    }

    case 'Q104850606': { // ZHONGLI (钟离)
      // Orbiting Glowing Golden Geo Meteor behind him!
      circ(cx + 24, by - 54 + (frame ? -2 : 0), 7, '#d97706');
      circ(cx + 23, by - 55 + (frame ? -2 : 0), 4, '#fef08a');
      // Refined Liyue long dark-and-gold coat
      px(cx - 12, by - 38, 24, 38, '#292524');
      px(cx - 11, by - 37, 22, 14, '#78350f');
      px(cx - 3, by - 37, 6, 34, '#d97706'); // golden center sash
      px(cx - 10, by - 12, 20, 4, '#facc15'); // gold hem trim
      // Head, warm brown hair with amber tips, glowing Geo eyes
      px(cx - 8, by - 53, 16, 15, '#f4d8c0');
      px(cx - 10, by - 56, 20, 8, '#3b2618');
      px(cx - 11, by - 50, 3, 14, '#451a03'); px(cx + 8, by - 50, 3, 8, '#3b2618');
      px(cx - 5, by - 47, 3, 3, '#f59e0b'); px(cx + 2, by - 47, 3, 3, '#f59e0b');
      return true;
    }

    case 'Q108384776': { // RAIDEN SHOGUN (雷电将军)
      // Unmistakable Glowing Purple Electro Chakra Ring behind her!
      for (let a = 0; a < 40; a++) {
        const ang = (a / 40) * Math.PI * 2;
        px(cx + Math.cos(ang) * 20, by - 44 + Math.sin(ang) * 20, 2, 2, a % 4 === 0 ? '#f0abfc' : '#a855f7');
      }
      // Musou no Hitotachi Lightning Blade!
      line(cx + 8, by - 26, cx + 32, by - 48, 3, '#e879f9');
      line(cx + 9, by - 27, cx + 31, by - 47, 1, '#ffffff');
      // Long braided violet hair + Purple Inazuma Kimono
      px(cx - 12, by - 54, 24, 38, '#4c1d95');
      px(cx - 13, by - 38, 26, 28, '#581c87');
      px(cx - 10, by - 36, 20, 12, '#c084fc');
      px(cx - 11, by - 24, 22, 4, '#dc2626'); // obi belt
      px(cx - 8, by - 53, 16, 15, '#f5ded0');
      px(cx - 10, by - 56, 20, 7, '#581c87');
      px(cx - 5, by - 47, 3, 3, '#c084fc'); px(cx + 2, by - 47, 3, 3, '#c084fc');
      return true;
    }

    case 'Q655029': { // SEPHIROTH
      // Iconic SINGLE MASSIVE BLACK ANGEL WING unfurled to the right!
      line(cx + 6, by - 36, cx + 40, by - 66, 8, '#18181b');
      line(cx + 12, by - 32, cx + 44, by - 54, 6, '#27272a');
      line(cx + 10, by - 28, cx + 36, by - 38, 5, '#18181b');
      // Ultra-long Masamune Katana sweeping left!
      line(cx - 10, by - 26, cx - 44, by - 58, 2, '#f8fafc');
      // Long silver hair + Black Shinra coat + silver pauldrons
      px(cx - 12, by - 56, 24, 34, '#cbd5e1');
      px(cx - 12, by - 38, 24, 38, '#18181b');
      px(cx - 17, by - 40, 9, 8, '#94a3b8'); px(cx + 8, by - 40, 9, 8, '#94a3b8');
      px(cx - 8, by - 53, 16, 15, '#f3e8e2');
      px(cx - 10, by - 56, 20, 7, '#e2e8f0');
      px(cx - 5, by - 47, 3, 2, '#22c55e'); px(cx + 2, by - 47, 3, 2, '#22c55e');
      return true;
    }

    case 'Q111386694': { // MALENIA
      // Scarlet butterflies fluttering!
      px(cx - 28, by - 52 + (frame ? -2 : 0), 4, 3, '#ef4444');
      px(cx + 26, by - 48 + (frame ? 2 : 0), 4, 3, '#f97316');
      px(cx - 22, by - 28 + (frame ? 1 : 0), 3, 3, '#dc2626');
      // Flowing Crimson Hair + White/Gold Valkyrie Gown + Long Golden Prosthetic Katana
      px(cx - 13, by - 54, 26, 38, '#991b1b');
      px(cx - 11, by - 38, 22, 36, '#e5e7eb');
      px(cx - 12, by - 38, 24, 14, '#b45309');
      // Golden Prosthetic Right Arm & Ultra-Long Hand of Malenia Katana
      px(cx + 10, by - 36, 5, 16, '#f59e0b');
      line(cx + 14, by - 26, cx + 42, by - 52, 2, '#fef08a');
      // Iconic Winged Golden Valkyrie Helm!
      px(cx - 9, by - 53, 18, 15, '#e5d0c0');
      px(cx - 10, by - 58, 20, 12, '#d97706');
      px(cx - 9, by - 57, 18, 4, '#facc15');
      line(cx - 10, by - 56, cx - 22, by - 66, 3, '#facc15');
      line(cx + 10, by - 56, cx + 22, by - 66, 3, '#facc15');
      return true;
    }

    case 'Q2071422': { // SAMUS ARAN
      // Crimson & Orange Varia Suit + Giant Round Orange Shoulder Pauldrons!
      px(cx - 9, by - 14, 7, 14, '#ea580c'); px(cx + 2, by - 14, 7, 14, '#ea580c');
      px(cx - 11, by - 38, 22, 25, '#dc2626');
      px(cx - 7, by - 35, 14, 10, '#facc15');
      circ(cx - 15, by - 36, 7, '#f97316'); circ(cx - 16, by - 38, 3, '#fed7aa');
      circ(cx + 15, by - 36, 7, '#f97316'); circ(cx + 14, by - 38, 3, '#fed7aa');
      // Glowing Green Arm Cannon!
      px(cx + 13, by - 28, 16, 8, '#15803d');
      circ(cx + 30, by - 24, frame ? 4 : 3, '#4ade80');
      // Iconic Crimson Helmet + Emerald Visor
      px(cx - 9, by - 56, 18, 17, '#dc2626');
      px(cx - 7, by - 51, 14, 6, '#22c55e'); px(cx - 5, by - 50, 8, 2, '#bbf7d0');
      return true;
    }

    case 'Q23661345': { // DOOM SLAYER
      // Glowing Crimson Crucible Energy Blade!
      line(cx + 14, by - 26, cx + 36, by - 54, 4, '#ef4444');
      line(cx + 15, by - 27, cx + 35, by - 53, 2, '#fecaca');
      // Praetor Green Armor + Exposed Muscular Biceps
      px(cx - 11, by - 14, 9, 14, '#365314'); px(cx + 2, by - 14, 9, 14, '#365314');
      px(cx - 14, by - 40, 28, 27, '#3f6212');
      px(cx - 21, by - 38, 7, 14, '#d4a373'); px(cx + 14, by - 38, 7, 14, '#d4a373');
      // Iconic Doom Helmet + Visor
      px(cx - 10, by - 57, 20, 17, '#365314');
      px(cx - 8, by - 52, 16, 7, '#18181b'); px(cx - 6, by - 51, 12, 4, '#f59e0b88');
      return true;
    }

    case 'Q151835': { // GERALT OF RIVIA
      // Twin Steel & Silver Swords crossed behind back!
      line(cx + 4, by - 42, cx + 22, by - 64, 3, '#e2e8f0');
      line(cx + 10, by - 40, cx + 28, by - 60, 3, '#cbd5e1');
      // Dark Studded Witcher Armor + Wolf Medallion
      px(cx - 10, by - 14, 8, 14, '#18181b'); px(cx + 2, by - 14, 8, 14, '#18181b');
      px(cx - 12, by - 39, 24, 26, '#27272a');
      px(cx - 10, by - 37, 20, 12, '#3f3f46');
      px(cx - 2, by - 36, 4, 4, '#cbd5e1'); // Wolf Medallion
      // Long White Hair + Scarred Face + Amber Witcher Eyes + White Beard!
      px(cx - 12, by - 54, 24, 22, '#e2e8f0');
      px(cx - 8, by - 54, 16, 15, '#e5d5c5');
      px(cx - 10, by - 57, 20, 6, '#f8fafc');
      px(cx - 5, by - 48, 3, 2, '#f59e0b'); px(cx + 2, by - 48, 3, 2, '#f59e0b');
      px(cx - 6, by - 50, 2, 7, '#b91c1c88'); // eye scar
      px(cx - 7, by - 43, 14, 4, '#cbd5e1'); // white beard
      return true;
    }

    case 'Q1062052': { // RYU
      // Glowing Blue HADOUKEN Energy Sphere in front!
      circ(cx + 22, by - 32, frame ? 9 : 7, '#38bdf8');
      circ(cx + 22, by - 32, 4, '#ffffff');
      // White Sleeveless Karate Gi + Black Belt
      px(cx - 11, by - 14, 8, 14, '#f8fafc'); px(cx + 3, by - 14, 8, 14, '#f8fafc');
      px(cx - 12, by - 39, 24, 26, '#f8fafc');
      px(cx - 12, by - 22, 24, 4, '#18181b');
      px(cx - 17, by - 37, 6, 15, '#e5b896'); px(cx + 11, by - 37, 10, 8, '#e5b896');
      px(cx + 15, by - 36, 5, 5, '#dc2626'); // red fighter gloves
      // Spiky dark hair + Iconic Red Headband with fluttering tails!
      px(cx - 8, by - 54, 16, 15, '#e5b896');
      px(cx - 10, by - 59, 20, 8, '#1c1917');
      px(cx - 9, by - 53, 18, 3, '#dc2626');
      line(cx - 9, by - 52, cx - 22, by - 47 + (frame ? -2 : 1), 2, '#dc2626');
      px(cx - 4, by - 48, 3, 2, '#111827'); px(cx + 3, by - 48, 3, 2, '#111827');
      return true;
    }

    case 'Q24258843': { // JINX
      // Giant Pink/Cyan Rocket Launcher on shoulder!
      px(cx + 4, by - 44, 26, 9, '#334155'); px(cx + 24, by - 46, 8, 13, '#ec4899');
      // Twin LONG Neon-Blue Braids reaching her ankles!
      px(cx - 15, by - 52, 5, 44, '#2563eb'); px(cx + 10, by - 52, 5, 44, '#38bdf8');
      px(cx - 10, by - 38, 20, 36, '#18181b');
      px(cx - 9, by - 37, 18, 10, '#db2777');
      px(cx - 8, by - 53, 16, 15, '#f5e0d3');
      px(cx - 10, by - 57, 20, 8, '#2563eb');
      px(cx - 5, by - 47, 3, 3, '#ec4899'); px(cx + 2, by - 47, 3, 3, '#ec4899'); // pink shimmer eyes
      return true;
    }

    case 'CM_YASUO': { // YASUO
      // Swirling Cyan Wind Tempest around blade!
      line(cx - 24, by - 22, cx + 26, by - 32, 2, '#7dd3fc99');
      line(cx + 8, by - 24, cx + 32, by - 46, 3, '#e2e8f0');
      // High spiky samurai ponytail + Blue Ronin Cloak + Iconic Shoulder Guard
      px(cx - 12, by - 38, 24, 38, '#1e3a8a');
      px(cx - 16, by - 39, 9, 10, '#64748b');
      px(cx - 10, by - 38, 20, 5, '#38bdf8'); // blue scarf
      px(cx - 8, by - 53, 16, 15, '#e5bfa0');
      px(cx - 10, by - 58, 20, 8, '#1e293b');
      line(cx - 4, by - 58, cx - 18, by - 68, 5, '#1e293b'); // iconic high ponytail
      px(cx - 5, by - 47, 3, 2, '#111827'); px(cx + 2, by - 47, 3, 2, '#111827');
      return true;
    }

    case 'Q24034717': { // JOKER (PERSONA 5)
      // Flowing Black Phantom Tailcoat with flared tails + crimson collar + Iconic RED Gloves!
      px(cx - 10, by - 14, 6, 14, '#18181b'); px(cx + 4, by - 14, 6, 14, '#18181b');
      px(cx - 15, by - 24, 30, 14, '#18181b'); // coat tails
      px(cx - 13, by - 20, 4, 14, '#111118'); px(cx + 9, by - 20, 4, 14, '#111118');
      px(cx - 11, by - 38, 22, 22, '#27272a');
      px(cx - 5, by - 37, 10, 16, '#475569'); // vest
      px(cx - 11, by - 39, 22, 3, '#dc2626'); // red collar accent
      px(cx - 17, by - 35, 6, 12, '#18181b'); px(cx + 11, by - 35, 6, 12, '#18181b');
      px(cx - 18, by - 25, 6, 6, '#dc2626'); px(cx + 12, by - 25, 6, 6, '#dc2626'); // RED GLOVES!
      // Silver dagger in right hand
      line(cx + 16, by - 23, cx + 27, by - 32, 2, '#e2e8f0');
      // Rounded anime head + Tousled Shaggy Black Hair + UNMISTAKABLE WHITE DOMINO MASK!
      ell(cx, by - 47, 8, 8, '#f5d9c6');
      px(cx - 7, by - 51, 14, 9, '#f5d9c6');
      // Tousled spiky hair locks
      ell(cx, by - 54, 10, 6, '#18181b');
      px(cx - 11, by - 54, 4, 7, '#18181b'); px(cx + 7, by - 54, 4, 7, '#18181b');
      px(cx - 8, by - 58, 5, 4, '#27272a'); px(cx - 2, by - 60, 6, 4, '#27272a'); px(cx + 5, by - 57, 5, 4, '#18181b');
      // Winged White Domino Mask!
      px(cx - 9, by - 50, 18, 4, '#ffffff');
      px(cx - 11, by - 51, 3, 2, '#ffffff'); px(cx + 8, by - 51, 3, 2, '#ffffff');
      px(cx - 6, by - 49, 4, 2, '#18181b'); px(cx + 2, by - 49, 4, 2, '#18181b');
      px(cx - 5, by - 49, 1, 1, '#94a3b8'); px(cx + 3, by - 49, 1, 1, '#94a3b8');
      px(cx - 2, by - 43, 5, 1, '#b91c1c'); // confident smirk
      return true;
    }

    case 'Q830447': { // DANTE
      // Rebellion Sword behind back + Twin Ebony & Ivory Pistols!
      line(cx - 16, by - 18, cx + 22, by - 60, 5, '#94a3b8');
      px(cx - 14, by - 38, 28, 38, '#b91c1c'); // iconic RED trenchcoat!
      px(cx - 6, by - 36, 12, 22, '#18181b');
      px(cx - 24, by - 28, 10, 4, '#18181b'); // Ebony
      px(cx + 14, by - 28, 10, 4, '#f8fafc'); // Ivory
      px(cx - 8, by - 53, 16, 15, '#f0cfb8');
      px(cx - 11, by - 57, 22, 9, '#e2e8f0'); // swept white hair
      px(cx - 5, by - 47, 3, 2, '#2563eb'); px(cx + 2, by - 47, 3, 2, '#2563eb');
      return true;
    }

    case 'Q318193': { // GORDON FREEMAN
      // Iconic Red Crowbar!
      line(cx + 14, by - 20, cx + 26, by - 46, 3, '#dc2626');
      px(cx + 24, by - 48, 6, 3, '#cbd5e1');
      // Orange & Black HEV Hazard Suit!
      px(cx - 11, by - 14, 8, 14, '#1e293b'); px(cx + 3, by - 14, 8, 14, '#1e293b');
      px(cx - 13, by - 39, 26, 26, '#ea580c');
      px(cx - 9, by - 36, 18, 14, '#1e293b');
      px(cx - 3, by - 33, 6, 7, '#f97316'); // Lambda emblem
      // Glasses + Brown Hair + Goatee!
      px(cx - 8, by - 54, 16, 15, '#ecc5a8');
      px(cx - 9, by - 58, 18, 6, '#4a2e1a');
      px(cx - 7, by - 49, 6, 4, '#18181b'); px(cx - 6, by - 48, 4, 2, '#bae6fd');
      px(cx + 1, by - 49, 6, 4, '#18181b'); px(cx + 2, by - 48, 4, 2, '#bae6fd');
      px(cx - 4, by - 42, 8, 4, '#4a2e1a'); // goatee
      return true;
    }

    case 'Q59528479': { // ARTHUR MORGAN
      // Weathered Cowboy Hat + Tan Gunslinger Duster + Red Bandana + Dual Revolvers!
      px(cx - 10, by - 14, 8, 14, '#292524'); px(cx + 2, by - 14, 8, 14, '#292524');
      px(cx - 13, by - 39, 26, 28, '#92400e');
      px(cx - 7, by - 37, 14, 16, '#cbd5e1');
      px(cx - 9, by - 39, 18, 5, '#991b1b'); // bandana
      px(cx + 13, by - 28, 12, 4, '#d6d3d1'); // revolver
      px(cx - 8, by - 53, 16, 14, '#e5bc9c');
      px(cx - 7, by - 43, 14, 4, '#5c3d28'); // beard
      px(cx - 5, by - 48, 3, 2, '#1e3a8a'); px(cx + 2, by - 48, 3, 2, '#1e3a8a');
      // Wide Arthur Morgan Hat!
      px(cx - 18, by - 54, 36, 3, '#292524');
      px(cx - 10, by - 62, 20, 8, '#3f3f46');
      px(cx - 10, by - 56, 20, 2, '#78350f');
      return true;
    }

    case 'Q12389': { // MEGA MAN
      // Cobalt Helmet + Cyan Armor + Glowing Plasma Buster!
      px(cx - 11, by - 14, 9, 14, '#1d4ed8'); px(cx + 2, by - 14, 9, 14, '#1d4ed8');
      px(cx - 10, by - 38, 20, 24, '#38bdf8');
      px(cx - 10, by - 20, 20, 6, '#1d4ed8');
      // Mega Buster Arm Cannon + Plasma Shot!
      px(cx + 10, by - 34, 15, 10, '#1d4ed8');
      circ(cx + 31 + (frame ? 4 : 0), by - 29, 4, '#fef08a');
      // Helmet + Face
      px(cx - 10, by - 56, 20, 18, '#1d4ed8');
      px(cx - 12, by - 49, 3, 6, '#38bdf8'); px(cx + 9, by - 49, 3, 6, '#38bdf8');
      px(cx - 7, by - 51, 14, 12, '#f4cfa8');
      px(cx - 5, by - 47, 3, 4, '#1e3a8a'); px(cx + 2, by - 47, 3, 4, '#1e3a8a');
      return true;
    }

    case 'Q19355': { // LARA CROFT — Dual Pistols + Teal Tank Top + Iconic Long Braid!
      // Long trailing chestnut braid
      line(cx - 6, by - 49, cx - 18, by - 26 + (frame ? 1 : -1), 4, '#5c3317');
      px(cx - 19, by - 27, 3, 3, '#78350f');
      // Boots & athletic legs + dual thigh holsters
      px(cx - 10, by - 16, 6, 16, '#e2b58e'); px(cx + 4, by - 16, 6, 16, '#e2b58e');
      px(cx - 11, by - 7, 7, 7, '#3f2a1d'); px(cx + 4, by - 7, 7, 7, '#3f2a1d');
      px(cx - 11, by - 17, 7, 4, '#292524'); px(cx + 4, by - 17, 7, 4, '#292524');
      // Khaki explorer shorts & buckle belt
      px(cx - 10, by - 24, 20, 9, '#785a3c');
      px(cx - 10, by - 25, 20, 2, '#292524'); px(cx - 2, by - 25, 4, 2, '#facc15');
      // Signature teal tank top
      px(cx - 8, by - 40, 16, 16, '#0d9488');
      px(cx - 7, by - 39, 6, 12, '#2dd4bf');
      // Raised arms gripping dual silver pistols!
      line(cx - 8, by - 36, cx - 22, by - 40, 4, '#e2b58e');
      line(cx + 8, by - 36, cx + 22, by - 40, 4, '#e2b58e');
      px(cx - 31, by - 43, 11, 3, '#e2e8f0'); px(cx - 23, by - 40, 3, 4, '#334155');
      px(cx + 20, by - 43, 11, 3, '#e2e8f0'); px(cx + 20, by - 40, 3, 4, '#334155');
      if (frame) {
        px(cx - 34, by - 44, 3, 3, '#fef08a');
        px(cx + 31, by - 44, 3, 3, '#fef08a');
      }
      // Head, sharp eyes & swept bangs
      ell(cx, by - 49, 7, 7, '#f0c7a0');
      ell(cx, by - 54, 8, 4, '#5c3317');
      px(cx - 8, by - 53, 2, 6, '#5c3317'); px(cx + 6, by - 53, 2, 6, '#5c3317');
      px(cx - 4, by - 50, 2, 2, '#1e293b'); px(cx + 2, by - 50, 2, 2, '#1e293b');
      px(cx - 2, by - 45, 4, 1, '#be123c');
      return true;
    }

    case 'Q852126': { // SOLID SNAKE — Stealth Crouch + Trailing Bandana + Silenced SOCOM + "!" Alert!
      // Floating Metal Gear "!" alert icon above right!
      px(cx + 20, by - 64 + (frame ? -1 : 0), 4, 11, '#ef4444');
      px(cx + 21, by - 63 + (frame ? -1 : 0), 2, 9, '#fef08a');
      px(cx + 20, by - 51 + (frame ? -1 : 0), 4, 3, '#ef4444');
      px(cx + 21, by - 50 + (frame ? -1 : 0), 2, 1, '#fef08a');
      // Trailing grey-blue tactical bandana tails fluttering left
      line(cx - 7, by - 46, cx - 26, by - 49 + (frame ? -2 : 2), 3, '#64748b');
      line(cx - 7, by - 45, cx - 22, by - 41 + (frame ? 1 : -1), 2, '#94a3b8');
      // Crouched stealth stance legs (low center of gravity!)
      px(cx - 14, by - 14, 10, 14, '#1e293b'); px(cx + 2, by - 16, 10, 16, '#1e293b');
      px(cx - 15, by - 6, 10, 6, '#0f172a'); px(cx + 3, by - 6, 10, 6, '#0f172a');
      // Sneaking Suit torso + dark olive tactical vest/straps
      px(cx - 12, by - 36, 24, 21, '#334155');
      px(cx - 10, by - 35, 20, 14, '#475569');
      px(cx - 11, by - 35, 4, 18, '#1e293b'); px(cx + 7, by - 35, 4, 18, '#1e293b');
      px(cx - 12, by - 22, 24, 3, '#1e293b');
      // Aimed Silenced SOCOM Pistol + Crimson Laser Sight!
      px(cx + 9, by - 31, 10, 6, '#334155');
      px(cx + 16, by - 32, 18, 4, '#0f172a'); // long suppressor barrel
      px(cx + 17, by - 31, 15, 1, '#94a3b8');
      px(cx + 34, by - 30, 18, 1, '#ef4444aa'); // laser beam!
      // Grizzled head, stubble & iconic forehead bandana
      ell(cx - 1, by - 44, 7.5, 7.5, '#e8be96');
      px(cx - 7, by - 42, 13, 4, '#a17c5d'); // rugged stubble
      px(cx - 8, by - 51, 15, 5, '#473628'); // dark mullet hair
      px(cx - 9, by - 48, 17, 3, '#64748b'); // bandana wrap
      px(cx - 8, by - 48, 15, 1, '#cbd5e1');
      px(cx - 4, by - 44, 2, 2, '#0f172a'); px(cx + 2, by - 44, 2, 2, '#0f172a');
      return true;
    }

    case 'Q3176734': { // LEON S. KENNEDY — Swept Blonde Hair + Shearling Bomber Jacket + Laser Handgun!
      // Tactical boots & dark trousers
      px(cx - 9, by - 20, 6, 20, '#1e293b'); px(cx + 3, by - 20, 6, 20, '#1e293b');
      px(cx - 10, by - 6, 7, 6, '#09090b'); px(cx + 3, by - 6, 7, 6, '#09090b');
      // Brown leather bomber jacket with iconic cream shearling fur collar!
      px(cx - 11, by - 41, 22, 22, '#5c3a21');
      px(cx - 9, by - 40, 7, 18, '#7c4d2b');
      px(cx - 4, by - 39, 8, 19, '#18181b'); // black inner tactical tee
      px(cx - 11, by - 43, 22, 5, '#f5efe0'); // iconic thick shearling collar!
      // Extended arm + Silver Ghost handgun + red laser beam
      px(cx - 15, by - 38, 5, 15, '#5c3a21');
      px(cx + 10, by - 37, 13, 5, '#5c3a21');
      px(cx + 22, by - 37, 11, 3, '#cbd5e1');
      px(cx + 23, by - 34, 3, 4, '#18181b');
      px(cx + 33, by - 36, 16, 1, '#ef4444bb');
      // Head + iconic parted sandy-blonde Leon fringe!
      ell(cx, by - 51, 7.5, 7.5, '#f4d2b0');
      ell(cx, by - 56, 9, 4.5, '#c69c5d');
      px(cx - 9, by - 56, 6, 10, '#c69c5d'); // swept side curtain
      px(cx + 3, by - 56, 6, 9, '#d6b174');  // bright blonde parting
      px(cx - 5, by - 54, 4, 4, '#b08649');
      px(cx - 4, by - 51, 2, 2, '#2563eb'); px(cx + 2, by - 51, 2, 2, '#2563eb');
      return true;
    }

    case 'Q20747502': { // TRACER — Blink Trails + Amber Goggles + Glowing Cyan Chronal Chest Rig + Orange Leggings!
      // Cyan Blink speed-afterimage streaks trailing left!
      px(cx - 38, by - 48 + (frame ? 1 : 0), 22, 2, '#38bdf899');
      px(cx - 32, by - 34, 18, 2, '#7dd3fcbb');
      px(cx - 36, by - 20, 20, 2, '#0ea5e988');
      // Athletic sprint legs in unmistakable bright orange leggings + white/blue sneakers
      line(cx - 5, by - 20, cx - 14, by - 3, 5, '#f97316');
      line(cx + 4, by - 20, cx + 11, by - 3, 5, '#fb923c');
      px(cx - 17, by - 6, 8, 5, '#f8fafc'); px(cx + 9, by - 6, 8, 5, '#f8fafc');
      // Cropped brown bomber jacket + bright white/cyan Chronal Accelerator chest rig!
      px(cx - 10, by - 40, 20, 19, '#78350f');
      px(cx - 8, by - 39, 16, 15, '#e2e8f0'); // white harness
      circ(cx, by - 32, 4.5, '#0ea5e9');      // glowing cyan chronal core!
      circ(cx, by - 32, 2, '#e0f2fe');
      // Dual Pulse Pistols with glowing cyan energy rings
      line(cx - 9, by - 36, cx - 22, by - 34, 4, '#78350f');
      line(cx + 9, by - 36, cx + 22, by - 38, 4, '#78350f');
      px(cx - 30, by - 37, 9, 4, '#e2e8f0'); px(cx - 27, by - 36, 4, 2, '#38bdf8');
      px(cx + 21, by - 41, 9, 4, '#e2e8f0'); px(cx + 24, by - 40, 4, 2, '#38bdf8');
      // Head + iconic amber goggles + spiky brown hair!
      ell(cx, by - 49, 7, 7, '#f5d0b0');
      px(cx - 8, by - 53, 16, 4, '#f59e0b'); // amber goggles!
      px(cx - 7, by - 52, 6, 2, '#fef08a'); px(cx + 1, by - 52, 6, 2, '#fef08a');
      // Spiky dark brown hair flaring up & back
      ell(cx, by - 56, 8.5, 4, '#451a03');
      line(cx - 5, by - 57, cx - 14, by - 63, 3, '#451a03');
      line(cx + 2, by - 58, cx + 10, by - 64, 3, '#5c2808');
      px(cx - 2, by - 45, 4, 1, '#e11d48');
      return true;
    }

    case 'Q1077276': { // CHUN-LI — Iconic Twin Ox-Horn Buns + White Ribbons + Royal Blue Gold-Trim Qipao!
      // Flowing white satin bun ribbons!
      line(cx - 12, by - 54, cx - 20, by - 38 + (frame ? -2 : 1), 2, '#f8fafc');
      line(cx + 12, by - 54, cx + 20, by - 38 + (frame ? 1 : -2), 2, '#f8fafc');
      // Muscular martial-arts kick/stance legs in dark tights + white combat boots
      px(cx - 11, by - 20, 7, 20, '#78350f'); px(cx + 4, by - 20, 7, 20, '#78350f');
      px(cx - 12, by - 8, 8, 8, '#f8fafc'); px(cx + 4, by - 8, 8, 8, '#f8fafc');
      // Royal blue Qipao with iconic golden trim & waist sash
      px(cx - 10, by - 41, 20, 23, '#1d4ed8');
      px(cx - 10, by - 41, 20, 2, '#facc15');
      px(cx - 3, by - 39, 6, 20, '#2563eb');
      px(cx - 11, by - 23, 22, 4, '#f8fafc'); // white waist sash
      px(cx - 11, by - 19, 22, 2, '#facc15');
      // Puffed shoulders + martial arms + giant spiked bracelets!
      circ(cx - 12, by - 38, 4, '#1d4ed8'); circ(cx + 12, by - 38, 4, '#1d4ed8');
      line(cx - 12, by - 36, cx - 21, by - 29, 4, '#f4cfa8');
      line(cx + 12, by - 36, cx + 23, by - 39, 4, '#f4cfa8');
      px(cx - 22, by - 31, 5, 5, '#475569'); px(cx - 23, by - 30, 1, 3, '#e2e8f0'); // spiked cuff L
      px(cx + 19, by - 41, 5, 5, '#475569'); px(cx + 24, by - 40, 1, 3, '#e2e8f0'); // spiked cuff R
      // Head + unmistakable giant twin white-wrapped ox-horn hair buns!
      ell(cx, by - 50, 7, 7, '#f4cfa8');
      ell(cx, by - 55, 8, 4, '#1c1917');
      circ(cx - 11, by - 56, 5.5, '#f8fafc'); circ(cx - 11, by - 56, 3.5, '#e2e8f0'); // left bun
      circ(cx + 11, by - 56, 5.5, '#f8fafc'); circ(cx + 11, by - 56, 3.5, '#e2e8f0'); // right bun
      px(cx - 14, by - 59, 6, 1, '#facc15'); px(cx + 8, by - 59, 6, 1, '#facc15');
      px(cx - 4, by - 51, 2, 2, '#1c1917'); px(cx + 2, by - 51, 2, 2, '#1c1917');
      px(cx - 2, by - 46, 4, 1, '#e11d48');
      return true;
    }

    case 'Q852125': { // BOWSER — Huge Wide Spiked Green Shell + Curved Horns + Fiery Red Mane + Fire Breath!
      // Massive hunched spiky Koopa shell behind torso (wide unmistakable boss silhouette!)
      ell(cx - 12, by - 30, 20, 22, '#15803d');
      ell(cx - 14, by - 34, 15, 16, '#22c55e');
      // White shell rim + iconic conical white spikes!
      ell(cx - 3, by - 30, 13, 21, '#fef9c3');
      const spikes = [[-29, -38], [-25, -24], [-18, -48], [-16, -13]];
      spikes.forEach(([sx, sy]) => {
        px(cx + sx, by + sy, 5, 5, '#ffffff');
        px(cx + sx - 2, by + sy + 1, 3, 3, '#f8fafc');
      });
      // Thick scaly tail with spikes
      line(cx - 24, by - 11, cx - 36, by - 7, 6, '#eab308');
      // Heavy yellow Koopa belly plates & thick stomping legs
      ell(cx + 2, by - 25, 16, 17, '#facc15');
      ell(cx + 4, by - 24, 12, 14, '#fef08a');
      px(cx - 6, by - 31, 18, 2, '#ca8a04'); px(cx - 6, by - 24, 18, 2, '#ca8a04'); px(cx - 5, by - 17, 16, 2, '#ca8a04');
      px(cx - 12, by - 12, 10, 12, '#eab308'); px(cx + 5, by - 12, 10, 12, '#eab308');
      // Spiked black armbands & clawed arms
      line(cx + 12, by - 34, cx + 24, by - 28, 7, '#eab308');
      px(cx + 18, by - 33, 5, 8, '#18181b'); px(cx + 20, by - 34, 2, 2, '#ffffff');
      // Massive draconic Koopa head, snout, twin white horns & fiery red mane!
      ell(cx + 6, by - 49, 13, 10, '#16a34a');  // green brow
      ell(cx + 14, by - 45, 10, 7, '#eab308');  // jaw/snout
      // Fiery red hair crest & eyebrows
      ell(cx + 1, by - 58, 9, 5, '#dc2626');
      px(cx - 5, by - 62, 5, 5, '#ef4444'); px(cx + 3, by - 63, 5, 5, '#f97316');
      // Twin curved white horns!
      line(cx - 5, by - 55, cx - 14, by - 64, 4, '#fef9c3');
      line(cx + 10, by - 56, cx + 19, by - 65, 4, '#fef9c3');
      // Fierce red eye & fang
      px(cx + 7, by - 51, 5, 3, '#ef4444'); px(cx + 9, by - 50, 2, 2, '#fef08a');
      px(cx + 18, by - 42, 3, 4, '#ffffff');
      // Blazing Fire Breath stream!
      circ(cx + 31, by - 44, frame ? 6 : 5, '#f97316');
      circ(cx + 39, by - 45, frame ? 7 : 5, '#ef4444');
      circ(cx + 32, by - 44, 3, '#fef08a');
      return true;
    }

    case 'Q1074285': { // SORA — Spiky Hair + Oversized Yellow Shoes + Giant Unmistakable Golden Keyblade!
      // GIANT ICONIC KEYBLADE (angled boldly across right side so even tiny thumbnails read "KEY"!)
      line(cx + 8, by - 25, cx + 38, by - 58, 3, '#e2e8f0');  // silver shaft
      line(cx + 9, by - 26, cx + 37, by - 57, 1, '#ffffff');
      // Iconic Key Teeth at blade tip!
      px(cx + 32, by - 56, 9, 4, '#e2e8f0');
      px(cx + 36, by - 52, 6, 7, '#cbd5e1');
      px(cx + 31, by - 49, 6, 4, '#e2e8f0');
      // Bold Golden D-Guard Hilt + Silver Mickey Chain!
      px(cx + 3, by - 31, 12, 10, '#facc15');
      px(cx + 6, by - 28, 6, 4, '#0f172a');
      line(cx + 4, by - 21, cx - 2, by - 14, 1, '#e2e8f0');
      circ(cx - 3, by - 13, 2, '#f8fafc');
      // Oversized iconic Sora yellow shoes + red baggy shorts
      ell(cx - 10, by - 4, 8, 4.5, '#facc15'); ell(cx + 9, by - 4, 8, 4.5, '#facc15');
      px(cx - 14, by - 3, 9, 2, '#18181b'); px(cx + 5, by - 3, 9, 2, '#18181b');
      px(cx - 10, by - 21, 20, 14, '#dc2626');
      // Black/White/Red zip jacket + silver crown necklace
      px(cx - 10, by - 39, 20, 19, '#18181b');
      px(cx - 10, by - 39, 4, 16, '#f8fafc'); px(cx + 6, by - 39, 4, 16, '#f8fafc');
      px(cx - 3, by - 38, 6, 15, '#dc2626');
      px(cx - 2, by - 37, 4, 3, '#e2e8f0'); // crown pendant
      // Arms + fingerless gloves
      px(cx - 14, by - 37, 5, 13, '#18181b'); px(cx - 14, by - 25, 5, 4, '#facc15');
      px(cx + 9, by - 36, 7, 11, '#18181b'); px(cx + 9, by - 28, 5, 5, '#facc15');
      // Head + signature giant spiky chestnut hair!
      ell(cx, by - 48, 7.5, 7.5, '#f6d5b2');
      ell(cx, by - 54, 9, 4.5, '#6b3e1e');
      line(cx - 6, by - 55, cx - 18, by - 61, 4, '#6b3e1e');
      line(cx - 2, by - 57, cx - 7, by - 68, 4, '#854d27');
      line(cx + 3, by - 57, cx + 10, by - 67, 4, '#6b3e1e');
      line(cx + 7, by - 55, cx + 19, by - 59, 4, '#854d27');
      // Bright blue eyes & big grin
      px(cx - 4, by - 49, 3, 3, '#2563eb'); px(cx - 4, by - 49, 1, 1, '#fff');
      px(cx + 2, by - 49, 3, 3, '#2563eb'); px(cx + 2, by - 49, 1, 1, '#fff');
      px(cx - 3, by - 44, 6, 2, '#ffffff');
      return true;
    }

    default:
      return false;
  }
}

// ======================== RICH PROCEDURAL FULL-FIGURE RIG (2,570+ UNIQUE CHARACTERS) ========================
function drawProceduralFigure(pen, char, rng, frame) {
  const { px, circ, ell, line } = pen;
  const pal = char.pal || ['#f4cfa8', '#3b2314', '#2563eb', '#facc15', '#1e3a8a', '#0f172a', '#fbbf24'];
  const [skin, hair, pri, acc, , , wep] = pal;
  const arch = char.arch || 'hero';
  const isF = char.gender === 'F';
  const cx = 84;
  const bob = frame ? -1 : 0;
  const by = 76 + bob;

  const skinDk = shade(skin, 0.76), skinHi = mix(skin, '#fff', 0.25);
  const hairDk = shade(hair, 0.65), hairHi = mix(hair, '#fff', 0.28);
  const priDk = shade(pri, 0.62), priHi = mix(pri, '#fff', 0.24);
  const wepDk = shade(wep, 0.55);

  // Seeded morphological variety so 2,600 characters don't look identical!
  const hairStyle = Math.floor(rng() * 6); // 0:spiky, 1:long, 2:bob, 3:ponytail, 4:swept, 5:short/hood
  const eyeStyle = Math.floor(rng() * 4);  // 0:hero, 1:anime, 2:sharp, 3:visor/glow
  const pose = Math.floor(rng() * 3);      // 0:planted, 1:action, 2:floating/mystic
  const hasCape = arch === 'royal' || arch === 'mage' || arch === 'boss' || (rng() < 0.35);
  const floatOff = pose === 2 ? -4 : 0;
  const y0 = by + floatOff;

  if (arch === 'creature') {
    // Expressive varied game creature / Pokémon / mascot silhouette
    const earType = Math.floor(rng() * 3); // 0:tall ears, 1:horns/crest, 2:round bear/cat ears
    // Tail
    line(cx + 12, y0 - 16, cx + 26, y0 - 28 + (frame ? -2 : 0), 4, acc);
    // Feet
    ell(cx - 9, y0 - 5, 6, 4, priDk); ell(cx + 9, y0 - 5, 6, 4, priDk);
    // Torso + belly patch
    ell(cx, y0 - 20, 15, 16, pri);
    ell(cx - 4, y0 - 24, 9, 10, priHi);
    ell(cx, y0 - 18, 9, 10, skin);
    // Head
    ell(cx, y0 - 39, 13, 12, pri);
    ell(cx - 3, y0 - 42, 7, 6, priHi);
    // Varied Ears / Crest
    if (earType === 0) {
      line(cx - 7, y0 - 48, cx - 15, y0 - 62, 4, pri); line(cx - 12, y0 - 58, cx - 15, y0 - 62, 4, acc);
      line(cx + 7, y0 - 48, cx + 15, y0 - 62, 4, pri); line(cx + 12, y0 - 58, cx + 15, y0 - 62, 4, acc);
    } else if (earType === 1) {
      line(cx - 8, y0 - 48, cx - 14, y0 - 58, 3, acc);
      line(cx + 8, y0 - 48, cx + 14, y0 - 58, 3, acc);
      px(cx - 2, y0 - 54, 4, 6, wep);
    } else {
      circ(cx - 10, y0 - 49, 5, pri); circ(cx - 10, y0 - 49, 2.5, acc);
      circ(cx + 10, y0 - 49, 5, pri); circ(cx + 10, y0 - 49, 2.5, acc);
    }
    // Cute / fierce eyes & cheeks
    const blink = frame && rng() < 0.25;
    if (!blink) {
      circ(cx - 5, y0 - 40, 2.5, '#111827'); px(cx - 6, y0 - 41, 1, 1, '#fff');
      circ(cx + 5, y0 - 40, 2.5, '#111827'); px(cx + 4, y0 - 41, 1, 1, '#fff');
    } else {
      px(cx - 7, y0 - 40, 4, 1, '#111827'); px(cx + 3, y0 - 40, 4, 1, '#111827');
    }
    px(cx - 10, y0 - 36, 3, 2, acc); px(cx + 7, y0 - 36, 3, 2, acc);
    px(cx - 2, y0 - 35, 4, 2, priDk);
    return;
  }

  // 1. Flowing Cape (behind figure)
  if (hasCape) {
    px(cx - 15, y0 - 38, 30, 31, priDk);
    px(cx - 17, y0 - 22, 34, 15, shade(acc, 0.72));
  }

  // 2. Signature Weapon (behind or held in right hand)
  if (arch === 'knight' || arch === 'boss' || arch === 'royal') {
    line(cx + 10, y0 - 22, cx + 28, y0 - 58, 4, wep);
    line(cx + 11, y0 - 23, cx + 27, y0 - 57, 2, '#ffffffcc');
    px(cx + 6, y0 - 26, 10, 3, acc);
  } else if (arch === 'mage') {
    px(cx + 18, y0 - 54, 2, 50, '#78350f');
    circ(cx + 19, y0 - 56, 4.5, wep);
    circ(cx + 18, y0 - 57, 2, '#ffffff');
  } else if (arch === 'ninja') {
    line(cx + 10, y0 - 24, cx + 32, y0 - 46, 2, wep);
    line(cx - 10, y0 - 24, cx - 26, y0 - 38, 2, wepDk);
  } else if (arch === 'gunner' || arch === 'cowboy') {
    px(cx + 11, y0 - 28, 17, 4, '#334155');
    px(cx + 13, y0 - 29, 12, 2, wep);
    px(cx + 12, y0 - 24, 3, 5, '#1e293b');
  } else if (arch === 'fighter') {
    circ(cx + 20, y0 - 30, frame ? 6 : 5, wep);
    circ(cx + 20, y0 - 30, 2.5, '#ffffff');
  } else if (arch === 'mecha') {
    px(cx - 24, y0 - 42, 8, 14, priDk); px(cx - 22, y0 - 40, 3, 10, wep);
    px(cx + 16, y0 - 42, 8, 14, priDk); px(cx + 19, y0 - 40, 3, 10, wep);
  } else {
    // Classic hero sword or energy prop
    line(cx + 12, y0 - 24, cx + 26, y0 - 48, 3, wep);
    px(cx + 10, y0 - 26, 7, 2, acc);
  }

  // 3. Legs & Boots (pose-dependent stance!)
  const legSpread = pose === 1 ? 5 : 3;
  px(cx - 5 - legSpread, y0 - 17, 6, 17, priDk);
  px(cx - 6 - legSpread, y0 - 6, 7, 6, '#1c1917'); // boot
  px(cx + legSpread, y0 - 17, 6, 17, priDk);
  px(cx + legSpread, y0 - 6, 7, 6, '#1c1917');

  // 4. Torso / Tunic / Armor / Dress
  const torsoW = arch === 'boss' || arch === 'mecha' ? 24 : isF ? 18 : 20;
  const tx = cx - Math.floor(torsoW / 2);
  px(tx, y0 - 39, torsoW, 23, pri);
  px(tx + 1, y0 - 38, Math.floor(torsoW * 0.45), 14, priHi); // top-left highlight
  px(tx + torsoW - 3, y0 - 38, 3, 21, priDk); // right shadow
  // Belt / Sash / Emblem
  px(tx, y0 - 22, torsoW, 3, acc);
  px(cx - 2, y0 - 34, 4, 6, wep);
  if (isF && (arch === 'royal' || arch === 'mage' || rng() < 0.4)) {
    // Skirt flare
    px(tx - 3, y0 - 20, torsoW + 6, 10, pri);
    px(tx - 3, y0 - 12, torsoW + 6, 2, acc);
  }

  // Shoulders / Pauldrons / Arms
  const armCol = arch === 'mecha' || arch === 'knight' ? pri : skin;
  px(tx - 5, y0 - 37, 5, 16, armCol);
  px(tx + torsoW, y0 - 37, 5, 14, armCol);
  if (arch === 'knight' || arch === 'mecha' || arch === 'boss') {
    px(tx - 7, y0 - 40, 8, 7, acc);
    px(tx + torsoW - 1, y0 - 40, 8, 7, acc);
  }

  // 5. Back Hair Layer (long / ponytail)
  if (isF || hairStyle === 1) {
    px(cx - 11, y0 - 52, 22, 24, hairDk);
  } else if (hairStyle === 3) {
    line(cx - 6, y0 - 54, cx - 16, y0 - 40, 4, hairDk);
  }

  // 6. Neck & Rounded Anatomical Head (with 3-step shading)
  const isMecha = arch === 'mecha';
  px(cx - 3, y0 - 42, 6, 4, skinDk);
  ell(cx, y0 - 49, 8, 8, isMecha ? pri : skin);
  px(cx - 7, y0 - 54, 14, 10, isMecha ? pri : skin);
  if (!isMecha) {
    px(cx - 6, y0 - 54, 8, 3, skinHi);
    px(cx + 4, y0 - 53, 3, 10, skinDk);
  }

  // 7. Expressive Face & Eyes
  if (isMecha || (eyeStyle === 3 && arch === 'gunner')) {
    px(cx - 7, y0 - 51, 14, 5, '#09090b');
    px(cx - 6, y0 - 50, 12, 3, acc);
    px(cx - 5, y0 - 50, 6, 1, '#ffffff');
  } else {
    const eCol = arch === 'boss' ? '#ef4444' : arch === 'mage' ? acc : '#111827';
    const eH = eyeStyle === 1 ? 4 : 3;
    px(cx - 6, y0 - 50, 4, eH, '#ffffff');
    px(cx - 5, y0 - 50, 3, eH, eCol); px(cx - 5, y0 - 50, 1, 1, '#ffffff');
    px(cx + 2, y0 - 50, 4, eH, '#ffffff');
    px(cx + 2, y0 - 50, 3, eH, eCol); px(cx + 2, y0 - 50, 1, 1, '#ffffff');
    if (arch === 'ninja') {
      px(cx - 7, y0 - 46, 14, 5, priDk);
      px(cx - 7, y0 - 46, 14, 1, acc);
    } else {
      px(cx - 2, y0 - 44, 4, 1, isF ? '#e11d48' : skinDk);
    }
  }

  // 8. Layered Rounded Hair & Headgear
  if (!isMecha) {
    ell(cx, y0 - 55, 9.5, 5, hair);
    px(cx - 8, y0 - 57, 10, 2, hairHi);
    px(cx - 9, y0 - 55, 2, 5, hair); px(cx + 7, y0 - 55, 2, 5, hair);
    if (hairStyle === 0) {
      px(cx - 11, y0 - 60, 4, 4, hair); px(cx - 2, y0 - 63, 5, 5, hairHi); px(cx + 6, y0 - 60, 5, 4, hair);
    } else if (hairStyle === 2) {
      px(cx - 10, y0 - 54, 3, 12, hair); px(cx + 7, y0 - 54, 3, 12, hair);
    }
  }

  // Archetype Headgear accents
  if (arch === 'royal') {
    px(cx - 7, y0 - 64, 14, 5, '#facc15');
    px(cx - 7, y0 - 66, 2, 2, '#facc15'); px(cx - 1, y0 - 67, 2, 3, '#facc15'); px(cx + 5, y0 - 66, 2, 2, '#facc15');
  } else if (arch === 'cowboy') {
    px(cx - 16, y0 - 57, 32, 2, priDk);
    px(cx - 9, y0 - 63, 18, 6, pri);
    px(cx - 9, y0 - 58, 18, 2, acc);
  } else if (arch === 'mage') {
    px(cx - 14, y0 - 58, 28, 2, priDk);
    px(cx - 8, y0 - 65, 16, 7, pri);
    px(cx - 4, y0 - 70, 8, 5, priHi);
  } else if (arch === 'boss') {
    line(cx - 8, y0 - 58, cx - 14, y0 - 67, 2, acc);
    line(cx + 8, y0 - 58, cx + 14, y0 - 67, 2, acc);
  } else if (arch === 'fighter') {
    px(cx - 9, y0 - 55, 18, 2, acc);
    line(cx - 9, y0 - 55, cx - 17, y0 - 51 + (frame ? -1 : 1), 2, acc);
  }
}

// ======================== PUBLIC RENDER WITH CRISP 1PX INK OUTLINE POST-PASS & LRU CACHE ========================
const PORTRAIT_CACHE = new Map();
const MAX_CACHE = 160;

function renderPortraitOffscreen(char, frame = 0) {
  if (frame === 0 && PORTRAIT_CACHE.has(char.id)) {
    return PORTRAIT_CACHE.get(char.id);
  }
  const off = document.createElement('canvas');
  off.width = W;
  off.height = H;
  const ctx = off.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  const rng = mulberry32(hashStr(char.id + ':' + char.en));
  const bgPen = makePen(ctx);

  // 1. Paint scenic world backdrop
  drawScene(ctx, bgPen, char, rng, frame);

  // 2. Paint character onto isolated transparent sprite buffer
  const spr = document.createElement('canvas');
  spr.width = W;
  spr.height = H;
  const sctx = spr.getContext('2d');
  sctx.imageSmoothingEnabled = false;
  const sprPen = makePen(sctx);

  if (!drawBespoke(sprPen, char, frame)) {
    drawProceduralFigure(sprPen, char, rng, frame);
  }

  // 3. Automatic crisp 1px hand-inked dark pixel-art outline + soft accent halo pass!
  const img = sctx.getImageData(0, 0, W, H);
  const d = img.data;
  const out = ctx.createImageData(W, H);
  const od = out.data;
  const accRgb = hexToRgb((char.pal && char.pal[3]) || '#f6e6bd');
  const alphaAt = (x, y) => (x >= 0 && y >= 0 && x < W && y < H) ? d[(y * W + x) * 4 + 3] : 0;

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const idx = (y * W + x) * 4;
      if (d[idx + 3] > 20) continue;
      const nL = alphaAt(x - 1, y) > 20;
      const nR = alphaAt(x + 1, y) > 20;
      const nU = alphaAt(x, y - 1) > 20;
      const nD = alphaAt(x, y + 1) > 20;
      if (nL || nR || nU || nD) {
        if (nR || nD) {
          od[idx] = Math.round(18 * 0.65 + accRgb[0] * 0.35);
          od[idx + 1] = Math.round(13 * 0.65 + accRgb[1] * 0.35);
          od[idx + 2] = Math.round(28 * 0.65 + accRgb[2] * 0.35);
          od[idx + 3] = 245;
        } else {
          od[idx] = 16; od[idx + 1] = 12; od[idx + 2] = 26; od[idx + 3] = 248;
        }
      }
    }
  }
  const outCanvas = document.createElement('canvas');
  outCanvas.width = W; outCanvas.height = H;
  outCanvas.getContext('2d').putImageData(out, 0, 0);
  ctx.drawImage(outCanvas, 0, 0);
  ctx.drawImage(spr, 0, 0);

  // 4. Foreground rarity sparkles
  const tier = char.tier || 0;
  if (tier >= 2) {
    const cols = tier === 4 ? ['#ff9fd4', '#ffe7a3', '#86efac', '#7dd3fc'] : tier === 3 ? ['#fde047', '#ffffff'] : ['#d8b4fe', '#ffffff'];
    const cnt = tier === 4 ? 14 : tier === 3 ? 8 : 5;
    for (let i = 0; i < cnt; i++) {
      const mx = Math.floor(rng() * W);
      const my = (Math.floor(rng() * H) - frame * 2 + H) % H;
      const c = cols[i % cols.length];
      bgPen.px(mx, my, 1, 1, c);
      if (tier >= 3 && (i + frame) % 2 === 0) {
        bgPen.px(mx - 1, my, 3, 1, c + '77');
        bgPen.px(mx, my - 1, 1, 3, c + '77');
      }
    }
  }

  if (frame === 0) {
    if (PORTRAIT_CACHE.size >= MAX_CACHE) {
      const firstKey = PORTRAIT_CACHE.keys().next().value;
      PORTRAIT_CACHE.delete(firstKey);
    }
    PORTRAIT_CACHE.set(char.id, off);
  }
  return off;
}

export function renderPortrait(canvas, char, frame = 0) {
  if (!canvas || !char) return;
  const off = renderPortraitOffscreen(char, frame);
  const dctx = canvas.getContext('2d');
  dctx.imageSmoothingEnabled = false;
  dctx.clearRect(0, 0, canvas.width, canvas.height);
  dctx.drawImage(off, 0, 0, canvas.width, canvas.height);
}

// Focused center-upper crop for Binder List View compact thumbnails so character silhouette & face read cleanly!
export function renderPortraitThumb(canvas, char) {
  if (!canvas || !char) return;
  const off = renderPortraitOffscreen(char, 0);
  const dctx = canvas.getContext('2d');
  dctx.imageSmoothingEnabled = false;
  dctx.clearRect(0, 0, canvas.width, canvas.height);
  // Crop central 108x64 bust+weapon focus window from the 168x88 stage
  dctx.drawImage(off, 30, 8, 108, 64, 0, 0, canvas.width, canvas.height);
}

// Live 2-frame idle animation ONLY for the currently active hero card (zero overhead on binder thumbs!)
let animTimer = null;
export function startPortraitAnim(canvas, char) {
  stopPortraitAnim();
  if (!canvas || !char) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    renderPortrait(canvas, char, 0);
    return;
  }
  let frame = 0;
  renderPortrait(canvas, char, 0);
  animTimer = setInterval(() => {
    if (!canvas.isConnected) { stopPortraitAnim(); return; }
    frame = frame ^ 1;
    renderPortrait(canvas, char, frame);
  }, 620);
}

export function stopPortraitAnim() {
  if (animTimer) {
    clearInterval(animTimer);
    animTimer = null;
  }
}

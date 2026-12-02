// Crisp Procedural Pixel-Art Portrait & Scene Renderer (inspired by 100bcards archival pixel aesthetic)
import { hashStr, mulberry32 } from './engine.js';

const W = 112;
const H = 58;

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

function shade(hex, factor) {
  const [r, g, b] = hexToRgb(hex);
  const clamp = v => Math.max(0, Math.min(255, Math.round(v)));
  return `rgb(${clamp(r * factor)},${clamp(g * factor)},${clamp(b * factor)})`;
}

function mixHex(h1, h2, t) {
  const a = hexToRgb(h1), b = hexToRgb(h2);
  const c = i => Math.round(a[i] + (b[i] - a[i]) * t);
  return `rgb(${c(0)},${c(1)},${c(2)})`;
}

export function renderPortrait(canvas, char) {
  if (!canvas || !char) return;
  const off = document.createElement('canvas');
  off.width = W;
  off.height = H;
  const ctx = off.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  const rng = mulberry32(hashStr(char.id + ':' + char.en));
  const pal = char.pal || ['#f4cfa8', '#3b2314', '#2563eb', '#facc15', '#1e3a8a', '#0f172a', '#fbbf24'];
  const [skin, hair, primary, accent, bgTop, bgBot, weapon] = pal;
  const arch = char.arch || 'hero';
  const tier = char.tier || 0;

  const px = (x, y, w, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  // 1. Dithered sky gradient
  const cTop = hexToRgb(bgTop);
  const cBot = hexToRgb(bgBot);
  const cMid = [
    Math.round((cTop[0] + cBot[0]) * 0.55),
    Math.round((cTop[1] + cBot[1]) * 0.55),
    Math.round((cTop[2] + cBot[2]) * 0.55),
  ];
  const sTop = `rgb(${cTop[0]},${cTop[1]},${cTop[2]})`;
  const sMid = `rgb(${cMid[0]},${cMid[1]},${cMid[2]})`;
  const sBot = `rgb(${cBot[0]},${cBot[1]},${cBot[2]})`;

  for (let y = 0; y < H; y++) {
    const t = y / (H - 1);
    for (let x = 0; x < W; x++) {
      const b = BAYER4[y & 3][x & 3] / 16;
      if (t < 0.5) {
        ctx.fillStyle = (t * 2) > b ? sMid : sTop;
      } else {
        ctx.fillStyle = ((t - 0.5) * 2) > b ? sBot : sMid;
      }
      ctx.fillRect(x, y, 1, 1);
    }
  }

  // 2. Rarity celestial aura behind scene
  const cx = 56, cy = 28;
  if (tier >= 3) {
    // Golden or Prismatic sunbeams
    const rays = tier === 4 ? 12 : 8;
    const prism = ['#ff6b9d', '#ffd166', '#56f0b0', '#60a5fa', '#c084fc'];
    for (let i = 0; i < rays; i++) {
      const ang = (i / rays) * Math.PI * 2 + rng() * 0.4;
      ctx.fillStyle = tier === 4 ? prism[i % prism.length] + '38' : '#fde04728';
      for (let r = 8; r < 52; r += 2) {
        const rx = cx + Math.cos(ang) * r;
        const ry = cy + Math.sin(ang) * r * 0.7;
        px(rx, ry, 2, 2, ctx.fillStyle);
      }
    }
  }

  // 3. Stars / Moon / Sun / Environment Silhouette
  const starCount = tier >= 3 ? 28 : 16;
  for (let i = 0; i < starCount; i++) {
    const sx = Math.floor(rng() * W);
    const sy = Math.floor(rng() * (H * 0.65));
    const bright = rng() > 0.65;
    px(sx, sy, 1, 1, bright ? '#ffffffcc' : '#ffffff55');
    if (bright && tier >= 2) {
      px(sx - 1, sy, 1, 1, '#ffffff44');
      px(sx + 1, sy, 1, 1, '#ffffff44');
    }
  }

  // Archetype scenery
  const silDark = shade(bgBot, 0.55);
  const silMid = shade(bgBot, 0.78);
  if (arch === 'mecha' || arch === 'gunner') {
    // Cyber skyline
    for (let bx = 2; bx < W; bx += 9 + Math.floor(rng() * 6)) {
      const bw = 6 + Math.floor(rng() * 7);
      const bh = 14 + Math.floor(rng() * 24);
      px(bx, H - bh, bw, bh, silDark);
      for (let wy = H - bh + 2; wy < H - 4; wy += 3) {
        for (let wx = bx + 1; wx < bx + bw - 1; wx += 2) {
          if (rng() > 0.55) px(wx, wy, 1, 1, accent + '88');
        }
      }
    }
    // Horizon grid line
    px(0, H - 7, W, 1, accent + '55');
  } else if (arch === 'ninja' || arch === 'boss' || arch === 'royal') {
    // Dramatic moon or eclipse behind character
    const mr = arch === 'boss' ? 14 : 11;
    const mx = arch === 'ninja' ? 84 : 56;
    const my = 20;
    for (let y = -mr; y <= mr; y++) {
      for (let x = -mr; x <= mr; x++) {
        const d = x * x + y * y;
        if (d <= mr * mr) {
          if (arch === 'boss' && d <= (mr - 2) * (mr - 2)) {
            px(mx + x, my + y, 1, 1, '#09090b');
          } else {
            px(mx + x, my + y, 1, 1, arch === 'boss' ? '#f97316aa' : '#fef3c788');
          }
        }
      }
    }
    // Distant castle / mountain peaks
    for (let x = 0; x < W; x++) {
      const h = Math.round(10 + Math.sin(x * 0.08 + rng() * 0.2) * 5 + Math.cos(x * 0.17) * 4);
      px(x, H - h, 1, h, silDark);
    }
  } else if (arch === 'pixel') {
    // Arcade neon horizon & floating pixel blocks
    for (let y = 40; y < H; y += 4) px(0, y, W, 1, accent + '44');
    for (let x = 6; x < W; x += 14) px(x, 40, 1, H - 40, accent + '33');
    px(12, 14, 7, 7, '#facc1588');
    px(14, 16, 3, 3, '#fffbeb99');
    px(92, 18, 6, 6, '#38bdf877');
  } else if (arch === 'mage') {
    // Arcane magic circle behind portrait
    const r = 19;
    for (let a = 0; a < 48; a++) {
      const ang = (a / 48) * Math.PI * 2;
      px(cx + Math.cos(ang) * r, 29 + Math.sin(ang) * r, 1, 1, accent + 'aa');
      if (a % 6 === 0) px(cx + Math.cos(ang) * (r - 4), 29 + Math.sin(ang) * (r - 4), 2, 2, weapon + 'bb');
    }
    for (let x = 0; x < W; x++) {
      const h = Math.round(8 + Math.sin(x * 0.06) * 4);
      px(x, H - h, 1, h, silDark);
    }
  } else {
    // Classic rolling horizon / hills / clouds
    for (let c = 0; c < 3; c++) {
      const clx = 10 + c * 36 + Math.floor(rng() * 10);
      const cly = 8 + Math.floor(rng() * 10);
      px(clx, cly, 14, 3, '#ffffff22');
      px(clx + 3, cly - 2, 8, 2, '#ffffff28');
    }
    for (let x = 0; x < W; x++) {
      const h1 = Math.round(11 + Math.sin(x * 0.055 + 1.2) * 5);
      const h2 = Math.round(6 + Math.cos(x * 0.09) * 3);
      px(x, H - h1, 1, h1, silMid);
      px(x, H - h2, 1, h2, silDark);
    }
  }

  // 4. Rarity Halo Circle directly behind bust
  const haloR = tier >= 3 ? 21 : 17;
  const haloColor = ['#ffffff14', '#60a5fa26', '#c084fc30', '#fbbf2440', '#ff9fd448'][tier];
  for (let y = -haloR; y <= haloR; y++) {
    for (let x = -haloR; x <= haloR; x++) {
      if (x * x + y * y <= haloR * haloR) {
        if ((x + y) % 2 === 0 || tier >= 3) px(cx + x, 31 + y, 1, 1, haloColor);
      }
    }
  }

  // 5. Signature Weapon / Back Prop (drawn behind shoulder)
  const wGlow = weapon;
  const wDark = shade(weapon, 0.55);
  if (arch === 'knight' || arch === 'boss' || arch === 'royal') {
    // Diagonal iconic Greatsword / Blade behind shoulder
    for (let i = 0; i < 30; i++) {
      px(73 + i * 0.65, 42 - i * 1.05, 3, 2, i % 3 === 0 ? '#ffffffcc' : wGlow);
      px(75 + i * 0.65, 43 - i * 1.05, 1, 2, wDark);
    }
    // Crossguard
    px(69, 41, 10, 2, accent);
  } else if (arch === 'mage') {
    // Arcane Staff with glowing crystal orb
    px(82, 16, 2, 42, '#78350f');
    px(80, 11, 6, 6, wGlow);
    px(81, 12, 3, 3, '#ffffffcc');
    px(78, 13, 1, 2, accent);
    px(87, 13, 1, 2, accent);
  } else if (arch === 'ninja') {
    // Katana hilt & glowing slash arc
    for (let i = 0; i < 28; i++) {
      px(74 + i * 0.75, 40 - i * 0.9, 2, 2, wGlow);
    }
    px(70, 40, 6, 2, accent);
  } else if (arch === 'gunner' || arch === 'cowboy') {
    // Sleek rifle / revolver silhouette on right side
    px(74, 34, 22, 4, '#334155');
    px(76, 33, 16, 2, wGlow);
    px(76, 38, 4, 7, '#1e293b');
    px(95, 34, 3, 2, accent);
  } else if (arch === 'mecha') {
    // Twin shoulder energy wings / thrusters
    px(30, 26, 8, 14, primary);
    px(31, 28, 3, 9, wGlow);
    px(74, 26, 8, 14, primary);
    px(78, 28, 3, 9, wGlow);
  } else if (arch === 'fighter') {
    // Blazing Qi / Energy Orb hovering by fist
    for (let y = -5; y <= 5; y++) {
      for (let x = -5; x <= 5; x++) {
        const d = x * x + y * y;
        if (d <= 25) px(84 + x, 34 + y, 1, 1, d <= 9 ? '#ffffff' : wGlow);
      }
    }
  } else if (arch === 'creature') {
    // Elemental sparkles & tail/wing hint
    px(76, 34, 7, 4, primary);
    px(81, 30, 6, 5, accent);
    px(85, 26, 4, 4, wGlow);
  }

  // 6. Character Portrait Bust (centered at x=56, bottom y=58)
  const outline = '#120e1a';
  const skinDark = shade(skin, 0.78);
  const skinHi = mixHex(skin, '#ffffff', 0.25);
  const hairDark = shade(hair, 0.65);
  const hairHi = mixHex(hair, '#ffffff', 0.28);
  const priDark = shade(primary, 0.65);
  const priHi = mixHex(primary, '#ffffff', 0.22);

  if (arch === 'creature') {
    // Expressive cute/fierce game mascot/creature sprite
    // Ears
    px(40, 12, 7, 11, outline);
    px(41, 13, 5, 9, primary);
    px(42, 14, 3, 5, accent);
    px(65, 12, 7, 11, outline);
    px(66, 13, 5, 9, primary);
    px(67, 14, 3, 5, accent);
    // Round head + body
    px(41, 20, 30, 20, outline);
    px(42, 21, 28, 18, primary);
    px(44, 22, 24, 6, priHi);
    px(38, 39, 36, 19, outline);
    px(39, 40, 34, 18, primary);
    px(45, 42, 22, 16, skin); // belly patch
    // Eyes
    px(46, 28, 4, 5, '#111827');
    px(47, 29, 2, 2, '#ffffff');
    px(62, 28, 4, 5, '#111827');
    px(63, 29, 2, 2, '#ffffff');
    // Cheeks & nose/mouth
    px(43, 33, 4, 3, accent);
    px(65, 33, 4, 3, accent);
    px(54, 32, 4, 2, '#111827');
    px(53, 35, 6, 2, priDark);
    // Scarf / emblem
    px(43, 39, 26, 3, accent);
  } else if (arch === 'pixel') {
    // Classic chunky retro pixel hero/icon
    px(41, 15, 30, 26, outline);
    px(43, 17, 26, 22, skin);
    // Blocky hair/cap
    px(41, 13, 30, 8, outline);
    px(43, 14, 26, 6, primary);
    px(45, 15, 18, 2, priHi);
    // Iconic pixel eyes
    px(47, 24, 5, 6, '#111827');
    px(48, 25, 2, 2, accent);
    px(60, 24, 5, 6, '#111827');
    px(61, 25, 2, 2, accent);
    // Pixel smile / jacket
    px(51, 33, 10, 2, '#111827');
    px(37, 41, 38, 17, outline);
    px(39, 42, 34, 16, primary);
    px(47, 42, 18, 16, accent);
    px(53, 44, 6, 12, '#ffffffcc');
  } else {
    // Humanoid / Armored / Mecha / Heroic Bust
    const isFemale = char.gender === 'F';
    const isBoss = arch === 'boss';
    const isMecha = arch === 'mecha';

    // Back hair (longer for female or anime/JRPG heroes)
    if (isFemale || arch === 'mage' || arch === 'royal' || arch === 'boss') {
      px(39, 17, 34, 26, outline);
      px(40, 18, 32, 24, hairDark);
      px(42, 20, 28, 18, hair);
    }

    // Shoulders & Torso / Armor / Coat
    const shW = isBoss || isMecha ? 44 : 38;
    const shX = cx - Math.floor(shW / 2);
    px(shX - 1, 39, shW + 2, 19, outline);
    px(shX, 40, shW, 18, primary);
    px(shX + 2, 41, shW - 4, 4, priHi);
    px(shX, 50, shW, 8, priDark);

    // Pauldrons / Jacket Lapels / Scarf
    if (arch === 'knight' || arch === 'mecha' || arch === 'boss') {
      px(shX - 2, 38, 11, 10, outline);
      px(shX - 1, 39, 9, 8, accent);
      px(shX + shW - 9, 38, 11, 10, outline);
      px(shX + shW - 8, 39, 9, 8, accent);
      // Chest emblem
      px(52, 44, 8, 8, accent);
      px(54, 46, 4, 4, weapon);
    } else if (arch === 'ninja' || arch === 'hero' || arch === 'cowboy') {
      // Flowing scarf / collar
      px(42, 38, 28, 5, outline);
      px(43, 39, 26, 3, accent);
      px(44, 42, 6, 10, accent);
      // Center shirt V
      px(51, 42, 10, 14, priDark);
      px(53, 44, 6, 10, skin);
    } else {
      // Elegant robe / jacket trim
      px(48, 40, 16, 18, accent);
      px(50, 41, 12, 17, priDark);
      px(54, 43, 4, 5, weapon);
    }

    // Neck
    px(51, 34, 10, 7, skinDark);
    px(52, 35, 8, 5, skin);

    // Head shape
    px(43, 15, 26, 22, outline);
    px(44, 16, 24, 20, isMecha ? primary : skin);
    if (!isMecha) {
      px(45, 17, 22, 4, skinHi);
      px(44, 32, 24, 4, skinDark);
    } else {
      px(45, 17, 22, 5, priHi);
      px(44, 31, 24, 5, priDark);
    }

    // Face Features
    if (isMecha) {
      // Glowing Cyber Visor!
      px(45, 22, 22, 6, outline);
      px(46, 23, 20, 4, accent);
      px(48, 24, 12, 2, '#ffffffcc');
      // Chin vent
      px(51, 31, 10, 3, outline);
      px(53, 32, 6, 1, accent);
    } else {
      // Eyes
      const eyeColor = arch === 'boss' ? '#ef4444' : arch === 'mage' ? accent : '#111827';
      px(47, 24, 4, 4, '#ffffff');
      px(48, 24, 3, 4, eyeColor);
      px(48, 24, 1, 1, '#ffffff');

      px(61, 24, 4, 4, '#ffffff');
      px(61, 24, 3, 4, eyeColor);
      px(61, 24, 1, 1, '#ffffff');

      // Eyebrows
      px(47, 22, 5, 1, hairDark);
      px(60, 22, 5, 1, hairDark);

      // Nose & Mouth
      px(55, 28, 2, 2, skinDark);
      if (arch === 'ninja') {
        // Mask over lower face
        px(44, 29, 24, 7, primary);
        px(45, 30, 22, 2, accent);
      } else {
        px(52, 32, 8, 1, isFemale ? '#e11d48' : shade(skin, 0.55));
      }
    }

    // Hair / Headgear / Crown / Hat / Horns
    if (!isMecha) {
      // Bangs & top hair
      px(42, 13, 28, 9, outline);
      px(43, 14, 26, 7, hair);
      px(45, 15, 18, 2, hairHi);
      // Spiky fringe
      px(44, 20, 5, 3, hair);
      px(52, 19, 6, 3, hair);
      px(62, 20, 5, 3, hair);
    }

    if (arch === 'royal') {
      // Golden Crown
      px(46, 9, 20, 6, outline);
      px(47, 10, 18, 4, '#facc15');
      px(47, 8, 3, 3, '#facc15');
      px(54, 7, 4, 4, '#facc15');
      px(62, 8, 3, 3, '#facc15');
      px(55, 11, 2, 2, '#ef4444');
    } else if (arch === 'hero') {
      // Iconic Adventurer Cap / Bandana
      px(42, 11, 28, 7, outline);
      px(43, 12, 26, 5, primary);
      px(41, 16, 30, 2, priDark);
      px(53, 13, 6, 3, '#ffffff');
    } else if (arch === 'cowboy') {
      // Wide Cowboy Hat
      px(35, 15, 42, 3, outline);
      px(36, 16, 40, 2, primary);
      px(44, 8, 24, 8, outline);
      px(45, 9, 22, 6, primary);
      px(45, 13, 22, 2, accent);
    } else if (arch === 'boss') {
      // Demon Horns / Glowing Crown
      px(39, 9, 4, 8, outline);
      px(40, 10, 2, 6, accent);
      px(69, 9, 4, 8, outline);
      px(70, 10, 2, 6, accent);
    } else if (arch === 'fighter') {
      // Martial Headband with fluttering tails
      px(43, 17, 26, 3, accent);
      px(69, 18, 7, 2, accent);
      px(74, 20, 5, 2, accent);
    } else if (arch === 'mage') {
      // Pointed Mystic Hat / Circlet
      px(40, 14, 32, 3, outline);
      px(41, 15, 30, 2, primary);
      px(46, 6, 20, 9, primary);
      px(51, 3, 10, 4, primary);
      px(45, 13, 22, 2, accent);
    } else if (arch === 'knight') {
      // Knight crest / circlet
      px(44, 13, 24, 4, accent);
      px(54, 10, 4, 6, weapon);
    }
  }

  // 7. Foreground magical motes for SR / SSR / UR
  if (tier >= 2) {
    const moteCount = tier === 4 ? 14 : tier === 3 ? 9 : 5;
    const moteCol = tier === 4 ? ['#ff9fd4', '#ffe7a3', '#86efac', '#7dd3fc'] : tier === 3 ? ['#fde047', '#ffffff'] : ['#d8b4fe', '#ffffff'];
    for (let i = 0; i < moteCount; i++) {
      const mx = Math.floor(rng() * W);
      const my = Math.floor(rng() * H);
      const c = moteCol[i % moteCol.length];
      px(mx, my, 1, 1, c);
      if (tier >= 3 && i % 2 === 0) {
        px(mx - 1, my, 3, 1, c + '88');
        px(mx, my - 1, 1, 3, c + '88');
      }
    }
  }

  // 8. Blit crisply to target display canvas
  const dctx = canvas.getContext('2d');
  dctx.imageSmoothingEnabled = false;
  dctx.clearRect(0, 0, canvas.width, canvas.height);
  dctx.drawImage(off, 0, 0, canvas.width, canvas.height);
}

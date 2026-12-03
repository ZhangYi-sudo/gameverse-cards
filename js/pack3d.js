// High-DPI Metallic Foil Booster Pack Renderer with Interactive Tear-Strip Physics

export class PackRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.pack = null;
    this.lang = 'zh';
    this.tear = 0;       // 0..1 tear progress
    this.tearing = false;
    this.tiltX = 0;      // -1..1
    this.tiltY = 0;      // -1..1
    this.glowColor = '#f6e6bd';
    this.raf = null;
    this._t0 = performance.now();
  }

  setPack(pack, lang = 'zh') {
    this.pack = pack;
    this.lang = lang;
    this.glowColor = pack.accent || '#f6e6bd';
    if (!this.raf) this.draw(0);
  }

  setTear(progress, glowColor) {
    this.tear = Math.max(0, Math.min(1, progress));
    if (glowColor) this.glowColor = glowColor;
    if (!this.raf) this.draw(0);
  }

  setTilt(nx, ny) {
    this.tiltX = Math.max(-1, Math.min(1, nx));
    this.tiltY = Math.max(-1, Math.min(1, ny));
    if (!this.raf) this.draw(0);
  }

  start() {
    if (this.raf) return;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      this.draw(0);
      return;
    }
    const loop = (now) => {
      this.draw((now - this._t0) / 1000);
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  stop() {
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = null;
  }

  draw(t) {
    const c = this.canvas;
    const ctx = this.ctx;
    if (!c || !ctx || !this.pack) return;
    const cssW = c.clientWidth;
    const cssH = c.clientHeight;
    if (!cssW || !cssH) return; // Skip off-screen / hidden canvas draws
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pw = Math.round(cssW * dpr);
    const ph = Math.round(cssH * dpr);
    if (c.width !== pw || c.height !== ph) {
      c.width = pw;
      c.height = ph;
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, cssW, cssH);

    const padX = 12;
    const padY = 14;
    const w = cssW - padX * 2;
    const h = cssH - padY * 2;
    const x0 = padX;
    const y0 = padY;
    const crimpH = 18;
    const tearY = y0 + crimpH + 14;

    const [c1, c2, c3] = this.pack.colors;
    const accent = this.pack.accent;
    const isMythic = this.pack.id === 'mythic';
    const isGold = this.pack.id === 'gold';

    // Helper: draw foil body
    const drawBody = (clipTop, clipBot) => {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x0, clipTop, w, clipBot - clipTop, [clipTop === y0 ? 6 : 2, clipTop === y0 ? 6 : 2, 6, 6]);
      ctx.clip();

      // Base metallic foil gradient
      const bg = ctx.createLinearGradient(x0, y0, x0 + w, y0 + h);
      if (isMythic) {
        bg.addColorStop(0, '#3b0764');
        bg.addColorStop(0.28, '#be185d');
        bg.addColorStop(0.55, '#ca8a04');
        bg.addColorStop(0.8, '#0284c7');
        bg.addColorStop(1, '#581c87');
      } else {
        bg.addColorStop(0, c1);
        bg.addColorStop(0.45, c2);
        bg.addColorStop(1, c1);
      }
      ctx.fillStyle = bg;
      ctx.fillRect(x0, y0, w, h);

      // Subtle cylindrical pillow shading (makes it look puffed like a real TCG booster pack!)
      const pillow = ctx.createLinearGradient(x0, 0, x0 + w, 0);
      pillow.addColorStop(0, 'rgba(0,0,0,0.42)');
      pillow.addColorStop(0.14, 'rgba(255,255,255,0.12)');
      pillow.addColorStop(0.32, 'rgba(255,255,255,0.03)');
      pillow.addColorStop(0.5, 'rgba(255,255,255,0.15)');
      pillow.addColorStop(0.72, 'rgba(0,0,0,0.06)');
      pillow.addColorStop(0.88, 'rgba(255,255,255,0.10)');
      pillow.addColorStop(1, 'rgba(0,0,0,0.44)');
      ctx.fillStyle = pillow;
      ctx.fillRect(x0, y0, w, h);

      // Decorative geometric frame & celestial rings
      ctx.strokeStyle = c3 + '55';
      ctx.lineWidth = 1;
      ctx.strokeRect(x0 + 10, tearY + 12, w - 20, h - crimpH * 2 - 36);

      // Orbit rings around central emblem
      const cx = x0 + w / 2;
      const cy = y0 + h * 0.49;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.25);
      ctx.strokeStyle = accent + '40';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, w * 0.34, w * 0.14, -0.35, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, 0, w * 0.32, w * 0.13, 0.45, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Radiant emblem medallion
      const rad = ctx.createRadialGradient(cx, cy, 4, cx, cy, w * 0.34);
      rad.addColorStop(0, accent + '66');
      rad.addColorStop(0.55, c3 + '22');
      rad.addColorStop(1, 'transparent');
      ctx.fillStyle = rad;
      ctx.beginPath();
      ctx.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
      ctx.fill();

      // Inner medallion ring
      ctx.strokeStyle = accent + 'aa';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, 34, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = accent + '44';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, 41, 0, Math.PI * 2);
      ctx.stroke();

      // Center Icon Glyph
      ctx.fillStyle = accent;
      ctx.font = '700 32px system-ui, "PingFang SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = accent;
      ctx.shadowBlur = 12;
      ctx.fillText(this.pack.icon || '✦', cx, cy + 1);
      ctx.shadowBlur = 0;

      // Top Brand Micro-label (always clamped inside foil width!)
      const maxTw = w - 24;
      ctx.fillStyle = accent + 'bb';
      ctx.font = '700 8px system-ui, sans-serif';
      ctx.fillText('GAMEVERSE ARCHIVE', cx, tearY + 24, maxTw);

      // Pack Title
      const title = this.lang === 'zh' ? this.pack.nameZh : this.pack.nameEn;
      ctx.fillStyle = '#fff9eb';
      ctx.font = `700 ${title.length > 9 ? 13.5 : 16}px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif`;
      ctx.fillText(title, cx, y0 + h * 0.72, maxTw);

      // Pack Subtitle
      const sub = this.lang === 'zh' ? this.pack.subZh : this.pack.subEn;
      ctx.fillStyle = accent + 'cc';
      ctx.font = '500 8.5px system-ui, "PingFang SC", sans-serif';
      ctx.fillText(sub, cx, y0 + h * 0.79, maxTw);

      // Bottom Edition Stamp
      ctx.fillStyle = '#ffffff75';
      ctx.font = '600 7.5px ui-monospace, SFMono-Regular, monospace';
      ctx.fillText('EDITION · 2,600+ SOULS', cx, y0 + h - crimpH - 10, maxTw);

      // Dynamic Specular Holographic Sheen (reacts to idle wave + pointer tilt)
      const sweep = ((t * 0.35 + this.tiltX * 0.5) % 1.8) - 0.4;
      const sx = x0 + sweep * w;
      const sheen = ctx.createLinearGradient(sx - 60, y0, sx + 60, y0 + h * 0.7);
      sheen.addColorStop(0, 'rgba(255,255,255,0)');
      sheen.addColorStop(0.45, isMythic || isGold ? 'rgba(255,244,196,0.28)' : 'rgba(255,255,255,0.20)');
      sheen.addColorStop(0.5, 'rgba(255,255,255,0.34)');
      sheen.addColorStop(0.55, isMythic ? 'rgba(255,159,212,0.24)' : 'rgba(255,255,255,0.16)');
      sheen.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = sheen;
      ctx.fillRect(x0, y0, w, h);
      ctx.globalCompositeOperation = 'source-over';

      // Foil crimps (top & bottom ridges)
      const drawCrimp = (cy0) => {
        ctx.fillStyle = 'rgba(0,0,0,0.25)';
        ctx.fillRect(x0, cy0, w, crimpH);
        for (let i = 0; i < w; i += 4) {
          ctx.fillStyle = i % 8 === 0 ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.18)';
          ctx.fillRect(x0 + i, cy0, 2, crimpH);
        }
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.fillRect(x0, cy0 + (cy0 === y0 ? crimpH - 1 : 0), w, 1);
      };
      drawCrimp(y0);
      drawCrimp(y0 + h - crimpH);

      // Tear perforation line
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x0 + 2, tearY);
      ctx.lineTo(x0 + w - 2, tearY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Subtle rim highlight
      ctx.strokeStyle = 'rgba(255,255,255,0.24)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(x0 + 0.5, clipTop + 0.5, w - 1, clipBot - clipTop - 1, 6);
      ctx.stroke();

      ctx.restore();
    };

    // Draw lower main pouch body
    drawBody(tearY, y0 + h);

    // Draw glowing light spilling out from inside the torn seam!
    if (this.tear > 0.01) {
      const openW = w * this.tear;
      ctx.save();
      const mouthGrad = ctx.createLinearGradient(x0, tearY - 12, x0, tearY + 12);
      mouthGrad.addColorStop(0, 'transparent');
      mouthGrad.addColorStop(0.5, this.glowColor);
      mouthGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = mouthGrad;
      ctx.globalCompositeOperation = 'screen';
      ctx.fillRect(x0, tearY - 12, openW, 24);

      // Bright core slit
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x0 + 2, tearY - 1.5, Math.max(0, openW - 4), 3);
      ctx.restore();
    }

    // Draw top tear-off strip (peels upward & rotates as tear approaches 1!)
    ctx.save();
    if (this.tear > 0.01) {
      const pivotX = x0 + w;
      const pivotY = tearY;
      ctx.translate(pivotX, pivotY);
      ctx.rotate(-this.tear * 0.42);
      ctx.translate(-pivotX, -pivotY - this.tear * 16);
      ctx.globalAlpha = Math.max(0, 1 - Math.max(0, this.tear - 0.72) * 3.5);
    }
    drawBody(y0, tearY);
    // Tear notch triangle on left edge
    ctx.fillStyle = '#07070d';
    ctx.beginPath();
    ctx.moveTo(x0 - 1, tearY - 4);
    ctx.lineTo(x0 + 6, tearY);
    ctx.lineTo(x0 - 1, tearY + 4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.restore();
  }
}

import type { ProcessStep } from '../data/siteData';

const W = 800;
const H = 960;

function drawOrb(ctx: CanvasRenderingContext2D) {
  const base = ctx.createRadialGradient(W * 0.45, H * 0.42, 10, W * 0.5, H * 0.5, W * 0.9);
  base.addColorStop(0, '#ffeadc');
  base.addColorStop(0.22, '#ffb089');
  base.addColorStop(0.45, '#ff6a33');
  base.addColorStop(0.7, '#b22709');
  base.addColorStop(1, '#151515');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.beginPath();
  ctx.arc(W * 0.5, H * 0.52, W * 0.56, 0, Math.PI * 2);
  ctx.clip();
  const sphere = ctx.createRadialGradient(W * 0.48, H * 0.46, 20, W * 0.48, H * 0.48, W * 0.62);
  sphere.addColorStop(0, 'rgba(255, 240, 228, 0.96)');
  sphere.addColorStop(0.28, 'rgba(255, 134, 82, 0.85)');
  sphere.addColorStop(0.62, 'rgba(202, 58, 22, 0.88)');
  sphere.addColorStop(1, 'rgba(28, 6, 2, 0.96)');
  ctx.fillStyle = sphere;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

function drawWaves(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = '#1b0702';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.14;
  const cy = H * 0.7;
  for (let r = W * 1.35; r > 0; r -= 24) {
    const phase = (r / 120) % 1;
    const grad = ctx.createRadialGradient(cx, cy, Math.max(0, r - 24), cx, cy, r);
    const bright = 0.5 + 0.5 * Math.sin(phase * Math.PI * 2);
    const cR = Math.round(36 + bright * 212);
    const cG = Math.round(8 + bright * 68);
    const cB = Math.round(2 + bright * 24);
    grad.addColorStop(0, `rgb(${cR}, ${cG}, ${cB})`);
    grad.addColorStop(1, `rgb(${Math.round(cR * 0.6)}, ${Math.round(cG * 0.5)}, ${Math.round(cB * 0.5)})`);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawDiagonal(ctx: CanvasRenderingContext2D) {
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0.0, '#0b0b0b');
  g.addColorStop(0.22, '#2d0903');
  g.addColorStop(0.38, '#5a1206');
  g.addColorStop(0.5, '#e8431a');
  g.addColorStop(0.62, '#ff6830');
  g.addColorStop(0.75, '#2b0903');
  g.addColorStop(0.88, '#9f2a0f');
  g.addColorStop(1.0, '#0b0b0b');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(W * 0.55, H * 0.48, 10, W * 0.55, H * 0.48, W * 0.72);
  glow.addColorStop(0, 'rgba(255, 118, 62, 0.48)');
  glow.addColorStop(1, 'rgba(11, 11, 11, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);
}

function drawGrid(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = '#140806';
  ctx.fillRect(0, 0, W, H);

  const bands = 6;
  const bandW = W / bands;
  for (let i = 0; i < bands; i++) {
    const x = i * bandW;
    const g = ctx.createLinearGradient(x, 0, x + bandW, 0);
    g.addColorStop(0, '#18100d');
    g.addColorStop(0.35, '#8f290e');
    g.addColorStop(0.55, '#d84a22');
    g.addColorStop(0.75, '#2b1812');
    g.addColorStop(1, '#120b09');
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, bandW + 2, H);
  }
}

function drawRays(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = '#0e0705';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.42;
  const spokes = 16;
  for (let i = 0; i < spokes; i++) {
    const a0 = (i / spokes) * Math.PI * 2;
    const a1 = ((i + 0.65) / spokes) * Math.PI * 2;
    const warm = i % 2 === 0;
    const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, H * 0.8);
    if (warm) {
      g.addColorStop(0, '#ffd4b8');
      g.addColorStop(0.35, '#ff6830');
      g.addColorStop(0.7, '#5a1206');
      g.addColorStop(1, '#0b0b0b');
    } else {
      g.addColorStop(0, '#4f160a');
      g.addColorStop(0.6, '#140805');
      g.addColorStop(1, '#0b0b0b');
    }
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, H * 0.95, a0, a1);
    ctx.closePath();
    ctx.fill();
  }

  // Soften rays into painterly glow
  ctx.save();
  ctx.globalAlpha = 0.5;
  const soft = ctx.createRadialGradient(cx, cy, 20, cx, cy, W * 0.85);
  soft.addColorStop(0, 'rgba(255, 198, 166, 0.7)');
  soft.addColorStop(0.45, 'rgba(232, 67, 26, 0.3)');
  soft.addColorStop(1, 'rgba(11, 11, 11, 0.7)');
  ctx.fillStyle = soft;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

function getWrappedLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export function renderProcessCardDataUrl(step: ProcessStep): string {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Base dark background
  ctx.fillStyle = '#151515';
  ctx.fillRect(0, 0, W, H);

  // Artwork variant
  if (step.variant === 'orb') drawOrb(ctx);
  else if (step.variant === 'waves') drawWaves(ctx);
  else if (step.variant === 'diagonal') drawDiagonal(ctx);
  else if (step.variant === 'grid') drawGrid(ctx);
  else drawRays(ctx);

  // Subtle vertical readability scrim (top & bottom)
  const scrim = ctx.createLinearGradient(0, 0, 0, H);
  scrim.addColorStop(0, 'rgba(11, 11, 11, 0.38)');
  scrim.addColorStop(0.28, 'rgba(11, 11, 11, 0.04)');
  scrim.addColorStop(0.62, 'rgba(11, 11, 11, 0.14)');
  scrim.addColorStop(1, 'rgba(11, 11, 11, 0.78)');
  ctx.fillStyle = scrim;
  ctx.fillRect(0, 0, W, H);

  // Soft tactile grain dots
  ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
  for (let i = 0; i < 1800; i++) {
    const gx = (i * 97.31) % W;
    const gy = (i * 193.73) % H;
    ctx.fillRect(gx, gy, 2, 2);
  }

  // Subtle inner hairline border
  ctx.strokeStyle = 'rgba(244, 239, 232, 0.12)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, W - 2, H - 2);

  const padX = 56;
  const maxW = W - padX * 2;

  // Title at top-left
  ctx.fillStyle = '#f4efe8';
  ctx.font = '600 54px "Inter Tight", "Inter", system-ui, sans-serif';
  ctx.textBaseline = 'top';
  ctx.fillText(step.title, padX, 58);

  // Duration at bottom-left
  ctx.fillStyle = 'rgba(244, 239, 232, 0.88)';
  ctx.font = '400 24px "Geist Mono", ui-monospace, monospace';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(step.duration.toUpperCase(), padX, H - 62);

  // Body description above duration (exact line count for aligned bottom spacing)
  ctx.fillStyle = 'rgba(244, 239, 232, 0.9)';
  ctx.font = '400 28px "Inter Tight", "Inter", system-ui, sans-serif';
  ctx.textBaseline = 'top';
  const lines = getWrappedLines(ctx, step.body, maxW);
  const lineHeight = 40;
  const startY = H - 114 - lines.length * lineHeight;
  lines.forEach((l, idx) => ctx.fillText(l, padX, startY + idx * lineHeight));

  return canvas.toDataURL('image/webp', 0.92);
}

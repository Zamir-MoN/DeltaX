import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './LiquidPageTransition.css';

interface RouteSlide {
  path: string;
  title: string;
  image: string;
  background: string;
  color: string;
  imagePosY: number;
}

const LIQUID_ROUTES: RouteSlide[] = [
  {
    path: '/',
    title: 'Delta X',
    image: '/images/V8EPyNif2vezxje5u5DKDMUlxs.png',
    background: '#0b0b0b',
    color: '#f4efe8',
    imagePosY: 0.5,
  },
  {
    path: '/work',
    title: 'Work',
    image: '/images/yUhrSDrqgiqK9WbgJ4EVuBq3Mk.png',
    background: '#111111',
    color: '#f4efe8',
    imagePosY: 0.5,
  },
  {
    path: '/services',
    title: 'Services',
    image: '/images/UxnGdEUG8AetSbSZnyFmrBpbA4.png',
    background: '#008ee6',
    color: '#f4efe8',
    imagePosY: 0.5,
  },
  {
    path: '/studio',
    title: 'Studio',
    image: '/images/kRNPBVSC0t5bEu7xwcPgNBTjnc.png',
    background: '#e5ddd0',
    color: '#0b0b0b',
    imagePosY: 0.2,
  },
  {
    path: '/blogs',
    title: 'Blogs',
    image: '/images/wp4bohpiYbPLHswhZv2Zu2wCI.webp',
    background: '#1a1715',
    color: '#f4efe8',
    imagePosY: 0.5,
  },
];

interface LiquidTransitionContextValue {
  navigateWithLiquid: (path: string) => void;
}

const LiquidTransitionContext = createContext<LiquidTransitionContextValue>({
  navigateWithLiquid: () => {},
});

export const useLiquidTransition = () => useContext(LiquidTransitionContext);

const VERTEX_SHADER = `#version 300 es
out vec2 uv;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  uv = vec2(p.x, 1.0 - p.y);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 fragColor;
uniform sampler2D titleB, imageB;
uniform vec3 bgB;
uniform vec2 sizes;
uniform vec3 layoutB;
uniform vec3 effects;
uniform float aspect, progress, velocity, pointerY, dir;

float bell(float x) { return exp(-x * x); }

vec3 layer(sampler2D tex, vec2 p, float split, vec3 base) {
  vec2 dx = dFdx(p), dy = dFdy(p);
  vec4 c = textureGrad(tex, p, dx, dy);
  if (split < 0.00005) return c.rgb + base * (1.0 - c.a);
  vec4 r = textureGrad(tex, p - vec2(split, 0.0), dx, dy);
  vec4 b = textureGrad(tex, p + vec2(split, 0.0), dx, dy);
  return vec3(r.r, c.g, b.b) + base * (1.0 - vec3(r.a, c.a, b.a));
}

vec3 slide(vec2 p, float offset, vec3 bg, sampler2D title, sampler2D product, vec3 metrics, float split) {
  float scale = min(1.0, aspect / 1.9);
  float unit = min(1.0, aspect * 0.8);
  vec2 light = (p - vec2(0.5 - offset * 0.2, 0.30)) * vec2(aspect, 1.0);
  vec3 color = bg + 0.094 * exp(-2.55 * dot(light, light));

  vec2 t = (p - vec2(0.5 - offset * 0.2422, 0.205 + 0.05 * (1.0 - scale) + 0.084 * abs(offset))) * vec2(aspect, 1.0);
  t.y += 0.07 * offset * t.x;
  float textWidth = min(0.26 * scale * metrics.x, 0.82 * aspect) * sizes.x;
  vec2 q = t / max(0.001, textWidth) * vec2(1.0, metrics.y) + 0.5;
  color = layer(title, q, split / max(0.001, textWidth), color);

  vec2 i = (p - vec2(0.5 - offset * 0.26, 0.59 + 0.02 * (1.0 - scale))) * vec2(aspect, 1.0);
  float side = max(0.001, 1.094 * unit * sizes.y * metrics.z);
  return layer(product, i / side + 0.5, split / side, color);
}

void main() {
  float amount = smoothstep(0.0, 0.18, min(progress, 1.0 - progress));
  float speed = clamp(velocity, -3.0, 3.0);
  float y = uv.y - pointerY;
  float bow = bell(y * 3.45);
  float curl = cos(uv.y * 6.28 - 0.45) * 0.017;
  float ux = dir > 0.0 ? uv.x : (1.0 - uv.x);
  float edge = 1.125 - 1.25 * progress + amount * (curl + 0.035 * speed - 0.185 * tanh(speed * 0.62) * bow);
  float d = ux - edge;
  float w = 1.0 + 0.08 * sin(uv.y * 5.4 - progress * 4.0) - 0.16 * bow;
  float x = d / w;
  float lens = bell(x * (14.0 + 2.0 * bow));
  float band = bell(x * 6.2);

  vec2 p = uv;
  p.x += dir * (x * 1.22 * lens - 0.004 * sin(x * 48.0) * band + 0.012 * speed * band) * amount * effects.x;
  p.y += (y * 0.023 * lens + 0.013 * sin(uv.y * 7.5 + x * 21.0) * band) * amount * effects.x;

  float split = (0.006 * lens + 0.0018 * band) * effects.y * amount;
  float mixEdge = smoothstep(-0.014, 0.014, d);

  vec3 incoming = vec3(0.0);
  if (mixEdge > 0.0) {
    incoming = slide(p, dir * (progress - 1.0), bgB, titleB, imageB, layoutB, split);
  }

  float ridge = x + 0.023 * cos(uv.y * 6.28) + 0.008 + 0.008 * sin(uv.y * 14.0);
  float glint = smoothstep(-1.25, 1.25, speed);
  float gleam = 0.19 * bell(ridge * 63.0) + 0.095 * bell(ridge * 34.0);
  gleam += mix(0.23, 0.035, glint) * bell((ridge + 0.083) * 90.0);
  gleam += mix(0.052, 0.223, glint) * bell((ridge - 0.134) * 92.0);
  gleam += 0.075 * bell((ridge - 0.207) * 52.0) + 0.061 * bell((ridge + 0.174) * 44.0);

  float edgeGlow = amount * effects.z * (gleam * 0.85 + 0.13 * band);
  float outAlpha = clamp(mixEdge + edgeGlow * (1.0 - mixEdge), 0.0, 1.0);
  vec3 outRgb = incoming * mixEdge + vec3(0.96, 0.94, 0.92) * edgeGlow * (1.0 - mixEdge * 0.55);

  fragColor = vec4(clamp(outRgb, 0.0, 1.0), outAlpha);
}`;

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

function traceRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, w, h, r);
  } else {
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }
}

function makeProgram(gl: WebGL2RenderingContext): WebGLProgram | null {
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX_SHADER],
    [gl.FRAGMENT_SHADER, FRAGMENT_SHADER],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      gl.deleteProgram(program);
      return null;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      gl.deleteProgram(program);
      return null;
    }
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  return program;
}

interface SlideEntry {
  title: WebGLTexture | null;
  product: WebGLTexture | null;
  image: HTMLImageElement;
  bg: number[];
  metrics: number[];
  ready: boolean;
}

function createOverlayRenderer(
  canvas: HTMLCanvasElement,
  items: RouteSlide[],
  refresh: () => void
) {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
  });
  if (!gl) return null;
  const program = makeProgram(gl);
  if (!program) return null;

  const uniformNames = [
    'aspect',
    'progress',
    'velocity',
    'pointerY',
    'dir',
    'bgB',
    'layoutB',
    'sizes',
    'effects',
  ] as const;

  const uniforms: Record<(typeof uniformNames)[number], WebGLUniformLocation | null> = {
    aspect: null,
    progress: null,
    velocity: null,
    pointerY: null,
    dir: null,
    bgB: null,
    layoutB: null,
    sizes: null,
    effects: null,
  };

  for (const key of uniformNames) {
    uniforms[key] = gl.getUniformLocation(program, key);
  }

  gl.uniform1i(gl.getUniformLocation(program, 'titleB'), 0);
  gl.uniform1i(gl.getUniformLocation(program, 'imageB'), 1);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.clearColor(0, 0, 0, 0);

  const buffer = document.createElement('canvas');
  const ctx = buffer.getContext('2d');
  const swatchCanvas = document.createElement('canvas');
  swatchCanvas.width = 1;
  swatchCanvas.height = 1;
  const swatch = swatchCanvas.getContext('2d', { willReadFrequently: true });
  if (!ctx || !swatch) {
    gl.deleteProgram(program);
    return null;
  }

  const cache = new Map<number, SlideEntry>();
  let lastFont = '';
  const font = "600 200px 'Inter Tight', -apple-system, sans-serif";

  function upload(texture: WebGLTexture | null) {
    if (!texture || !gl) return;
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, buffer);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.generateMipmap(gl.TEXTURE_2D);
  }

  function paintTitle(index: number, entry: SlideEntry) {
    if (!ctx || !swatch) return;
    const { title, color, background } = items[index];
    const baseW = Math.max(960, Math.round((canvas.width || window.innerWidth) * 1.35));
    buffer.width = Math.round(clamp(baseW, 960, 1536));
    buffer.height = Math.round(buffer.width / 3);
    swatch.fillStyle = background || '#111111';
    swatch.fillRect(0, 0, 1, 1);
    entry.bg = Array.from(swatch.getImageData(0, 0, 1, 1).data.slice(0, 3), (v) => v / 255);

    const ctxWithSpacing = ctx as CanvasRenderingContext2D & { letterSpacing?: string };
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, buffer.width, buffer.height);
    ctx.font = font;
    if ('letterSpacing' in ctxWithSpacing) ctxWithSpacing.letterSpacing = '-8px';
    const width = ctx.measureText(title).width;
    const fullWidth = Math.max(730, width + 48);
    const h = ctx.measureText('H').actualBoundingBoxAscent;
    const scale = buffer.width / fullWidth;
    ctx.translate(buffer.width / 2, buffer.height / 2);
    ctx.scale(scale, scale);
    ctx.fillStyle = color || '#f4efe8';
    ctx.fillText(title, -(width + 8) / 2, h / 2);
    entry.metrics = [fullWidth / 200, buffer.width / buffer.height, 1];
    upload(entry.title);
  }

  function load(index: number): SlideEntry {
    const cached = cache.get(index);
    if (cached) return cached;
    const image = new Image();
    const entry: SlideEntry = {
      title: gl!.createTexture(),
      product: gl!.createTexture(),
      image,
      bg: [],
      metrics: [],
      ready: false,
    };
    cache.set(index, entry);
    paintTitle(index, entry);

    image.crossOrigin = 'anonymous';
    image.decoding = 'async';
    image.onload = () => {
      if (!ctx) return;
      const side = Math.round(clamp(Math.max(canvas.width || window.innerWidth, 960) * 0.9, 768, 1280));
      buffer.width = buffer.height = side;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, side, side);

      const cardW = side * 0.78;
      const cardH = cardW * 0.625;
      const cx = (side - cardW) / 2;
      const cy = (side - cardH) / 2;
      const radius = side * 0.032;

      const imgAspect = image.naturalWidth / Math.max(1, image.naturalHeight);
      const cardAspect = cardW / cardH;
      let sx = 0;
      let sy = 0;
      let sw = image.naturalWidth;
      let sh = image.naturalHeight;
      if (imgAspect > cardAspect) {
        sw = image.naturalHeight * cardAspect;
        sx = (image.naturalWidth - sw) * 0.5;
      } else {
        sh = image.naturalWidth / cardAspect;
        const posY = clamp(items[index].imagePosY ?? 0.5, 0, 1);
        sy = (image.naturalHeight - sh) * posY;
      }

      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.34)';
      ctx.shadowBlur = side * 0.045;
      ctx.shadowOffsetY = side * 0.022;
      ctx.fillStyle = '#0b0b0b';
      traceRoundedRect(ctx, cx, cy, cardW, cardH, radius);
      ctx.fill();
      ctx.restore();

      ctx.save();
      traceRoundedRect(ctx, cx, cy, cardW, cardH, radius);
      ctx.clip();
      ctx.drawImage(image, sx, sy, sw, sh, cx, cy, cardW, cardH);
      ctx.restore();

      ctx.save();
      traceRoundedRect(ctx, cx, cy, cardW, cardH, radius);
      ctx.lineWidth = Math.max(1.5, side * 0.0018);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.stroke();
      ctx.restore();

      upload(entry.product);
      entry.ready = true;
      refresh();
    };
    image.src = items[index].image;
    return entry;
  }

  for (let i = 0; i < items.length; i++) {
    load(i);
  }

  return {
    resetFont() {
      lastFont = '';
    },
    draw(
      targetIdx: number,
      progress: number,
      velocity: number,
      pointerY: number,
      dir: number
    ): boolean {
      if (!gl) return false;
      if (lastFont !== font) {
        lastFont = font;
        cache.forEach((entry, index) => paintTitle(index, entry));
      }
      const entry = load(targetIdx);
      if (!entry.ready) return false;

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, entry.title);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, entry.product);

      gl.uniform3fv(uniforms.bgB, entry.bg);
      gl.uniform3fv(uniforms.layoutB, entry.metrics);
      gl.uniform2f(uniforms.sizes, 1.06, 1.0);
      gl.uniform3f(uniforms.effects, 1.0, 1.0, 1.0);
      gl.uniform1f(uniforms.aspect, canvas.width / Math.max(1, canvas.height));
      gl.uniform1f(uniforms.progress, progress);
      gl.uniform1f(uniforms.velocity, velocity);
      gl.uniform1f(uniforms.pointerY, pointerY);
      gl.uniform1f(uniforms.dir, dir);

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return true;
    },
    dispose() {
      cache.forEach((entry) => {
        entry.image.onload = null;
        gl.deleteTexture(entry.title);
        gl.deleteTexture(entry.product);
      });
      cache.clear();
      gl.deleteProgram(program);
    },
  };
}

const INTERACTIVE_SKIP_SELECTOR =
  'button, input, textarea, select, label, [role="button"], [role="tab"], .dx-btn, .process-track-outer, .testimonials-section, .polaroid-stage, .site-header, .mobile-menu, .blog-article-modal';

export const LiquidTransitionProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const location = useLocation();
  const navigate = useNavigate();

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pathRef = useRef(location.pathname);
  const navigateRef = useRef(navigate);
  const apiRef = useRef<{ triggerRoute: (path: string) => void } | null>(null);

  useEffect(() => {
    pathRef.current = location.pathname;
  }, [location.pathname]);

  useEffect(() => {
    navigateRef.current = navigate;
  }, [navigate]);

  useEffect(() => {
    const overlay = overlayRef.current;
    const canvas = canvasRef.current;
    if (!overlay || !canvas) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const count = LIQUID_ROUTES.length;
    const at = (n: number) => ((n % count) + count) % count;

    let frame = 0;
    let last = 0;
    let active = false;
    let targetIdx = 1;
    let dir = 1;
    let progress = 0;
    let targetProgress = 0;
    let velocity = 0;
    let pointerY = 0.5;
    let fadeTimer = 0;
    let hideTimer = 0;
    let suppressNextClick = false;
    let suppressTimer = 0;

    let drag: {
      id: number;
      startX: number;
      startY: number;
      lastX: number;
      time: number;
      speed: number;
      locked: boolean;
      cancelled: boolean;
      currentIdx: number;
    } | null = null;

    let tween: {
      from: number;
      to: number;
      start: number;
      length: number;
      momentum: number | null;
      commitPath: string | null;
    } | null = null;

    const clearTimers = () => {
      if (fadeTimer) {
        window.clearTimeout(fadeTimer);
        fadeTimer = 0;
      }
      if (hideTimer) {
        window.clearTimeout(hideTimer);
        hideTimer = 0;
      }
    };

    const setOverlayState = (state: 'hidden' | 'active' | 'fading') => {
      overlay.classList.remove('liquid-page-overlay--active', 'liquid-page-overlay--fading');
      if (state === 'active') overlay.classList.add('liquid-page-overlay--active');
      if (state === 'fading') overlay.classList.add('liquid-page-overlay--fading');
    };

    const restoreBodyInteraction = () => {
      document.body.style.userSelect = '';
      document.body.style.cursor = '';
    };

    function refresh() {
      if (!frame) frame = requestAnimationFrame(tick);
    }

    let renderer = createOverlayRenderer(canvas, LIQUID_ROUTES, refresh);

    function finishTransition(commitPath: string | null) {
      tween = null;
      velocity = 0;
      if (commitPath) {
        navigateRef.current(commitPath);
        window.scrollTo(0, 0);
        clearTimers();
        fadeTimer = window.setTimeout(() => {
          setOverlayState('fading');
          hideTimer = window.setTimeout(() => {
            active = false;
            progress = 0;
            targetProgress = 0;
            setOverlayState('hidden');
          }, 400);
        }, 70);
      } else {
        active = false;
        progress = 0;
        targetProgress = 0;
        setOverlayState('hidden');
      }
    }

    function tick(now: number) {
      frame = 0;
      if (!active) return;
      const dt = clamp((now - last) / 1000, 0.001, 0.05);
      last = now;
      const before = progress;

      if (drag && drag.locked && renderer && !motion.matches) {
        const offset = progress - targetProgress;
        const decay = Math.exp(-20 * dt);
        const travel = (velocity + 20 * offset) * dt;
        progress = clamp(targetProgress + (offset + travel) * decay, 0, 1);
        velocity = (velocity - 20 * travel) * decay;
      } else if (tween) {
        const t =
          !renderer || motion.matches || tween.length <= 0
            ? 1
            : clamp((now - tween.start) / tween.length, 0, 1);
        let ease = t * t * (3 - 2 * t);
        if (tween.momentum !== null) {
          const slope = 1 - tween.momentum;
          ease =
            (1 - (1 + 7 * t * slope) * Math.exp(-7 * t)) /
            (1 - (1 + 7 * slope) * Math.exp(-7));
        }
        progress = clamp(tween.from + (tween.to - tween.from) * ease, 0, 1);
        velocity += ((progress - before) / dt - velocity) * (1 - Math.exp(-dt / 0.035));
        if (t === 1) {
          const dest = tween.commitPath;
          finishTransition(dest);
          if (!dest) return;
        }
      }

      if (!canvas) return;
      const width = window.innerWidth;
      const height = window.innerHeight;
      if (width && height && renderer) {
        const dpr = Math.min(
          window.devicePixelRatio || 1,
          2,
          Math.sqrt(2400000 / (width * height))
        );
        const w = Math.round(width * dpr);
        const h = Math.round(height * dpr);
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        renderer.draw(targetIdx, progress, velocity, pointerY, dir);
      }

      if (
        tween ||
        (drag &&
          drag.locked &&
          renderer &&
          !motion.matches &&
          (Math.abs(progress - targetProgress) > 0.0005 || Math.abs(velocity) > 0.001))
      ) {
        refresh();
      }
    }

    function startTween(to: number, commitPath: string | null, durationSec: number, release: boolean) {
      const lead = targetProgress - progress;
      targetProgress = to;
      const distance = Math.abs(to - progress);
      const length = Math.max(0, durationSec) * (release ? 820 : 1000 * Math.sqrt(Math.max(0.25, distance)));
      tween = {
        from: progress,
        to,
        start: performance.now(),
        length: distance < 0.001 ? 0 : length,
        momentum: release && distance > 0 ? clamp((1.38 * lead) / (to - progress), 0, 1) : null,
        commitPath,
      };
      last = performance.now();
      refresh();
    }

    function triggerRoute(destPath: string) {
      const cleanDest = destPath === '' ? '/' : destPath;
      if (cleanDest === pathRef.current) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const nextIdx = LIQUID_ROUTES.findIndex((r) => r.path === cleanDest);
      const currentIdx = LIQUID_ROUTES.findIndex((r) => r.path === pathRef.current);

      if (nextIdx === -1 || !renderer || motion.matches) {
        navigateRef.current(cleanDest);
        window.scrollTo(0, 0);
        return;
      }

      clearTimers();
      drag = null;
      restoreBodyInteraction();

      if (currentIdx !== -1) {
        let delta = nextIdx - currentIdx;
        if (delta > count / 2) delta -= count;
        if (delta < -count / 2) delta += count;
        dir = delta >= 0 ? 1 : -1;
      } else {
        dir = 1;
      }

      targetIdx = nextIdx;
      pointerY = 0.5;
      progress = 0;
      targetProgress = 0;
      velocity = 0;
      active = true;
      setOverlayState('active');
      startTween(1, cleanDest, 0.76, false);
    }

    apiRef.current = { triggerRoute };

    const onPointerDown = (e: PointerEvent) => {
      if (tween || !renderer || motion.matches) return;
      if (!e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0)) return;

      const currentIdx = LIQUID_ROUTES.findIndex((r) => r.path === pathRef.current);
      if (currentIdx === -1) return;

      const targetEl = e.target as HTMLElement | null;
      if (targetEl?.closest(INTERACTIVE_SKIP_SELECTOR)) return;

      drag = {
        id: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        lastX: e.clientX,
        time: e.timeStamp,
        speed: 0,
        locked: false,
        cancelled: false,
        currentIdx,
      };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!drag || drag.id !== e.pointerId || drag.cancelled) return;
      const dx = e.clientX - drag.startX;
      const dy = e.clientY - drag.startY;

      if (!drag.locked) {
        if (Math.abs(dy) > 16 && Math.abs(dy) >= Math.abs(dx)) {
          drag.cancelled = true;
          return;
        }
        if (Math.abs(dx) > 18 && Math.abs(dx) > Math.abs(dy) * 1.35) {
          clearTimers();
          drag.locked = true;
          // Right-to-left (dx < 0): dir = +1, advances to next route (/ -> /work)
          // Left-to-right (dx > 0): dir = -1, goes to previous route (/work -> /)
          dir = dx < 0 ? 1 : -1;
          targetIdx = at(drag.currentIdx + dir);
          progress = 0;
          targetProgress = 0;
          velocity = 0;
          active = true;
          last = performance.now();
          document.body.style.userSelect = 'none';
          document.body.style.cursor = 'grabbing';
          window.getSelection()?.removeAllRanges();
          setOverlayState('active');
        } else {
          return;
        }
      }

      const vw = Math.max(window.innerWidth, 320);
      const travel = dir > 0 ? drag.startX - e.clientX : e.clientX - drag.startX;
      const next = clamp((travel * 1.15) / vw, 0, 1);
      const stepDt = Math.max(8, e.timeStamp - drag.time);
      const instSpeed = ((next - targetProgress) * 1000) / stepDt;
      drag.speed = 0.4 * drag.speed + 0.6 * instSpeed;
      drag.time = e.timeStamp;
      drag.lastX = e.clientX;
      pointerY = clamp(e.clientY / Math.max(1, window.innerHeight), 0, 1);
      targetProgress = next;
      refresh();
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!drag || drag.id !== e.pointerId) return;
      const currentDrag = drag;
      drag = null;
      restoreBodyInteraction();

      if (!currentDrag.locked || currentDrag.cancelled) return;

      const flick =
        e.timeStamp - currentDrag.time < 120 &&
        currentDrag.speed > 0.5 &&
        targetProgress > 0.04;
      const commit = e.type === 'pointerup' && (targetProgress > 0.16 || flick);

      suppressNextClick = true;
      if (suppressTimer) window.clearTimeout(suppressTimer);
      suppressTimer = window.setTimeout(() => {
        suppressNextClick = false;
        suppressTimer = 0;
      }, 150);

      if (commit) {
        startTween(1, LIQUID_ROUTES[targetIdx].path, 0.68, true);
      } else {
        startTween(0, null, 0.42, true);
      }
    };

    const onWindowClick = (e: MouseEvent) => {
      if (!suppressNextClick) return;
      suppressNextClick = false;
      e.preventDefault();
      e.stopPropagation();
    };

    const onDragStart = (e: DragEvent) => {
      if (drag) e.preventDefault();
    };

    const lost = (event: Event) => {
      event.preventDefault();
      renderer?.dispose();
      renderer = null;
      active = false;
      setOverlayState('hidden');
    };

    const restored = () => {
      if (!canvas) return;
      renderer = createOverlayRenderer(canvas, LIQUID_ROUTES, refresh);
      refresh();
    };

    let fontActive = true;
    const fontsReady = () => {
      if (!fontActive) return;
      renderer?.resetFont();
      refresh();
    };

    document.fonts?.addEventListener('loadingdone', fontsReady);
    document.fonts?.ready.then(fontsReady);
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    window.addEventListener('click', onWindowClick, true);
    window.addEventListener('dragstart', onDragStart);
    canvas.addEventListener('webglcontextlost', lost);
    canvas.addEventListener('webglcontextrestored', restored);

    return () => {
      fontActive = false;
      apiRef.current = null;
      clearTimers();
      if (suppressTimer) window.clearTimeout(suppressTimer);
      restoreBodyInteraction();
      document.fonts?.removeEventListener('loadingdone', fontsReady);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('click', onWindowClick, true);
      window.removeEventListener('dragstart', onDragStart);
      canvas.removeEventListener('webglcontextlost', lost);
      canvas.removeEventListener('webglcontextrestored', restored);
      cancelAnimationFrame(frame);
      renderer?.dispose();
    };
  }, []);

  const navigateWithLiquid = useCallback((path: string) => {
    if (apiRef.current) {
      apiRef.current.triggerRoute(path);
    } else {
      navigateRef.current(path);
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <LiquidTransitionContext.Provider value={{ navigateWithLiquid }}>
      {children}
      <div
        ref={overlayRef}
        className="liquid-page-overlay"
        aria-hidden="true"
      >
        <canvas ref={canvasRef} className="liquid-page-overlay__canvas" />
      </div>
    </LiquidTransitionContext.Provider>
  );
};

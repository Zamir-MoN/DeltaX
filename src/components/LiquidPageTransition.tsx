import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { HomePage } from '../pages/HomePage';
import { WorkPage } from '../pages/WorkPage';
import { ServicesPage } from '../pages/ServicesPage';
import { StudioPage } from '../pages/StudioPage';
import { BlogsPage } from '../pages/BlogsPage';
import './LiquidPageTransition.css';

const ROUTE_ORDER = ['/', '/work', '/services', '/studio', '/blogs'] as const;

const PRELOAD_IMAGES = [
  '/images/V8EPyNif2vezxje5u5DKDMUlxs.png',
  '/images/YzHMRPeTPF888EdRDBsmrm5WfI.png',
  '/images/9f01floGXlUaoAMH13xgrx94Zk.png',
  '/images/UxnGdEUG8AetSbSZnyFmrBpbA4.png',
  '/images/kRNPBVSC0t5bEu7xwcPgNBTjnc.png',
];

function renderRoutePage(path: string): React.ReactNode {
  switch (path) {
    case '/':
      return <HomePage />;
    case '/work':
      return <WorkPage />;
    case '/services':
      return <ServicesPage />;
    case '/studio':
      return <StudioPage />;
    case '/blogs':
      return <BlogsPage />;
    default:
      return null;
  }
}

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

// Pure transparent edge-only WebGL2 liquid glass shimmer, chromatic prism rim, and soft shadow
const FRAGMENT_SHADER = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 fragColor;
uniform float progress, velocity, pointerY, dir;

float bell(float x) { return exp(-x * x); }

void main() {
  float amount = smoothstep(0.0, 0.18, min(progress, 1.0 - progress));
  if (amount <= 0.001) {
    fragColor = vec4(0.0);
    return;
  }

  float speed = clamp(velocity, -3.0, 3.0);
  float y = uv.y - pointerY;
  float bow = bell(y * 3.45);
  float curl = cos(uv.y * 6.2831853 - 0.45) * 0.017;
  float ux = dir > 0.0 ? uv.x : (1.0 - uv.x);
  float edge = 1.125 - 1.25 * progress + amount * (curl + 0.035 * speed - 0.185 * tanh(speed * 0.62) * bow);
  float d = ux - edge;

  float w = 1.0 + 0.08 * sin(uv.y * 5.4 - progress * 4.0) - 0.16 * bow;
  float x = d / w;
  float lens = bell(x * (14.0 + 2.0 * bow));
  float band = bell(x * 6.2);

  float ridge = x + 0.023 * cos(uv.y * 6.2831853) + 0.008 + 0.008 * sin(uv.y * 14.0);
  float glint = smoothstep(-1.25, 1.25, speed);
  float gleam = 0.22 * bell(ridge * 63.0) + 0.11 * bell(ridge * 34.0);
  gleam += mix(0.24, 0.04, glint) * bell((ridge + 0.083) * 90.0);
  gleam += mix(0.055, 0.23, glint) * bell((ridge - 0.134) * 92.0);
  gleam += 0.08 * bell((ridge - 0.207) * 52.0) + 0.065 * bell((ridge + 0.174) * 44.0);

  // Chromatic prism tint along liquid ridge (warm coral left, electric blue #008ee6 right)
  float coralSpec = bell((x + 0.028) * 32.0) * amount;
  float blueSpec = bell((x - 0.024) * 32.0) * amount;
  vec3 prism = vec3(1.0, 0.34, 0.14) * coralSpec * 0.55 + vec3(0.0, 0.56, 0.90) * blueSpec * 0.65;

  // Soft feathered shadow slightly ahead of the incoming real page edge
  float shadowMask = smoothstep(-0.085, -0.003, d) * (1.0 - smoothstep(-0.003, 0.006, d));
  float shadowAlpha = shadowMask * 0.24 * amount;

  float highlightAlpha = clamp(amount * (gleam * 0.95 + 0.14 * band + 0.25 * lens), 0.0, 0.88);
  vec3 highlightRgb = (vec3(0.97, 0.95, 0.92) * (gleam * 0.9 + 0.12 * band) + prism) * amount;

  float outAlpha = clamp(highlightAlpha + shadowAlpha, 0.0, 0.9);
  vec3 outRgb = clamp(highlightRgb, 0.0, 1.0);

  fragColor = vec4(outRgb, outAlpha);
}`;

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

function smoothstep(e0: number, e1: number, x: number): number {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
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

function createEdgeRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
  });
  if (!gl) return null;
  const program = makeProgram(gl);
  if (!program) return null;

  const uProgress = gl.getUniformLocation(program, 'progress');
  const uVelocity = gl.getUniformLocation(program, 'velocity');
  const uPointerY = gl.getUniformLocation(program, 'pointerY');
  const uDir = gl.getUniformLocation(program, 'dir');

  gl.clearColor(0, 0, 0, 0);

  return {
    draw(progress: number, velocity: number, pointerY: number, dir: number) {
      gl.uniform1f(uProgress, progress);
      gl.uniform1f(uVelocity, velocity);
      gl.uniform1f(uPointerY, pointerY);
      gl.uniform1f(uDir, dir);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      gl.deleteProgram(program);
    },
  };
}

function buildWaveClipPath(
  progress: number,
  velocity: number,
  pointerY: number,
  dir: number
): string {
  const amount = smoothstep(0, 0.18, Math.min(progress, 1 - progress));
  const speed = clamp(velocity, -3, 3);
  const steps = 28;
  const points: string[] = [];

  const edgeAt = (yNorm: number) => {
    const dy = yNorm - pointerY;
    const bow = Math.exp(-(dy * 3.45) * (dy * 3.45));
    const curl = Math.cos(yNorm * 6.2831853 - 0.45) * 0.017;
    const uxEdge =
      1.125 -
      1.25 * progress +
      amount * (curl + 0.035 * speed - 0.185 * Math.tanh(speed * 0.62) * bow);
    const xNorm = dir > 0 ? uxEdge : 1 - uxEdge;
    return clamp(xNorm, 0, 1) * 100;
  };

  if (dir > 0) {
    points.push('100% 0%', '100% 100%');
    for (let i = steps; i >= 0; i--) {
      const yNorm = i / steps;
      points.push(`${edgeAt(yNorm).toFixed(2)}% ${(yNorm * 100).toFixed(2)}%`);
    }
  } else {
    points.push('0% 0%');
    for (let i = 0; i <= steps; i++) {
      const yNorm = i / steps;
      points.push(`${edgeAt(yNorm).toFixed(2)}% ${(yNorm * 100).toFixed(2)}%`);
    }
    points.push('0% 100%');
  }

  return `polygon(${points.join(', ')})`;
}

const INTERACTIVE_SKIP_SELECTOR =
  'button, input, textarea, select, label, [role="button"], [role="tab"], .dx-btn, .process-carousel-stage, .flex-carousel, .testimonials-section, .polaroid-stage, .site-header, .mobile-menu, .blog-article-modal, .contact-card';

interface ActivePreview {
  path: string;
  dir: number;
}

export const LiquidTransitionProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const location = useLocation();
  const navigate = useNavigate();

  const [preview, setPreview] = useState<ActivePreview | null>(null);
  const [overlayActive, setOverlayActive] = useState(false);

  const incomingRef = useRef<HTMLDivElement | null>(null);
  const incomingInnerRef = useRef<HTMLDivElement | null>(null);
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

  // Preload key above-the-fold local images so incoming page previews render immediately
  useEffect(() => {
    const imgs = PRELOAD_IMAGES.map((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
      return img;
    });
    return () => {
      imgs.length = 0;
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const count = ROUTE_ORDER.length;
    const at = (n: number) => ((n % count) + count) % count;

    let frame = 0;
    let last = 0;
    let active = false;
    let dir = 1;
    let progress = 0;
    let targetProgress = 0;
    let velocity = 0;
    let pointerY = 0.5;
    let handoffRaf1 = 0;
    let handoffRaf2 = 0;
    let suppressNextClick = false;
    let suppressTimer = 0;

    let drag: {
      id: number;
      startX: number;
      startY: number;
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

    let targetPath: string = '/';

    const clearHandoff = () => {
      if (handoffRaf1) cancelAnimationFrame(handoffRaf1);
      if (handoffRaf2) cancelAnimationFrame(handoffRaf2);
      handoffRaf1 = 0;
      handoffRaf2 = 0;
    };

    const restoreBodyInteraction = () => {
      document.body.style.userSelect = '';
      document.body.style.cursor = '';
    };

    function refresh() {
      if (!frame) frame = requestAnimationFrame(tick);
    }

    let renderer = createEdgeRenderer(canvas);

    function applyVisuals() {
      const inc = incomingRef.current;
      const inner = incomingInnerRef.current;
      if (inc) {
        inc.style.clipPath = buildWaveClipPath(progress, velocity, pointerY, dir);
      }
      if (inner) {
        const amount = smoothstep(0, 0.18, Math.min(progress, 1 - progress));
        const shiftX = dir * (1 - progress) * 44;
        const scale = 1 + amount * 0.012;
        inner.style.transform = `translate3d(${shiftX.toFixed(1)}px, 0, 0) scale(${scale.toFixed(4)})`;
      }

      if (canvas && renderer) {
        const width = window.innerWidth;
        const height = window.innerHeight;
        if (width && height) {
          const dpr = Math.min(
            window.devicePixelRatio || 1,
            1.75,
            Math.sqrt(2200000 / (width * height))
          );
          const w = Math.round(width * dpr);
          const h = Math.round(height * dpr);
          if (canvas.width !== w || canvas.height !== h) {
            canvas.width = w;
            canvas.height = h;
          }
          renderer.draw(progress, velocity, pointerY, dir);
        }
      }
    }

    function finishTransition(commitPath: string | null) {
      tween = null;
      velocity = 0;
      active = false;
      setOverlayActive(false);

      if (commitPath) {
        if (incomingRef.current) incomingRef.current.style.clipPath = 'none';
        if (incomingInnerRef.current) incomingInnerRef.current.style.transform = 'none';

        navigateRef.current(commitPath);
        window.scrollTo(0, 0);

        clearHandoff();
        handoffRaf1 = requestAnimationFrame(() => {
          handoffRaf2 = requestAnimationFrame(() => {
            progress = 0;
            targetProgress = 0;
            setPreview(null);
          });
        });
      } else {
        progress = 0;
        targetProgress = 0;
        setPreview(null);
      }
    }

    function tick(now: number) {
      frame = 0;
      if (!active) return;
      const dt = clamp((now - last) / 1000, 0.001, 0.05);
      last = now;
      const before = progress;

      if (drag && drag.locked && !motion.matches) {
        const offset = progress - targetProgress;
        const decay = Math.exp(-20 * dt);
        const travel = (velocity + 20 * offset) * dt;
        progress = clamp(targetProgress + (offset + travel) * decay, 0, 1);
        velocity = (velocity - 20 * travel) * decay;
      } else if (tween) {
        const t =
          motion.matches || tween.length <= 0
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
          return;
        }
      }

      applyVisuals();

      if (
        tween ||
        (drag &&
          drag.locked &&
          !motion.matches &&
          (Math.abs(progress - targetProgress) > 0.0005 || Math.abs(velocity) > 0.001))
      ) {
        refresh();
      }
    }

    function startTween(
      to: number,
      commitPath: string | null,
      durationSec: number,
      release: boolean
    ) {
      const lead = targetProgress - progress;
      targetProgress = to;
      const distance = Math.abs(to - progress);
      const length =
        Math.max(0, durationSec) *
        (release ? 820 : 1000 * Math.sqrt(Math.max(0.25, distance)));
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

      const nextIdx = ROUTE_ORDER.indexOf(cleanDest as (typeof ROUTE_ORDER)[number]);
      const currentIdx = ROUTE_ORDER.indexOf(
        pathRef.current as (typeof ROUTE_ORDER)[number]
      );

      if (nextIdx === -1 || motion.matches) {
        navigateRef.current(cleanDest);
        window.scrollTo(0, 0);
        return;
      }

      clearHandoff();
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

      targetPath = cleanDest;
      pointerY = 0.5;
      progress = 0;
      targetProgress = 0;
      velocity = 0;
      active = true;
      setPreview({ path: targetPath, dir });
      setOverlayActive(true);
      startTween(1, targetPath, 0.76, false);
    }

    apiRef.current = { triggerRoute };

    const onPointerDown = (e: PointerEvent) => {
      if (tween || motion.matches) return;
      if (!e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0)) return;

      const currentIdx = ROUTE_ORDER.indexOf(
        pathRef.current as (typeof ROUTE_ORDER)[number]
      );
      if (currentIdx === -1) return;

      const targetEl = e.target as HTMLElement | null;
      if (targetEl?.closest(INTERACTIVE_SKIP_SELECTOR)) return;

      drag = {
        id: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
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
          clearHandoff();
          drag.locked = true;
          dir = dx < 0 ? 1 : -1;
          targetPath = ROUTE_ORDER[at(drag.currentIdx + dir)];
          progress = 0;
          targetProgress = 0;
          velocity = 0;
          active = true;
          last = performance.now();
          document.body.style.userSelect = 'none';
          document.body.style.cursor = 'grabbing';
          window.getSelection()?.removeAllRanges();
          setPreview({ path: targetPath, dir });
          setOverlayActive(true);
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
        startTween(1, targetPath, 0.68, true);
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
    };

    const restored = () => {
      if (!canvas) return;
      renderer = createEdgeRenderer(canvas);
      refresh();
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    window.addEventListener('click', onWindowClick, true);
    window.addEventListener('dragstart', onDragStart);
    canvas.addEventListener('webglcontextlost', lost);
    canvas.addEventListener('webglcontextrestored', restored);

    return () => {
      apiRef.current = null;
      clearHandoff();
      if (suppressTimer) window.clearTimeout(suppressTimer);
      restoreBodyInteraction();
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

  const initialClip = preview
    ? preview.dir > 0
      ? 'polygon(100% 0%, 100% 100%, 100% 100%, 100% 0%)'
      : 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)'
    : undefined;

  return (
    <LiquidTransitionContext.Provider value={{ navigateWithLiquid }}>
      {children}

      {preview && (
        <div
          ref={incomingRef}
          className="liquid-incoming-page"
          aria-hidden="true"
          style={{ clipPath: initialClip }}
        >
          <div ref={incomingInnerRef} className="liquid-incoming-page__inner">
            {renderRoutePage(preview.path)}
          </div>
        </div>
      )}

      <div
        className={`liquid-page-overlay${overlayActive ? ' liquid-page-overlay--active' : ''}`}
        aria-hidden="true"
      >
        <canvas ref={canvasRef} className="liquid-page-overlay__canvas" />
      </div>
    </LiquidTransitionContext.Provider>
  );
};

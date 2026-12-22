import React, { useEffect, useRef, useState } from 'react';

const VERT = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// Domain-warped molten liquid bands with film grain matching deltaxstudio.framer.website
const FRAG = `
precision highp float;
varying vec2 v_uv;
uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_mouseActive;

vec3 toLinear(vec3 c) {
  return pow(max(c, vec3(0.0)), vec3(2.2));
}

vec3 toSRGB(vec3 c) {
  return pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
}

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

// Smooth palette matching reference:
// #0b0b0b, #0b0b0b, #0b0b0b, #1e0601, #5a1206, #ff4d1d, #008ee6
vec3 samplePalette(float t) {
  t = clamp(t, 0.0, 1.0);
  vec3 c0 = vec3(0.043, 0.043, 0.043); // #0b0b0b
  vec3 c1 = vec3(0.043, 0.043, 0.043);
  vec3 c2 = vec3(0.118, 0.024, 0.004); // #1e0601
  vec3 c3 = vec3(0.353, 0.071, 0.024); // #5a1206
  vec3 c4 = vec3(1.000, 0.302, 0.114); // #ff4d1d
  vec3 c5 = vec3(0.180, 0.560, 0.990); // bright blue-cobalt blend
  vec3 c6 = vec3(0.000, 0.557, 0.902); // #008ee6

  if (t < 0.28) return mix(c0, c1, t / 0.28);
  if (t < 0.42) return mix(c1, c2, (t - 0.28) / 0.14);
  if (t < 0.56) return mix(c2, c3, (t - 0.42) / 0.14);
  if (t < 0.72) return mix(c3, c4, (t - 0.56) / 0.16);
  if (t < 0.87) return mix(c4, c5, (t - 0.72) / 0.15);
  return mix(c5, c6, (t - 0.87) / 0.13);
}

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0) * 1.45;

  // Gentle mouse ripple offset
  vec2 m = (u_mouse - 0.5) * vec2(aspect, 1.0) * 1.45;
  vec2 dm = p - m;
  float md = length(dm);
  p += normalize(dm + vec2(0.0001)) * exp(-md * 2.4) * 0.12 * u_mouseActive;

  float t = u_time * 0.24;

  // Domain-warped fluid ribbons (matching u_turbIter = 7)
  vec2 q = p * 0.92;
  for (int i = 1; i <= 6; i++) {
    float fi = float(i);
    float freq = 0.85 + fi * 0.22;
    float amp = 0.48 / pow(fi, 0.95);
    q += vec2(
      sin(q.y * freq * 1.6 + t + fi * 1.15) * amp,
      cos(q.x * freq * 1.45 - t * 0.82 + fi * 0.9) * amp
    );
  }

  // Diagonal flowing wave bands
  float band = sin((q.x * 1.1 + q.y * 1.25) * 2.05 + sin(q.y * 1.5 - t * 0.48) * 1.05);
  float val = band * 0.5 + 0.5;
  val = smoothstep(0.05, 0.97, val);

  vec3 col = samplePalette(val);

  // Subtle magenta-periwinkle transition fringe where orange meets electric blue
  float fringe = smoothstep(0.70, 0.82, val) * (1.0 - smoothstep(0.82, 0.94, val));
  col = mix(col, vec3(0.62, 0.36, 0.96), fringe * 0.38);

  // Boost fiery orange glow slightly near mid-high ridge
  float ember = smoothstep(0.50, 0.68, val) * (1.0 - smoothstep(0.68, 0.84, val));
  col = mix(col, vec3(1.0, 0.29, 0.10), ember * 0.45);

  // Exposure & contrast matching u_exposure=1.1, u_contrast=1.1
  col = (col - 0.5) * 1.08 + 0.5;
  col *= 1.08;

  // Film grain dither (u_dither = 0.12, ditherMode = Grain)
  float grain = (hash(gl_FragCoord.xy + fract(u_time * 13.7)) - 0.5) * 0.15;
  // Stronger visible grain in midtones like reference
  float midMask = smoothstep(0.04, 0.32, val) * (1.0 - smoothstep(0.92, 1.0, val) * 0.35);
  col += grain * (0.28 + midMask * 0.95);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export const LiquidGradientCanvas: React.FC<{ className?: string }> = ({ className }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      powerPreference: 'low-power',
    });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'u_resolution');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');
    const uMouseActive = gl.getUniformLocation(prog, 'u_mouseActive');

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, active: 0, targetActive: 0 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5) * 0.72;
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - rect.left) / Math.max(rect.width, 1);
      mouse.ty = 1.0 - (e.clientY - rect.top) / Math.max(rect.height, 1);
      mouse.targetActive = 1;
    };
    const onLeave = () => {
      mouse.targetActive = 0;
    };

    resize();
    window.addEventListener('resize', resize);
    const parent = canvas.parentElement;
    parent?.addEventListener('pointermove', onMove, { passive: true });
    parent?.addEventListener('pointerleave', onLeave, { passive: true });

    let raf = 0;
    let visible = true;
    const obs = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    if (parent) obs.observe(parent);

    const start = performance.now();
    let markedReady = false;

    const render = (now: number) => {
      raf = requestAnimationFrame(render);
      if (!visible) return;
      const t = (now - start) / 1000;
      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.y += (mouse.ty - mouse.y) * 0.08;
      mouse.active += (mouse.targetActive - mouse.active) * 0.06;

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, t + 14.2);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uMouseActive, mouse.active);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (!markedReady) {
        markedReady = true;
        setReady(true);
      }
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      obs.disconnect();
      window.removeEventListener('resize', resize);
      parent?.removeEventListener('pointermove', onMove);
      parent?.removeEventListener('pointerleave', onLeave);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
      style={{
        opacity: ready ? 1 : 0,
        transition: 'opacity 0.9s ease',
      }}
    />
  );
};

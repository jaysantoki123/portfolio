/// <reference types="vite/client" />
import { useEffect, useRef, useState } from "react";

const VERTEX_SHADER = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform sampler2D uHeight;
uniform vec2 uTexel;
varying vec2 vUv;

vec3 calcNormal(vec2 uv) {
  float hL = texture2D(uHeight, uv - vec2(uTexel.x, 0.0)).r;
  float hR = texture2D(uHeight, uv + vec2(uTexel.x, 0.0)).r;
  float hU = texture2D(uHeight, uv - vec2(0.0, uTexel.y)).r;
  float hD = texture2D(uHeight, uv + vec2(0.0, uTexel.y)).r;
  float dx = (hR - hL) * 2.4;
  float dy = (hD - hU) * 2.4;
  return normalize(vec3(-dx, -dy, 1.0));
}

void main() {
  vec3 lightDir = normalize(vec3(-0.55, -0.55, 0.63));
  vec3 halfVec = normalize(lightDir + vec3(0.0, 0.0, 1.0));
  float flatSpec = pow(max(halfVec.z, 0.0), 40.0);

  vec2 chromaOffset = uTexel * 0.25;
  vec3 nR = calcNormal(vUv - chromaOffset);
  vec3 nG = calcNormal(vUv);
  vec3 nB = calcNormal(vUv + chromaOffset);

  float slopeMag = length(nG.xy);
  float activeMask = smoothstep(0.002, 0.025, slopeMag);
  if (activeMask <= 0.0) {
    gl_FragColor = vec4(0.0);
    return;
  }

  float specR = max(pow(max(dot(nR, halfVec), 0.0), 40.0) - flatSpec, 0.0);
  float specG = max(pow(max(dot(nG, halfVec), 0.0), 40.0) - flatSpec, 0.0);
  float specB = max(pow(max(dot(nB, halfVec), 0.0), 40.0) - flatSpec, 0.0);

  vec3 specColor = vec3(specR, specG, specB) * (1.15 * activeMask);
  float specAlpha = min(max(specColor.r, max(specColor.g, specColor.b)), 0.5);

  float ndotl = dot(nG, lightDir);
  float darkAlpha = clamp((lightDir.z - ndotl) * 0.65, 0.0, 1.0) * 0.2 * activeMask;

  float outAlpha = clamp(specAlpha + darkAlpha * (1.0 - specAlpha), 0.0, 0.5);
  vec3 outRgb = min(specColor, vec3(outAlpha));
  gl_FragColor = vec4(outRgb, outAlpha);
}
`;

const PORTRAIT_FRAGMENT_SHADER = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform sampler2D uHeight;
uniform sampler2D uPortrait;
uniform vec2 uTexel;
uniform vec4 uPortraitRect;
uniform vec2 uCoverScale;
uniform vec2 uCoverOffset;
varying vec2 vUv;

void main() {
  vec2 screenUv = uPortraitRect.xy + vUv * uPortraitRect.zw;
  float hL = texture2D(uHeight, screenUv - vec2(uTexel.x, 0.0)).r;
  float hR = texture2D(uHeight, screenUv + vec2(uTexel.x, 0.0)).r;
  float hU = texture2D(uHeight, screenUv - vec2(0.0, uTexel.y)).r;
  float hD = texture2D(uHeight, screenUv + vec2(0.0, uTexel.y)).r;

  vec2 slope = vec2(hR - hL, hD - hU);
  float slopeMag = length(slope);
  float mask = smoothstep(0.001, 0.014, slopeMag);
  vec2 disp = slope * (0.042 * mask);

  vec2 baseUv = uCoverOffset + vUv * uCoverScale;
  float r = texture2D(uPortrait, clamp(baseUv + disp * 1.12, 0.0, 1.0)).r;
  float g = texture2D(uPortrait, clamp(baseUv + disp, 0.0, 1.0)).g;
  float b = texture2D(uPortrait, clamp(baseUv + disp * 0.88, 0.0, 1.0)).b;

  gl_FragColor = vec4(r, g, b, 1.0);
}
`;

const DAMPING = 0.985;
const CALM_THRESHOLD = 0.002;
const CALM_FRAME_LIMIT = 30;
const DROPLET_COUNT = 4;
const DROPLET_LAG = [0.36, 0.27, 0.2, 0.14] as const;
const DROPLET_SIZES = [9, 7, 5, 3.5] as const;
const INTERACTIVE_SELECTOR =
  "a, button, [role='button'], input, textarea, select, .cursor-hover";

interface GlResources {
  gl: WebGLRenderingContext;
  program: WebGLProgram;
  buffer: WebGLBuffer;
  texture: WebGLTexture;
  uTexelLoc: WebGLUniformLocation | null;
}

interface PortraitRefractResources {
  canvas: HTMLCanvasElement;
  gl: WebGLRenderingContext;
  program: WebGLProgram;
  buffer: WebGLBuffer;
  heightTex: WebGLTexture;
  portraitTex: WebGLTexture;
  uTexelLoc: WebGLUniformLocation | null;
  uPortraitRectLoc: WebGLUniformLocation | null;
  uCoverScaleLoc: WebGLUniformLocation | null;
  uCoverOffsetLoc: WebGLUniformLocation | null;
  visible: boolean;
  onScreen: boolean;
}

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function initWebGLResources(canvas: HTMLCanvasElement): GlResources | null {
  const opts: WebGLContextAttributes = {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    powerPreference: "low-power",
    depth: false,
    stencil: false,
    preserveDrawingBuffer: false,
  };
  const gl =
    (canvas.getContext("webgl", opts) as WebGLRenderingContext | null) ||
    (canvas.getContext("experimental-webgl", opts) as WebGLRenderingContext | null);
  if (!gl) return null;

  const vert = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  if (!vert || !frag) {
    if (vert) gl.deleteShader(vert);
    if (frag) gl.deleteShader(frag);
    return null;
  }

  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vert);
    gl.deleteShader(frag);
    return null;
  }
  gl.attachShader(program, vert);
  gl.attachShader(program, frag);
  gl.linkProgram(program);
  gl.deleteShader(vert);
  gl.deleteShader(frag);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  const buffer = gl.createBuffer();
  const texture = gl.createTexture();
  if (!buffer || !texture) {
    if (buffer) gl.deleteBuffer(buffer);
    if (texture) gl.deleteTexture(texture);
    gl.deleteProgram(program);
    return null;
  }

  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW
  );

  const aPosLoc = gl.getAttribLocation(program, "aPos");
  gl.useProgram(program);
  gl.enableVertexAttribArray(aPosLoc);
  gl.vertexAttribPointer(aPosLoc, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const uHeightLoc = gl.getUniformLocation(program, "uHeight");
  const uTexelLoc = gl.getUniformLocation(program, "uTexel");
  gl.uniform1i(uHeightLoc, 0);

  gl.disable(gl.BLEND);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);

  return { gl, program, buffer, texture, uTexelLoc };
}

function initPortraitRefract(
  container: HTMLElement,
  img: HTMLImageElement
): PortraitRefractResources | null {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText =
    "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:0;z-index:2;";

  const opts: WebGLContextAttributes = {
    alpha: false,
    antialias: false,
    powerPreference: "low-power",
    depth: false,
    stencil: false,
    preserveDrawingBuffer: false,
  };
  const gl =
    (canvas.getContext("webgl", opts) as WebGLRenderingContext | null) ||
    (canvas.getContext("experimental-webgl", opts) as WebGLRenderingContext | null);
  if (!gl) return null;

  const vert = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const frag = compileShader(gl, gl.FRAGMENT_SHADER, PORTRAIT_FRAGMENT_SHADER);
  if (!vert || !frag) {
    if (vert) gl.deleteShader(vert);
    if (frag) gl.deleteShader(frag);
    return null;
  }

  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vert);
    gl.deleteShader(frag);
    return null;
  }
  gl.attachShader(program, vert);
  gl.attachShader(program, frag);
  gl.linkProgram(program);
  gl.deleteShader(vert);
  gl.deleteShader(frag);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  const buffer = gl.createBuffer();
  const heightTex = gl.createTexture();
  const portraitTex = gl.createTexture();
  if (!buffer || !heightTex || !portraitTex) {
    if (buffer) gl.deleteBuffer(buffer);
    if (heightTex) gl.deleteTexture(heightTex);
    if (portraitTex) gl.deleteTexture(portraitTex);
    gl.deleteProgram(program);
    return null;
  }

  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW
  );

  const aPosLoc = gl.getAttribLocation(program, "aPos");
  gl.useProgram(program);
  gl.enableVertexAttribArray(aPosLoc);
  gl.vertexAttribPointer(aPosLoc, 2, gl.FLOAT, false, 0, 0);

  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);

  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, heightTex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, portraitTex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);

  gl.uniform1i(gl.getUniformLocation(program, "uHeight"), 0);
  gl.uniform1i(gl.getUniformLocation(program, "uPortrait"), 1);

  const uTexelLoc = gl.getUniformLocation(program, "uTexel");
  const uPortraitRectLoc = gl.getUniformLocation(program, "uPortraitRect");
  const uCoverScaleLoc = gl.getUniformLocation(program, "uCoverScale");
  const uCoverOffsetLoc = gl.getUniformLocation(program, "uCoverOffset");

  container.appendChild(canvas);

  return {
    canvas,
    gl,
    program,
    buffer,
    heightTex,
    portraitTex,
    uTexelLoc,
    uPortraitRectLoc,
    uCoverScaleLoc,
    uCoverOffsetLoc,
    visible: false,
    onScreen: true,
  };
}

export const WaterCursor = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dropletRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [label, setLabel] = useState("");
  const [webglReady, setWebglReady] = useState(true);

  const hoverRef = useRef(false);
  const clickingRef = useRef(false);
  const visibleRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const isLowEnd =
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency > 0 &&
      navigator.hardwareConcurrency <= 4;

    const renderScale = 0.5;
    const targetCells = isLowEnd ? 3600 : 14400;

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let cols = 160;
    let rows = 90;
    let total = cols * rows;

    let prev = new Float32Array(total);
    let curr = new Float32Array(total);
    let next = new Float32Array(total);
    let texData = new Uint8Array(total);

    let resources = initWebGLResources(canvas);
    if (!resources) {
      setWebglReady(false);
      return;
    }

    const portraitContainer = document.querySelector<HTMLElement>(
      '[data-water-refract="portrait"]'
    );
    const portraitImg = portraitContainer?.querySelector("img") ?? null;
    let portraitRes: PortraitRefractResources | null = null;

    const syncPortraitMetrics = () => {
      if (!portraitRes || !portraitContainer || !portraitImg) return;
      const rect = portraitContainer.getBoundingClientRect();
      const onScreen =
        rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < vh;
      portraitRes.onScreen = onScreen;
      if (!onScreen) return;

      const cw = Math.max(1, Math.floor(rect.width * renderScale));
      const ch = Math.max(1, Math.floor(rect.height * renderScale));
      if (portraitRes.canvas.width !== cw || portraitRes.canvas.height !== ch) {
        portraitRes.canvas.width = cw;
        portraitRes.canvas.height = ch;
        portraitRes.gl.viewport(0, 0, cw, ch);
      }

      const boxAspect = rect.width / rect.height;
      const imgAspect =
        portraitImg.naturalWidth > 0 && portraitImg.naturalHeight > 0
          ? portraitImg.naturalWidth / portraitImg.naturalHeight
          : boxAspect;

      let scaleX = 1;
      let scaleY = 1;
      let offsetX = 0;
      if (imgAspect > boxAspect) {
        scaleX = boxAspect / imgAspect;
        offsetX = (1 - scaleX) * 0.5;
      } else {
        scaleY = imgAspect / boxAspect;
      }

      const { gl, uTexelLoc, uPortraitRectLoc, uCoverScaleLoc, uCoverOffsetLoc } = portraitRes;
      gl.uniform2f(uTexelLoc, 1 / cols, 1 / rows);
      gl.uniform4f(
        uPortraitRectLoc,
        rect.left / vw,
        rect.top / vh,
        rect.width / vw,
        rect.height / vh
      );
      gl.uniform2f(uCoverScaleLoc, scaleX, scaleY);
      gl.uniform2f(uCoverOffsetLoc, offsetX, 0);
    };

    const attachPortrait = () => {
      if (!portraitContainer || !portraitImg || portraitRes) return;
      if (!portraitImg.complete || portraitImg.naturalWidth === 0) return;
      portraitRes = initPortraitRefract(portraitContainer, portraitImg);
      syncPortraitMetrics();
    };

    if (portraitImg) {
      if (portraitImg.complete && portraitImg.naturalWidth > 0) {
        attachPortrait();
      } else {
        portraitImg.addEventListener("load", attachPortrait, { once: true });
      }
    }

    let contextLost = false;
    let paused = document.hidden;
    let waterRafId = 0;
    let cursorRafId = 0;
    let calmFrames = 0;
    let simWarned = false;

    const resize = () => {
      vw = Math.max(1, window.innerWidth);
      vh = Math.max(1, window.innerHeight);

      canvas.width = Math.max(1, Math.floor(vw * renderScale));
      canvas.height = Math.max(1, Math.floor(vh * renderScale));

      const aspect = Math.max(0.25, vw / vh);
      cols = Math.max(24, Math.round(Math.sqrt(targetCells * aspect)));
      rows = Math.max(24, Math.round(cols / aspect));
      total = cols * rows;

      prev = new Float32Array(total);
      curr = new Float32Array(total);
      next = new Float32Array(total);
      texData = new Uint8Array(total);

      if (resources && !contextLost) {
        const { gl, texture, uTexelLoc } = resources;
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(uTexelLoc, 1 / cols, 1 / rows);
        // Warm up GPU shader pipeline with a calm flat frame, then clear to transparent
        texData.fill(128);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.LUMINANCE,
          cols,
          rows,
          0,
          gl.LUMINANCE,
          gl.UNSIGNED_BYTE,
          texData
        );
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        gl.clear(gl.COLOR_BUFFER_BIT);
      }
      syncPortraitMetrics();
    };

    resize();

    const clearCanvas = () => {
      if (resources && !contextLost) {
        resources.gl.clearColor(0, 0, 0, 0);
        resources.gl.clear(resources.gl.COLOR_BUFFER_BIT);
      }
      if (portraitRes && portraitRes.visible) {
        portraitRes.visible = false;
        portraitRes.canvas.style.opacity = "0";
      }
    };

    const stopWaterLoop = () => {
      if (waterRafId) {
        window.cancelAnimationFrame(waterRafId);
        waterRafId = 0;
      }
    };

    const addImpulse = (px: number, py: number, radius: number, strength: number) => {
      const gx = Math.round((px / vw) * (cols - 1));
      const gy = Math.round((py / vh) * (rows - 1));
      const r2 = radius * radius;
      const twoSigma2 = 2 * radius * 0.45 * (radius * 0.45);

      const minY = Math.max(1, gy - radius);
      const maxY = Math.min(rows - 2, gy + radius);
      const minX = Math.max(1, gx - radius);
      const maxX = Math.min(cols - 2, gx + radius);

      for (let y = minY; y <= maxY; y++) {
        const dy = y - gy;
        const dy2 = dy * dy;
        const row = y * cols;
        for (let x = minX; x <= maxX; x++) {
          const dx = x - gx;
          const d2 = dx * dx + dy2;
          if (d2 > r2) continue;
          const idx = row + x;
          const val = curr[idx] - strength * Math.exp(-d2 / twoSigma2);
          curr[idx] = val < -1 ? -1 : val > 1 ? 1 : val;
        }
      }
      calmFrames = 0;
    };

    const stepWater = () => {
      waterRafId = 0;
      if (paused || contextLost || !resources) return;

      const t0 = import.meta.env.DEV ? performance.now() : 0;

      let maxAbs = 0;
      for (let y = 1; y < rows - 1; y++) {
        const row = y * cols;
        for (let x = 1; x < cols - 1; x++) {
          const i = row + x;
          const avg = (curr[i - 1] + curr[i + 1] + curr[i - cols] + curr[i + cols]) * 0.25;
          let val = (avg * 2 - prev[i]) * DAMPING;
          if (val > 1) val = 1;
          else if (val < -1) val = -1;
          next[i] = val;
          const a = val < 0 ? -val : val;
          if (a > maxAbs) maxAbs = a;
        }
      }

      const tmp = prev;
      prev = curr;
      curr = next;
      next = tmp;

      for (let i = 0; i < total; i++) {
        let packed = (curr[i] * 127 + 128) | 0;
        if (packed < 0) packed = 0;
        else if (packed > 255) packed = 255;
        texData[i] = packed;
      }

      if (import.meta.env.DEV) {
        const elapsed = performance.now() - t0;
        if (!simWarned && elapsed > 2) {
          simWarned = true;
          console.warn(`[WaterCursor] CPU simulation took ${elapsed.toFixed(2)}ms (>2ms target)`);
        }
      }

      if (maxAbs < CALM_THRESHOLD) {
        calmFrames++;
        if (calmFrames >= CALM_FRAME_LIMIT) {
          prev.fill(0);
          curr.fill(0);
          next.fill(0);
          clearCanvas();
          return;
        }
      } else {
        calmFrames = 0;
      }

      const { gl, texture } = resources;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.LUMINANCE,
        cols,
        rows,
        0,
        gl.LUMINANCE,
        gl.UNSIGNED_BYTE,
        texData
      );
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (portraitRes && portraitRes.onScreen) {
        if (!portraitRes.visible) {
          portraitRes.visible = true;
          portraitRes.canvas.style.opacity = "1";
        }
        const pgl = portraitRes.gl;
        pgl.activeTexture(pgl.TEXTURE0);
        pgl.bindTexture(pgl.TEXTURE_2D, portraitRes.heightTex);
        pgl.texImage2D(
          pgl.TEXTURE_2D,
          0,
          pgl.LUMINANCE,
          cols,
          rows,
          0,
          pgl.LUMINANCE,
          pgl.UNSIGNED_BYTE,
          texData
        );
        pgl.drawArrays(pgl.TRIANGLE_STRIP, 0, 4);
      } else if (portraitRes && portraitRes.visible) {
        portraitRes.visible = false;
        portraitRes.canvas.style.opacity = "0";
      }

      waterRafId = window.requestAnimationFrame(stepWater);
    };

    const startWaterLoop = () => {
      if (!waterRafId && !paused && !contextLost && resources) {
        waterRafId = window.requestAnimationFrame(stepWater);
      }
    };

    // Liquid cursor state (no React state updates per frame)
    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let velX = 0;
    let velY = 0;
    let currentSize = 36;
    let hasMoved = false;
    let lastImpulseX = 0;
    let lastImpulseY = 0;

    const dropX = new Float32Array(DROPLET_COUNT);
    const dropY = new Float32Array(DROPLET_COUNT);
    dropX.fill(-100);
    dropY.fill(-100);

    const stopCursorLoop = () => {
      if (cursorRafId) {
        window.cancelAnimationFrame(cursorRafId);
        cursorRafId = 0;
      }
    };

    const stepCursor = () => {
      cursorRafId = 0;
      if (paused || !visibleRef.current) return;

      const prevRingX = ringX;
      const prevRingY = ringY;
      ringX += (targetX - ringX) * 0.28;
      ringY += (targetY - ringY) * 0.28;

      velX = velX * 0.55 + (ringX - prevRingX) * 0.45;
      velY = velY * 0.55 + (ringY - prevRingY) * 0.45;
      const speed = Math.hypot(velX, velY);

      const targetSize = hoverRef.current ? 60 : clickingRef.current ? 28 : 36;
      currentSize += (targetSize - currentSize) * 0.22;

      const stretch = hoverRef.current ? 0 : Math.min(0.45, speed * 0.025);
      const sx = 1 + stretch;
      const sy = 1 / sx;
      const angle =
        !hoverRef.current && speed > 0.25 ? (Math.atan2(velY, velX) * 180) / Math.PI : 0;

      const ringEl = ringRef.current;
      if (ringEl) {
        ringEl.style.width = `${currentSize.toFixed(1)}px`;
        ringEl.style.height = `${currentSize.toFixed(1)}px`;
        ringEl.style.transform = `translate3d(${(ringX - currentSize * 0.5).toFixed(2)}px, ${(ringY - currentSize * 0.5).toFixed(2)}px, 0) rotate(${angle.toFixed(1)}deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
      }

      let leadX = ringX;
      let leadY = ringY;
      let maxDropDist = 0;
      const dropletVis = Math.min(1, Math.max(0, (speed - 0.3) / 4));

      for (let i = 0; i < DROPLET_COUNT; i++) {
        const lag = DROPLET_LAG[i];
        dropX[i] += (leadX - dropX[i]) * lag;
        dropY[i] += (leadY - dropY[i]) * lag;
        const ddx = leadX - dropX[i];
        const ddy = leadY - dropY[i];
        const dist = Math.hypot(ddx, ddy);
        if (dist > maxDropDist) maxDropDist = dist;

        const el = dropletRefs.current[i];
        if (el) {
          const size = DROPLET_SIZES[i];
          const vis = visibleRef.current ? dropletVis : 0;
          const s = vis * (clickingRef.current ? 0.8 : 1);
          el.style.opacity = vis.toFixed(2);
          el.style.transform = `translate3d(${(dropX[i] - size * 0.5).toFixed(2)}px, ${(dropY[i] - size * 0.5).toFixed(2)}px, 0) scale(${s.toFixed(2)})`;
        }
        leadX = dropX[i];
        leadY = dropY[i];
      }

      const settled =
        Math.abs(targetX - ringX) < 0.08 &&
        Math.abs(targetY - ringY) < 0.08 &&
        Math.abs(targetSize - currentSize) < 0.1 &&
        speed < 0.08 &&
        maxDropDist < 0.15;

      if (!settled) {
        cursorRafId = window.requestAnimationFrame(stepCursor);
      }
    };

    const startCursorLoop = () => {
      if (!cursorRafId && !paused && visibleRef.current) {
        cursorRafId = window.requestAnimationFrame(stepCursor);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const x = e.clientX;
      const y = e.clientY;

      if (!hasMoved) {
        hasMoved = true;
        targetX = x;
        targetY = y;
        ringX = x;
        ringY = y;
        lastImpulseX = x;
        lastImpulseY = y;
        dropX.fill(x);
        dropY.fill(y);
      }

      if (!visibleRef.current) {
        visibleRef.current = true;
        document.documentElement.classList.add("water-cursor-active");
        setVisible(true);
      }

      targetX = x;
      targetY = y;
      startCursorLoop();

      const dx = x - lastImpulseX;
      const dy = y - lastImpulseY;
      const dist = Math.hypot(dx, dy);
      if (dist >= 2) {
        lastImpulseX = x;
        lastImpulseY = y;
        const strength = Math.min(0.45, dist * 0.012);
        addImpulse(x, y, 3, strength);
        startWaterLoop();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      clickingRef.current = true;
      startCursorLoop();
      addImpulse(e.clientX, e.clientY, 6, 1);
      startWaterLoop();
    };

    const onPointerUp = () => {
      clickingRef.current = false;
      startCursorLoop();
    };

    const onMouseLeave = () => {
      visibleRef.current = false;
      document.documentElement.classList.remove("water-cursor-active");
      setVisible(false);
      stopWaterLoop();
      stopCursorLoop();
    };

    const onMouseEnter = () => {
      if (hasMoved && !document.hidden) {
        visibleRef.current = true;
        document.documentElement.classList.add("water-cursor-active");
        setVisible(true);
        startCursorLoop();
        if (calmFrames < CALM_FRAME_LIMIT) {
          startWaterLoop();
        }
      }
    };

    const onVisibilityChange = () => {
      paused = document.hidden;
      if (paused) {
        stopWaterLoop();
        stopCursorLoop();
      } else {
        if (visibleRef.current) startCursorLoop();
        if (calmFrames < CALM_FRAME_LIMIT) startWaterLoop();
      }
    };

    const onOver = (e: Event) => {
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(INTERACTIVE_SELECTOR);
      if (interactive) {
        hoverRef.current = true;
        setHovered(true);
        const cursorLabel =
          interactive.getAttribute("data-cursor") ||
          interactive.getAttribute("aria-label") ||
          "";
        setLabel(cursorLabel);
        startCursorLoop();
      }
    };

    const onOut = (e: Event) => {
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(INTERACTIVE_SELECTOR);
      if (interactive) {
        hoverRef.current = false;
        setHovered(false);
        setLabel("");
        startCursorLoop();
      }
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      stopWaterLoop();
    };

    const onContextRestored = () => {
      contextLost = false;
      resources = initWebGLResources(canvas);
      if (!resources) {
        setWebglReady(false);
        return;
      }
      const { gl, uTexelLoc } = resources;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uTexelLoc, 1 / cols, 1 / rows);
      if (calmFrames < CALM_FRAME_LIMIT) {
        startWaterLoop();
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", syncPortraitMetrics, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave, { passive: true });
    document.addEventListener("mouseenter", onMouseEnter, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseout", onOut, { passive: true });
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);

    return () => {
      stopWaterLoop();
      stopCursorLoop();
      document.documentElement.classList.remove("water-cursor-active");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", syncPortraitMetrics);
      portraitImg?.removeEventListener("load", attachPortrait);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);

      if (resources) {
        const { gl, program, buffer, texture } = resources;
        gl.deleteTexture(texture);
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        resources = null;
      }

      if (portraitRes) {
        const { gl, program, buffer, heightTex, portraitTex, canvas: pCanvas } = portraitRes;
        gl.deleteTexture(heightTex);
        gl.deleteTexture(portraitTex);
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        pCanvas.remove();
        portraitRes = null;
      }
    };
  }, []);

  if (!webglReady) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9990] h-full w-full"
      />

      {DROPLET_SIZES.map((size, i) => (
        <div
          key={i}
          ref={(el) => {
            dropletRefs.current[i] = el;
          }}
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-[9997] rounded-full border-[1.5px] border-ink bg-lime/85"
          style={{
            width: `${size}px`,
            height: `${size}px`,
            opacity: 0,
            boxShadow: "0 0 0 1px rgba(242, 239, 232, 0.78)",
          }}
        />
      ))}

      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9998] flex items-center justify-center rounded-full border-[1.5px] transition-[background-color,border-color] duration-150"
        style={{
          width: "36px",
          height: "36px",
          opacity: visible ? 1 : 0,
          borderColor: hovered ? "var(--color-ink)" : "rgba(11, 11, 15, 0.78)",
          backgroundColor: hovered
            ? label
              ? "rgba(216, 255, 62, 0.92)"
              : "rgba(216, 255, 62, 0.28)"
            : "transparent",
          boxShadow: "0 0 0 1.5px rgba(242, 239, 232, 0.8)",
        }}
      >
        {hovered && label && (
          <span className="whitespace-nowrap font-mono text-[8px] font-semibold uppercase tracking-[0.12em] text-ink">
            {label}
          </span>
        )}
      </div>
    </>
  );
};

export default WaterCursor;

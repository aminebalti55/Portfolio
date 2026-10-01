"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import styles from "./PersonalSignature.module.css";

const vertexSource = `
  attribute vec3 aPosition;
  attribute vec3 aColor;
  attribute float aSeed;
  attribute float aLight;
  uniform vec2 uResolution;
  uniform vec2 uPointer;
  uniform float uTime;
  uniform float uReveal;
  uniform float uDpr;
  uniform float uMotion;
  uniform float uPulse;
  uniform float uScroll;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float scale = min(uResolution.x / 1.14, uResolution.y / .88);
    float angle = -.28 + (sin(uTime * .19) * .12 + uScroll * .4) * uMotion + (1.0 - uReveal) * .7;
    vec3 model = aPosition;
    model.x = aPosition.x * cos(angle) + aPosition.z * sin(angle);
    model.z = -aPosition.x * sin(angle) + aPosition.z * cos(angle);
    vec2 p = vec2(model.x, model.y + model.z * .22) * scale;
    float loose = 1.0 - uReveal;
    p.x += sin(aSeed * 63.0 + uTime * .12) * loose * scale * .7;
    p.y += cos(aSeed * 41.0 + uTime * .1) * loose * scale * .3;
    p.y += sin(uTime * .5) * 7.0 * uMotion;
    vec2 delta = p - uPointer;
    float distance = length(delta);
    float influence = pow(max(0.0, 1.0 - distance / (scale * .18)), 2.0);
    p += delta / max(distance, 1.0) * influence * scale * (.07 + uPulse * .14) * uMotion;
    p.x += sin(aSeed * 123.0) * uPulse * scale * .022 * uMotion;
    p.y += cos(aSeed * 93.0) * uPulse * scale * .022 * uMotion;
    gl_Position = vec4(p / uResolution * 2.0, 0.0, 1.0);
    gl_PointSize = (2.0 + aLight * .9) * uDpr * clamp(scale / 650.0, .7, 1.5);
    vColor = aColor;
    vAlpha = (.65 + aLight * .35) * (.35 + .65 * uReveal);
  }
`;
const fragmentSource = `
  precision mediump float;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - .5);
    gl_FragColor = vec4(vColor, (1.0 - smoothstep(.3, .5, d)) * vAlpha);
  }
`;

/** Extrudes the original M/ mark into a live GPU particle sculpture. */
function useParticleMark(section: React.RefObject<HTMLElement | null>, canvas: React.RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const node = canvas.current;
    const root = section.current;
    if (!node || !root) return;
    const gl = node.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: false });
    if (!gl) return;
    let disposed = false;
    let frame = 0;
    let visible = false;
    let ready = false;
    let width = 1;
    let height = 1;
    let dpr = 1;
    let count = 0;
    let reveal = 0;
    let pulse = 0;
    let lastTime = 0;
    let elapsed = 0;
    const pointer = { x: 10000, y: 10000 };
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const shaders: WebGLShader[] = [];
    const buffers: WebGLBuffer[] = [];
    const program = gl.createProgram();
    if (!program) return;
    for (const [type, source] of [[gl.VERTEX_SHADER, vertexSource], [gl.FRAGMENT_SHADER, fragmentSource]] as const) {
      const shader = gl.createShader(type);
      if (!shader) { gl.deleteProgram(program); return; }
      shaders.push(shader);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      shaders.forEach(shader => gl.deleteShader(shader));
      gl.deleteProgram(program);
      return;
    }
    gl.useProgram(program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    const uniforms = Object.fromEntries(["uResolution", "uPointer", "uTime", "uReveal", "uDpr", "uMotion", "uPulse", "uScroll"].map(name => [name, gl.getUniformLocation(program, name)]));

    function draw(time: number) {
      frame = 0;
      if (disposed || !ready || !visible || document.hidden) return;
      const dt = Math.min((time - lastTime) / 1000, .05);
      lastTime = time;
      elapsed += dt;
      const bounds = root!.getBoundingClientRect();
      const target = motion.matches ? 1 : Math.min(1, Math.max(0, (window.innerHeight - bounds.top) / (window.innerHeight * .85)));
      reveal += (target - reveal) * Math.min(1, dt * 5);
      pulse *= Math.exp(-dt * 2.8);
      gl!.clearColor(0, 0, 0, 0);
      gl!.clear(gl!.COLOR_BUFFER_BIT);
      gl!.uniform2f(uniforms.uResolution, width, height);
      gl!.uniform2f(uniforms.uPointer, pointer.x, pointer.y);
      gl!.uniform1f(uniforms.uTime, elapsed);
      gl!.uniform1f(uniforms.uReveal, motion.matches ? 1 : reveal);
      gl!.uniform1f(uniforms.uMotion, motion.matches ? 0 : 1);
      gl!.uniform1f(uniforms.uDpr, dpr);
      gl!.uniform1f(uniforms.uPulse, pulse);
      gl!.uniform1f(uniforms.uScroll, Math.min(1, Math.max(0, -bounds.top / Math.max(1, bounds.height - window.innerHeight))));
      gl!.drawArrays(gl!.POINTS, 0, count);
      if (!motion.matches) frame = requestAnimationFrame(draw);
    }
    function start() {
      if (!frame && ready && visible && !document.hidden && !disposed) {
        lastTime = performance.now();
        frame = requestAnimationFrame(draw);
      }
    }
    function resize() {
      const bounds = node!.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      node!.width = Math.round(width * dpr);
      node!.height = Math.round(height * dpr);
      gl!.viewport(0, 0, node!.width, node!.height);
      start();
    }
    function move(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      const bounds = node!.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left - width / 2;
      pointer.y = height / 2 - (event.clientY - bounds.top);
    }
    function leave() { pointer.x = pointer.y = 10000; }
    function scatter() { pulse = 1; start(); }
    function visibility() {
      if (document.hidden) { cancelAnimationFrame(frame); frame = 0; }
      else start();
    }
    function contextLost(event: Event) {
      event.preventDefault();
      ready = false;
      root!.removeAttribute("data-particles-ready");
      cancelAnimationFrame(frame);
      frame = 0;
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else { cancelAnimationFrame(frame); frame = 0; }
    }, { rootMargin: "100px" });
    observer.observe(root);
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(node);
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerleave", leave);
    node.addEventListener("pointerdown", scatter);
    node.addEventListener("webglcontextlost", contextLost);
    root.addEventListener("particle-burst", scatter);
    document.addEventListener("visibilitychange", visibility);
    motion.addEventListener("change", start);

    const mark = new window.Image();
    mark.onload = () => {
      if (disposed) return;
      const sampler = document.createElement("canvas");
      sampler.width = 440;
      sampler.height = 440;
      const ctx = sampler.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;
      ctx.drawImage(mark, 0, 0, sampler.width, sampler.height);
      const pixels = ctx.getImageData(0, 0, sampler.width, sampler.height).data;
      const positions: number[] = [], colors: number[] = [], seeds: number[] = [], lights: number[] = [];
      const layers = window.matchMedia("(pointer: coarse)").matches ? 3 : 5;
      for (let y = 0; y < sampler.height; y += 2) {
        for (let x = 0; x < sampler.width; x += 2) {
          const i = (y * sampler.width + x) * 4;
          if (pixels[i + 3] < 100) continue;
          const luminance = (pixels[i] * .299 + pixels[i + 1] * .587 + pixels[i + 2] * .114) / 255;
          if (luminance < .2) continue;
          const seed = ((x * 127.1 + y * 311.7) % 997) / 997;
          const orange = pixels[i] > pixels[i + 1] * 1.5;
          for (let layer = 0; layer < layers; layer++) {
            const light = layer === layers - 1 ? 1 : .35;
            positions.push((x - 237 + (seed - .5)) / 440, (220 - y) / 440, (layer / (layers - 1) - .5) * .2);
            colors.push(light, (orange ? .23 : .74) * light, (orange ? .045 : .48) * light);
            seeds.push(seed + layer * .13);
            lights.push(light);
          }
        }
      }
      count = seeds.length;
      for (const [name, data, size] of [["aPosition", positions, 3], ["aColor", colors, 3], ["aSeed", seeds, 1], ["aLight", lights, 1]] as const) {
        const buffer = gl.createBuffer();
        if (!buffer) return;
        buffers.push(buffer);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
        const attribute = gl.getAttribLocation(program, name);
        gl.enableVertexAttribArray(attribute);
        gl.vertexAttribPointer(attribute, size, gl.FLOAT, false, 0, 0);
      }
      ready = true;
      root.setAttribute("data-particles-ready", "true");
      resize();
      start();
    };
    mark.src = "/mab-icon.svg";

    return () => {
      disposed = true;
      mark.onload = null;
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerleave", leave);
      node.removeEventListener("pointerdown", scatter);
      node.removeEventListener("webglcontextlost", contextLost);
      root.removeEventListener("particle-burst", scatter);
      root.removeAttribute("data-particles-ready");
      document.removeEventListener("visibilitychange", visibility);
      motion.removeEventListener("change", start);
      buffers.forEach(buffer => gl.deleteBuffer(buffer));
      shaders.forEach(shader => gl.deleteShader(shader));
      gl.deleteProgram(program);
    };
  }, [section, canvas]);
}

export function PersonalSignature() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  useParticleMark(section, canvas);

  return <section ref={section} className={styles.section} id="build-together" aria-labelledby="signature-title">
    <div className={styles.scene}>
      <div className={styles.topline}><span>THE PERSON IN THE PIXELS</span><span>TUNIS, TN · WORKING WORLDWIDE</span></div>
      <div className={styles.art}>
        <Image className={styles.fallback} src="/mab-icon.svg" alt="" fill sizes="(max-width: 700px) 100vw, 65vw" />
        <canvas ref={canvas} role="img" aria-label="Amine's M slash monogram sculpted from warm particles, assembling and gently turning as you scroll" />
      </div>
      <div className={styles.copy}>
        <h2 id="signature-title">I put myself<br />into <em>the work.</em></h2>
        <div className={styles.note}>
          <p>I&apos;m Amine. I design it, build it, break it,<br className={styles.desktopBreak} /> and keep going until it feels right.</p>
          <p>When we work together, that&apos;s who you get.</p>
          <a href="#contact">Let&apos;s make something matter <ArrowUpRight size={20} /></a>
        </div>
      </div>
      <div className={styles.bottomline}>
        <div className={styles.signature}><Image src="/mab-icon.svg" width={44} height={44} alt="" /><span><strong>Amine Balti</strong><small>Product engineer. Detail person.</small></span></div>
        <button type="button" className={styles.replay} onClick={() => section.current?.dispatchEvent(new Event("particle-burst"))}><span aria-hidden="true">↗</span> Stir the particles</button>
      </div>
    </div>
  </section>;
}

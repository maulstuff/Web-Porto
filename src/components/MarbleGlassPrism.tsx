"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { ThemeMode } from "@/components/ThemeProvider";

export type PrismShape = "hexagon" | "diamond" | "torus" | "heart";

interface MarbleGlassPrismProps {
  shape: PrismShape;
  theme: ThemeMode;
}

const VERTEX_SHADER = /* glsl */ `
  varying vec3 vViewNormal;
  varying vec3 vViewPosition;
  varying vec2 vLocalPos;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    vViewNormal = normalize(normalMatrix * normal);
    vLocalPos = position.xy;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uBackTex;
  uniform vec2 uResolution;
  uniform float uIsDark;

  varying vec3 vViewNormal;
  varying vec3 vViewPosition;
  varying vec2 vLocalPos;

  void main() {
    vec2 screenUv = gl_FragCoord.xy / uResolution;
    vec3 N = normalize(vViewNormal);
    vec3 V = normalize(vViewPosition);

    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 2.8);
    float edgeFactor = smoothstep(0.18, 0.96, 1.0 - ndotv);

    // Optical refraction vector: subtle magnification on face, strong bend on bevels
    vec2 lensCurve = vLocalPos * 0.018;
    vec2 refractBase = -N.xy * (0.018 + edgeFactor * 0.095) - lensCurve;

    // Tight crisp 2-3px chromatic fringe on flat face, vivid prismatic split on bevels
    float spread = 0.0026 + pow(edgeFactor, 1.5) * 0.018;
    vec2 dir = normalize(N.xy + vec2(0.35, 0.18));

    vec2 uvR  = clamp(screenUv + refractBase + dir * (spread * 1.15), 0.001, 0.999);
    vec2 uvO  = clamp(screenUv + refractBase + dir * (spread * 0.55), 0.001, 0.999);
    vec2 uvG  = clamp(screenUv + refractBase, 0.001, 0.999);
    vec2 uvC  = clamp(screenUv + refractBase - dir * (spread * 0.55), 0.001, 0.999);
    vec2 uvB  = clamp(screenUv + refractBase - dir * (spread * 1.15), 0.001, 0.999);

    vec3 colR = texture2D(uBackTex, uvR).rgb;
    vec3 colO = texture2D(uBackTex, uvO).rgb;
    vec3 colG = texture2D(uBackTex, uvG).rgb;
    vec3 colC = texture2D(uBackTex, uvC).rgb;
    vec3 colB = texture2D(uBackTex, uvB).rgb;

    vec3 refracted;
    refracted.r = colR.r * 0.72 + colO.r * 0.28;
    refracted.g = colO.g * 0.18 + colG.g * 0.64 + colC.g * 0.18;
    refracted.b = colC.b * 0.28 + colB.b * 0.72;

    // Keep text crisp and boost saturation on spectral fringes
    float lum = dot(refracted, vec3(0.299, 0.587, 0.114));
    refracted = mix(vec3(lum), refracted, 1.48);

    // Physical thick-bevel glass side shading & specular reflections
    vec3 L1 = normalize(vec3(-0.55, 0.8, 0.9));
    vec3 L2 = normalize(vec3(0.7, -0.5, 0.6));
    vec3 H1 = normalize(L1 + V);
    vec3 H2 = normalize(L2 + V);

    float spec1 = pow(max(dot(N, H1), 0.0), 72.0);
    float spec2 = pow(max(dot(N, H2), 0.0), 36.0);

    // Subtle cool-grey glass body thickness on the beveled side walls
    vec3 sideTint = mix(vec3(0.84, 0.86, 0.89), vec3(0.16, 0.19, 0.24), uIsDark);
    float sideShade = smoothstep(0.5, 0.95, 1.0 - ndotv) * (0.42 - 0.15 * max(N.y, 0.0));
    vec3 color = mix(refracted, sideTint, sideShade);

    // Crisp rim reflection + studio speculars
    vec3 rimColor = mix(vec3(1.0), vec3(0.82, 0.9, 1.0), uIsDark);
    color += rimColor * (spec1 * 0.48 + spec2 * 0.2 + fresnel * 0.24);

    // Subtle inner outline on grazing edges (defines crystal hexagon silhouette on light bg)
    float silhouette = smoothstep(0.76, 0.98, 1.0 - ndotv);
    color = mix(color, mix(vec3(0.52, 0.55, 0.6), vec3(0.9, 0.94, 1.0), uIsDark), silhouette * 0.34);

    gl_FragColor = vec4(color, 1.0);
  }
`;

function createRoundedHexagonShape(radius: number, cornerRadius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const pts: THREE.Vector2[] = [];

  // Flat top & bottom horizontal edges (angles 0, 60, 120, 180, 240, 300 deg)
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    pts.push(new THREE.Vector2(Math.cos(angle) * radius, Math.sin(angle) * radius));
  }

  for (let i = 0; i < 6; i++) {
    const prev = pts[(i + 5) % 6];
    const curr = pts[i];
    const next = pts[(i + 1) % 6];

    const v1 = new THREE.Vector2().subVectors(prev, curr).normalize().multiplyScalar(cornerRadius);
    const v2 = new THREE.Vector2().subVectors(next, curr).normalize().multiplyScalar(cornerRadius);

    const startPt = new THREE.Vector2().addVectors(curr, v1);
    const endPt = new THREE.Vector2().addVectors(curr, v2);

    if (i === 0) shape.moveTo(startPt.x, startPt.y);
    else shape.lineTo(startPt.x, startPt.y);

    shape.quadraticCurveTo(curr.x, curr.y, endPt.x, endPt.y);
  }
  shape.closePath();
  return shape;
}

function createGeometry(shape: PrismShape): THREE.BufferGeometry {
  if (shape === "diamond") {
    return new THREE.OctahedronGeometry(0.74, 0);
  }

  if (shape === "torus") {
    return new THREE.TorusGeometry(0.56, 0.22, 40, 80);
  }

  if (shape === "heart") {
    const s = new THREE.Shape();
    s.moveTo(0, 0.2);
    s.bezierCurveTo(0, 0.52, -0.46, 0.64, -0.64, 0.26);
    s.bezierCurveTo(-0.82, -0.1, -0.34, -0.52, 0, -0.76);
    s.bezierCurveTo(0.34, -0.52, 0.82, -0.1, 0.64, 0.26);
    s.bezierCurveTo(0.46, 0.64, 0, 0.52, 0, 0.2);

    const geom = new THREE.ExtrudeGeometry(s, {
      depth: 0.22,
      bevelEnabled: true,
      bevelSegments: 14,
      steps: 1,
      bevelSize: 0.09,
      bevelThickness: 0.11,
    });
    geom.center();
    geom.computeVertexNormals();
    return geom;
  }

  // Exact Marble compact flat-top rounded-corner glass hexagon
  const hex = createRoundedHexagonShape(0.68, 0.12);
  const geom = new THREE.ExtrudeGeometry(hex, {
    depth: 0.22,
    bevelEnabled: true,
    bevelSegments: 16,
    steps: 1,
    bevelSize: 0.085,
    bevelThickness: 0.11,
    curveSegments: 24,
  });
  geom.center();
  geom.computeVertexNormals();
  return geom;
}

function drawHeroBackdropCanvas(
  canvas: HTMLCanvasElement,
  heroEl: HTMLElement,
  theme: ThemeMode,
) {
  const rect = heroEl.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(Math.round(rect.width), 1);
  const h = Math.max(Math.round(rect.height), 1);

  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.save();
  ctx.scale(dpr, dpr);

  const isDark = theme === "dark";
  ctx.fillStyle = isDark ? "#121416" : "#f7f8fa";
  ctx.fillRect(0, 0, w, h);

  // Subtle smoky marble veins matching the hero background
  ctx.strokeStyle = isDark ? "rgba(255,255,255,0.04)" : "rgba(18,20,22,0.045)";
  ctx.lineWidth = 1.6;
  const veinOffsets = [0.2, 0.38, 0.56, 0.75];
  for (const yRatio of veinOffsets) {
    ctx.beginPath();
    ctx.moveTo(-40, h * yRatio);
    ctx.bezierCurveTo(
      w * 0.25,
      h * (yRatio - 0.12),
      w * 0.52,
      h * (yRatio + 0.16),
      w + 40,
      h * (yRatio - 0.04),
    );
    ctx.stroke();
  }

  // Pixel-aligned hero typography snapshot so refracted letters align seamlessly
  const titleEl = heroEl.querySelector<HTMLElement>(".m-hero__title");
  if (titleEl) {
    const titleRect = titleEl.getBoundingClientRect();
    const cs = window.getComputedStyle(titleEl);
    const fontSize = parseFloat(cs.fontSize) || 96;
    const lineHeight = parseFloat(cs.lineHeight) || fontSize * 1.05;
    const sansFamily = cs.fontFamily || "sans-serif";

    const italicEl = titleEl.querySelector<HTMLElement>(".m-hero__italic");
    const italicCs = italicEl ? window.getComputedStyle(italicEl) : null;
    const serifFamily = italicCs?.fontFamily || "Georgia, serif";
    const italicSize = italicCs ? parseFloat(italicCs.fontSize) : fontSize * 1.08;

    const cx = titleRect.left - rect.left + titleRect.width / 2;
    const topY = titleRect.top - rect.top;

    ctx.fillStyle = isDark ? "#ffffff" : "#121416";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Line 1: I DESIGN THINGS
    ctx.font = `300 ${fontSize}px ${sansFamily}`;
    if ("letterSpacing" in ctx) {
      (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
        `${-0.03 * fontSize}px`;
    }
    ctx.fillText("I DESIGN THINGS", cx, topY + lineHeight * 0.5);

    // Line 2: "that" (EB Garamond italic) + " FEEL SIMPLE" (Funnel Sans)
    const y2 = topY + lineHeight * 1.5;
    ctx.textAlign = "left";

    ctx.font = `italic 400 ${italicSize}px ${serifFamily}`;
    const thatText = "that";
    const thatWidth = ctx.measureText(thatText).width;

    ctx.font = `300 ${fontSize}px ${sansFamily}`;
    const restText = " FEEL SIMPLE";
    const restWidth = ctx.measureText(restText).width;

    const totalW = thatWidth + restWidth;
    const startX = cx - totalW / 2;

    ctx.font = `italic 400 ${italicSize}px ${serifFamily}`;
    ctx.fillText(thatText, startX, y2);

    ctx.font = `300 ${fontSize}px ${sansFamily}`;
    ctx.fillText(restText, startX + thatWidth, y2);

    // Line 3: AND TIMELESS.
    ctx.textAlign = "center";
    ctx.fillText("AND TIMELESS.", cx, topY + lineHeight * 2.5);
  }

  ctx.restore();
}

export default function MarbleGlassPrism({
  shape,
  theme,
}: MarbleGlassPrismProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const heroEl = container?.parentElement;
    if (!container || !heroEl) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const getSize = () => ({
      w: Math.max(container.clientWidth, 1),
      h: Math.max(container.clientHeight, 1),
    });

    const { w: initW, h: initH } = getSize();

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, initW / initH, 0.1, 50);
    camera.position.set(0, 0, 7.6);

    renderer.setPixelRatio(dpr);
    renderer.setSize(initW, initH);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.className = "m-hero__canvas";
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Offscreen backdrop canvas mirroring the real Hero typography
    const backCanvas = document.createElement("canvas");
    drawHeroBackdropCanvas(backCanvas, heroEl, theme);

    const backTex = new THREE.CanvasTexture(backCanvas);
    backTex.minFilter = THREE.LinearFilter;
    backTex.magFilter = THREE.LinearFilter;
    backTex.colorSpace = THREE.SRGBColorSpace;
    backTex.needsUpdate = true;

    const refreshBackdrop = () => {
      drawHeroBackdropCanvas(backCanvas, heroEl, theme);
      backTex.needsUpdate = true;
    };

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(refreshBackdrop).catch(() => {});
    }

    const uniforms = {
      uBackTex: { value: backTex },
      uResolution: { value: new THREE.Vector2(initW * dpr, initH * dpr) },
      uIsDark: { value: theme === "dark" ? 1.0 : 0.0 },
    };

    const geometry = createGeometry(shape);
    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // World bounds visible at z = 0 so cursor maps 1:1 to screen position
    const getWorldBounds = () => {
      const vFov = THREE.MathUtils.degToRad(camera.fov);
      const visibleHeight = 2 * Math.tan(vFov / 2) * camera.position.z;
      const visibleWidth = visibleHeight * camera.aspect;
      return { visibleWidth, visibleHeight };
    };

    let targetPosX = 0;
    let targetPosY = 0.08;
    let curPosX = 0;
    let curPosY = 0.08;
    let velX = 0;
    let velY = 0;
    let pointerActive = false;

    const onPointerMove = (e: PointerEvent) => {
      const rect = heroEl.getBoundingClientRect();
      if (e.clientY < rect.top || e.clientY > rect.bottom) return;

      pointerActive = true;
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
      const { visibleWidth, visibleHeight } = getWorldBounds();

      targetPosX = THREE.MathUtils.clamp(
        nx * (visibleWidth * 0.5),
        -visibleWidth * 0.36,
        visibleWidth * 0.36,
      );
      targetPosY = THREE.MathUtils.clamp(
        ny * (visibleHeight * 0.5),
        -visibleHeight * 0.32,
        visibleHeight * 0.32,
      );
    };

    const onPointerLeave = () => {
      pointerActive = false;
    };

    const onResize = () => {
      const { w, h } = getSize();
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w * dpr, h * dpr);
      refreshBackdrop();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    heroEl.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", onResize);

    // Scale prism down gently on narrow mobile screens
    const updateResponsiveScale = () => {
      const { w } = getSize();
      const s = w < 640 ? 0.68 : w < 1024 ? 0.86 : 1.0;
      mesh.scale.setScalar(s);
    };
    updateResponsiveScale();
    window.addEventListener("resize", updateResponsiveScale);

    let frame = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();

      if (!pointerActive) {
        targetPosX = Math.sin(t * 0.45) * 0.55;
        targetPosY = Math.cos(t * 0.6) * 0.28;
      }

      const prevX = curPosX;
      const prevY = curPosY;

      curPosX += (targetPosX - curPosX) * 0.085;
      curPosY += (targetPosY - curPosY) * 0.085;

      velX = curPosX - prevX;
      velY = curPosY - prevY;

      mesh.position.x = curPosX;
      mesh.position.y = curPosY;

      // Tilt cleanly in direction of motion + gentle organic floating sway
      const desiredRotY = velX * 5.2 + Math.sin(t * 0.65) * 0.24;
      const desiredRotX = -velY * 5.2 + Math.cos(t * 0.52) * 0.18;
      const desiredRotZ = Math.sin(t * 0.38) * 0.06 - velX * 0.8;

      mesh.rotation.y += (desiredRotY - mesh.rotation.y) * 0.1;
      mesh.rotation.x += (desiredRotX - mesh.rotation.x) * 0.1;
      mesh.rotation.z += (desiredRotZ - mesh.rotation.z) * 0.1;

      renderer.render(scene, camera);
      frame = window.requestAnimationFrame(animate);
    };

    frame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      heroEl.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("resize", updateResponsiveScale);
      geometry.dispose();
      material.dispose();
      backTex.dispose();
      renderer.dispose();
    };
  }, [shape, theme]);

  return (
    <div
      ref={containerRef}
      className="m-hero__prism-layer"
      aria-hidden="true"
    />
  );
}

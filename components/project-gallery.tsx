"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, FocusEvent } from "react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperClass } from "swiper/types";
import { A11y, Autoplay, Keyboard } from "swiper/modules";
import "swiper/css";
import { gallerySlides } from "@/lib/gallery";

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void) {
  const query = window.matchMedia(REDUCED_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function getReducedMotion() {
  return window.matchMedia(REDUCED_QUERY).matches;
}

function getReducedMotionOnServer() {
  return false;
}

const pad = (value: number) => String(value).padStart(2, "0");

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/**
 * The gold workstation is built only when it is about to enter the viewport, so three.js never lands in
 * the initial bundle. Under reduced motion the scene is drawn once and only moves when dragged.
 */
function roundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, radius: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
}

function makeScreenTexture(THREE: typeof import("three"), anisotropy: number) {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 686;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const gold = "#d4c25a";
  const cream = "#eceae0";
  const muted = "#8b97ac";
  const green = "#86e0ad";
  const mono = "600 30px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

  ctx.fillStyle = "#070c14";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const glow = ctx.createRadialGradient(300, 210, 20, 300, 210, 620);
  glow.addColorStop(0, "rgb(202 186 80 / 16%)");
  glow.addColorStop(1, "rgb(202 186 80 / 0%)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#0e1624";
  ctx.fillRect(0, 0, canvas.width, 64);
  ctx.fillStyle = "#243149";
  ctx.fillRect(0, 63, canvas.width, 1);

  ["#ff5f56", "#ffbd2e", "#27c93f"].forEach((color, index) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(32 + index * 32, 32, 9, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = muted;
  ctx.font = "600 22px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
  ctx.textAlign = "center";
  ctx.fillText("kafa — portfolio", 600, 41);
  ctx.textAlign = "left";

  ctx.font = mono;
  const line = (y: number, parts: Array<[string, string]>) => {
    let x = 58;
    for (const [text, color] of parts) {
      ctx.fillStyle = color;
      ctx.fillText(text, x, y);
      x += ctx.measureText(text).width + 16;
    }
  };

  line(138, [["$", gold], ["npm run build", cream]]);
  line(198, [["▲", cream], ["Next.js 16.4.6", muted]]);
  line(258, [["✓", green], ["Compiled successfully", green]]);
  line(318, [["→", gold], ["Deployed to production", gold]]);

  ctx.fillStyle = gold;
  ctx.fillRect(58, 348, 18, 30);

  const bars: Array<[number, number, string]> = [
    [410, 500, "rgb(212 194 90 / 82%)"],
    [410, 330, "rgb(236 234 224 / 38%)"],
    [448, 660, "rgb(139 151 172 / 48%)"],
    [448, 240, "rgb(212 194 90 / 42%)"],
    [486, 580, "rgb(236 234 224 / 32%)"],
    [486, 320, "rgb(139 151 172 / 46%)"],
    [524, 420, "rgb(212 194 90 / 56%)"],
    [524, 220, "rgb(236 234 224 / 26%)"],
  ];
  for (const [y, width, color] of bars) {
    ctx.fillStyle = color;
    roundedRect(ctx, 86, y, width, 16, 8);
    ctx.fill();
  }

  ctx.fillStyle = "rgb(212 194 90 / 15%)";
  roundedRect(ctx, 44, 578, 1112, 72, 14);
  ctx.fill();
  ctx.strokeStyle = "rgb(212 194 90 / 34%)";
  ctx.lineWidth = 1.5;
  roundedRect(ctx, 44, 578, 1112, 72, 14);
  ctx.stroke();

  ctx.font = "700 24px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
  ctx.fillStyle = gold;
  ctx.fillText("● ready in 1.2s", 70, 624);
  ctx.fillStyle = muted;
  ctx.textAlign = "right";
  ctx.fillText("localhost:3000", 1130, 624);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = anisotropy;
  return texture;
}

function makeKeyboardTexture(THREE: typeof import("three"), anisotropy: number) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#0a0e16";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#0b1019";
  ctx.strokeStyle = "rgb(202 186 80 / 24%)";
  ctx.lineWidth = 2;
  roundedRect(ctx, 16, 16, 992, 608, 26);
  ctx.fill();
  ctx.stroke();

  const columns = 13;
  const rows = 5;
  const keyWidth = 62;
  const keyHeight = 44;
  const gapX = 9;
  const gapY = 10;
  const startX = (canvas.width - (columns * keyWidth + (columns - 1) * gapX)) / 2;
  const startY = 42;

  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const x = startX + column * (keyWidth + gapX);
      const y = startY + row * (keyHeight + gapY);
      ctx.fillStyle = row === 0 && column === 0 ? "rgb(202 186 80 / 20%)" : "#141a26";
      roundedRect(ctx, x, y, keyWidth, keyHeight, 8);
      ctx.fill();
      ctx.strokeStyle = "rgb(202 186 80 / 14%)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  const spaceY = startY + rows * (keyHeight + gapY) + 4;
  ctx.fillStyle = "#141a26";
  roundedRect(ctx, 276, spaceY, 472, 42, 8);
  ctx.fill();
  ctx.strokeStyle = "rgb(202 186 80 / 14%)";
  ctx.stroke();

  ctx.fillStyle = "#0d121c";
  ctx.strokeStyle = "rgb(202 186 80 / 30%)";
  ctx.lineWidth = 1.5;
  roundedRect(ctx, 322, 384, 380, 176, 16);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "rgb(202 186 80 / 28%)";
  ctx.font = "700 26px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
  ctx.textAlign = "center";
  ctx.fillText("K", 512, 486);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = anisotropy;
  return texture;
}

function makeRadialTexture(
  THREE: typeof import("three"),
  anisotropy: number,
  inner: string,
  outer: string,
) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const gradient = ctx.createRadialGradient(256, 256, 8, 256, 256, 256);
  gradient.addColorStop(0, inner);
  gradient.addColorStop(1, outer);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 512, 512);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = anisotropy;
  return texture;
}

function mountStage(THREE: typeof import("three"), host: HTMLDivElement) {
  const reduceMotion = window.matchMedia(REDUCED_QUERY).matches;
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const canvas = renderer.domElement;
  canvas.className = "pg-canvas";
  canvas.setAttribute("aria-hidden", "true");
  host.appendChild(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 0.15, 7.6);

  const root = new THREE.Group();
  root.rotation.set(0.16, -0.55, 0);
  scene.add(root);

  const gold = new THREE.Color("#caba50");
  const cream = new THREE.Color("#e3e1d4");
  const anisotropy = renderer.capabilities.getMaxAnisotropy();
  const disposables: Array<{ dispose: () => void }> = [];

  const goldMaterial = new THREE.MeshStandardMaterial({ color: gold, metalness: 0.88, roughness: 0.32 });
  const darkMaterial = new THREE.MeshStandardMaterial({ color: 0x111722, metalness: 0.55, roughness: 0.4 });
  const edgeMaterial = new THREE.LineBasicMaterial({ color: cream, transparent: true, opacity: 0.22 });
  disposables.push(goldMaterial, darkMaterial, edgeMaterial);

  // Base, foot and keyboard deck
  const baseGeometry = new THREE.BoxGeometry(3.5, 0.18, 2.35);
  const base = new THREE.Mesh(baseGeometry, goldMaterial);
  base.position.y = -0.92;
  root.add(base);
  disposables.push(baseGeometry);

  const footGeometry = new THREE.BoxGeometry(3.58, 0.07, 2.43);
  const foot = new THREE.Mesh(footGeometry, darkMaterial);
  foot.position.y = -1.03;
  root.add(foot);
  disposables.push(footGeometry);

  const keyboardTexture = makeKeyboardTexture(THREE, anisotropy);
  if (keyboardTexture) {
    const keyboardGeometry = new THREE.PlaneGeometry(3.12, 1.95);
    const keyboardMaterial = new THREE.MeshBasicMaterial({ map: keyboardTexture });
    const keyboard = new THREE.Mesh(keyboardGeometry, keyboardMaterial);
    keyboard.rotation.x = -Math.PI / 2;
    keyboard.position.set(0, -0.825, 0.08);
    root.add(keyboard);
    disposables.push(keyboardGeometry, keyboardMaterial, keyboardTexture);
  }

  // Lid and its terminal screen, hinged at the back edge
  const lid = new THREE.Group();
  lid.position.set(0, -0.82, -1.13);
  lid.rotation.x = -0.22;
  root.add(lid);

  const lidGeometry = new THREE.BoxGeometry(3.46, 2.18, 0.14);
  const lidMesh = new THREE.Mesh(lidGeometry, goldMaterial);
  lidMesh.position.y = 1.09;
  lid.add(lidMesh);
  disposables.push(lidGeometry);

  const lidEdgesGeometry = new THREE.EdgesGeometry(lidGeometry);
  const lidEdges = new THREE.LineSegments(lidEdgesGeometry, edgeMaterial);
  lidMesh.add(lidEdges);
  disposables.push(lidEdgesGeometry);

  const bezelGeometry = new THREE.PlaneGeometry(3.22, 1.88);
  const bezelMaterial = new THREE.MeshBasicMaterial({ color: 0x05080e });
  const bezel = new THREE.Mesh(bezelGeometry, bezelMaterial);
  bezel.position.set(0, 1.09, 0.072);
  lid.add(bezel);
  disposables.push(bezelGeometry, bezelMaterial);

  const screenTexture = makeScreenTexture(THREE, anisotropy);
  let screenMaterial: import("three").MeshBasicMaterial | undefined;
  if (screenTexture) {
    const screenGeometry = new THREE.PlaneGeometry(3.06, 1.74);
    screenMaterial = new THREE.MeshBasicMaterial({ map: screenTexture, toneMapped: false });
    const screen = new THREE.Mesh(screenGeometry, screenMaterial);
    screen.position.set(0, 1.09, 0.078);
    lid.add(screen);
    disposables.push(screenGeometry, screenMaterial, screenTexture);
  }

  const hingeGeometry = new THREE.CylinderGeometry(0.06, 0.06, 3.3, 18);
  const hinge = new THREE.Mesh(hingeGeometry, goldMaterial);
  hinge.rotation.z = Math.PI / 2;
  hinge.position.set(0, -0.8, -1.13);
  root.add(hinge);
  disposables.push(hingeGeometry);

  // A soft halo, an elliptical shadow and a handful of drifting motes give the object depth
  const glowTexture = makeRadialTexture(THREE, anisotropy, "rgb(202 186 80 / 42%)", "rgb(202 186 80 / 0%)");
  if (glowTexture) {
    const glowMaterial = new THREE.SpriteMaterial({
      map: glowTexture,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const glow = new THREE.Sprite(glowMaterial);
    glow.position.set(0, -0.1, -1.8);
    glow.scale.set(7.6, 7.6, 1);
    root.add(glow);
    disposables.push(glowMaterial, glowTexture);
  }

  const shadowTexture = makeRadialTexture(THREE, anisotropy, "rgb(0 0 0 / 58%)", "rgb(0 0 0 / 0%)");
  if (shadowTexture) {
    const shadowGeometry = new THREE.PlaneGeometry(5.2, 4.2);
    const shadowMaterial = new THREE.MeshBasicMaterial({ map: shadowTexture, transparent: true, depthWrite: false });
    const shadow = new THREE.Mesh(shadowGeometry, shadowMaterial);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0, -1.075, 0.1);
    root.add(shadow);
    disposables.push(shadowGeometry, shadowMaterial, shadowTexture);
  }

  const ringGroup = new THREE.Group();
  ringGroup.position.y = -0.1;
  root.add(ringGroup);
  const ringGeometry = new THREE.TorusGeometry(3.15, 0.006, 6, 180);
  const ringMaterial = new THREE.MeshBasicMaterial({ color: gold, transparent: true, opacity: 0.28 });
  const rings = [
    { opacity: 0.28, rotation: [1.18, 0.15, 0.22] },
    { opacity: 0.14, rotation: [1.32, -0.22, -0.35] },
  ];
  for (const ring of rings) {
    const mesh = new THREE.Mesh(ringGeometry, ringMaterial.clone());
    mesh.rotation.set(ring.rotation[0], ring.rotation[1], ring.rotation[2]);
    (mesh.material as import("three").MeshBasicMaterial).opacity = ring.opacity;
    ringGroup.add(mesh);
    disposables.push(mesh.material as import("three").Material);
  }
  disposables.push(ringGeometry, ringMaterial);

  const moteCount = 150;
  const motePositions = new Float32Array(moteCount * 3);
  for (let index = 0; index < moteCount; index += 1) {
    const radius = 3.1 + Math.random() * 4.6;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    motePositions[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
    motePositions[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    motePositions[index * 3 + 2] = radius * Math.cos(phi);
  }
  const moteGeometry = new THREE.BufferGeometry();
  moteGeometry.setAttribute("position", new THREE.BufferAttribute(motePositions, 3));
  const moteMaterial = new THREE.PointsMaterial({
    color: cream,
    size: 0.032,
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const motes = new THREE.Points(moteGeometry, moteMaterial);
  scene.add(motes);
  disposables.push(moteGeometry, moteMaterial);

  scene.add(new THREE.AmbientLight(0x8a8f9c, 1.05));

  const keyLight = new THREE.DirectionalLight(0xfff2c4, 2.5);
  keyLight.position.set(4.2, 5.2, 4.6);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x8fb4e8, 1.8);
  rimLight.position.set(-4.4, -1.4, 2.8);
  scene.add(rimLight);

  const coreLight = new THREE.PointLight(0xcaba50, 12, 10, 2);
  coreLight.position.set(0, 0.4, 2.2);
  root.add(coreLight);

  const draw = () => renderer.render(scene, camera);

  const resize = () => {
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (!width || !height) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    if (reduceMotion) draw();
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  resize();

  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let targetX = root.rotation.x;
  let targetY = root.rotation.y;

  const onPointerDown = (event: PointerEvent) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    dragging = true;
    lastX = event.clientX;
    lastY = event.clientY;
    host.classList.add("is-dragging");
    host.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent) => {
    if (!dragging) return;

    const deltaX = event.clientX - lastX;
    const deltaY = event.clientY - lastY;
    lastX = event.clientX;
    lastY = event.clientY;

    targetY += deltaX * 0.006;
    targetX = clamp(targetX + deltaY * 0.004, -0.5, 0.55);

    if (reduceMotion) {
      root.rotation.x = targetX;
      root.rotation.y = targetY;
      draw();
    }
  };

  const endDrag = (event: PointerEvent) => {
    if (!dragging) return;

    dragging = false;
    host.classList.remove("is-dragging");
    if (host.hasPointerCapture(event.pointerId)) host.releasePointerCapture(event.pointerId);
  };

  host.addEventListener("pointerdown", onPointerDown);
  host.addEventListener("pointermove", onPointerMove);
  host.addEventListener("pointerup", endDrag);
  host.addEventListener("pointercancel", endDrag);

  let elapsed = 0;
  let lastTime = performance.now();
  let raf = 0;
  let visible = false;

  const tick = (now: number) => {
    raf = window.requestAnimationFrame(tick);
    const delta = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    elapsed += delta;

    if (!dragging) targetY += delta * 0.15;
    root.rotation.x += (targetX - root.rotation.x) * 0.06;
    root.rotation.y += (targetY - root.rotation.y) * 0.06;
    root.position.y = Math.sin(elapsed * 0.75) * 0.065;
    ringGroup.rotation.y = elapsed * 0.1;
    ringGroup.rotation.z = Math.sin(elapsed * 0.24) * 0.04;
    motes.rotation.y = elapsed * 0.018;
    if (screenMaterial) {
      const pulse = 0.99 + Math.sin(elapsed * 1.4) * 0.04;
      screenMaterial.color.setScalar(pulse);
    }
    draw();
  };

  const stop = () => {
    if (!raf) return;
    window.cancelAnimationFrame(raf);
    raf = 0;
  };

  const start = () => {
    if (reduceMotion || raf || !visible || document.hidden) return;
    lastTime = performance.now();
    raf = window.requestAnimationFrame(tick);
  };

  const viewObserver = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    },
    { threshold: 0.05 },
  );
  viewObserver.observe(host);

  const onVisibilityChange = () => {
    if (document.hidden) stop();
    else start();
  };
  document.addEventListener("visibilitychange", onVisibilityChange);

  draw();
  host.dataset.webgl = "on";

  return () => {
    stop();
    viewObserver.disconnect();
    resizeObserver.disconnect();
    document.removeEventListener("visibilitychange", onVisibilityChange);
    host.removeEventListener("pointerdown", onPointerDown);
    host.removeEventListener("pointermove", onPointerMove);
    host.removeEventListener("pointerup", endDrag);
    host.removeEventListener("pointercancel", endDrag);
    host.classList.remove("is-dragging");
    delete host.dataset.webgl;

    canvas.remove();
    for (const item of disposables) item.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  };
}

function OrbitStage() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    host.dataset.webgl = "idle";
    let disposed = false;
    let teardown: (() => void) | undefined;

    const loadObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        loadObserver.disconnect();

        void import("three")
          .then((THREE) => {
            if (disposed || !host.isConnected) return;
            teardown = mountStage(THREE, host);
          })
          .catch(() => {
            host.dataset.webgl = "off";
          });
      },
      { rootMargin: "320px 0px" },
    );

    loadObserver.observe(host);

    return () => {
      disposed = true;
      loadObserver.disconnect();
      teardown?.();
    };
  }, []);

  return (
    <div
      className="pg-stage"
      ref={hostRef}
      role="img"
      aria-label="Laptop emas tiga dimensi dengan layar terminal menyala. Bisa diputar dengan menariknya."
    >
      <span className="pg-fallback" aria-hidden="true" />
      <span className="pg-hud-top" aria-hidden="true">
        <span>Three.js · WebGL</span>
        <span className="pg-live">
          <i />
          Interaktif
        </span>
      </span>
      <span className="pg-hud-bottom" aria-hidden="true">
        <span>Geser untuk memutar</span>
        <span>Gold workstation</span>
      </span>
    </div>
  );
}

export function ProjectGallery() {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getReducedMotionOnServer,
  );
  const swiperRef = useRef<SwiperClass | null>(null);
  const [active, setActive] = useState(0);
  const [autoplayOverride, setAutoplayOverride] = useState<boolean | null>(null);
  const autoPlaying = reducedMotion ? false : autoplayOverride ?? true;
  const slide = gallerySlides[active] ?? gallerySlides[0];

  const goToSlide = (index: number) => {
    const swiper = swiperRef.current;
    if (!swiper) return;

    if (swiper.params.loop) swiper.slideToLoop(index);
    else swiper.slideTo(index);
  };

  // Swiper's own slideNext/slidePrev bail out while it thinks a transition is still running, which can
  // swallow a quick second click. slideTo/slideToLoop interrupt cleanly instead.
  const step = (direction: 1 | -1) => {
    const swiper = swiperRef.current;
    if (!swiper) return;

    if (swiper.params.loop) swiper.slideToLoop(swiper.realIndex + direction);
    else swiper.slideTo(swiper.activeIndex + direction);
  };

  // The slider moves on its own, so it needs a visible way to stop (WCAG 2.2.2). The state is ours rather
  // than Swiper's: hovering pauses without changing what the button says.
  const toggleAutoplay = () => {
    const autoplay = swiperRef.current?.autoplay;
    if (!autoplay) return;

    if (autoPlaying) {
      autoplay.stop();
      setAutoplayOverride(false);
    } else {
      autoplay.start();
      setAutoplayOverride(true);
    }
  };

  // Keyboard users should get the slider to hold still as soon as they reach its controls. The play button is
  // exempt: focusing it is how they resume, and letting focus pause first would make the click toggle twice.
  const pauseOnFocus = (event: FocusEvent<HTMLDivElement>) => {
    if (!autoPlaying) return;
    if ((event.target as HTMLElement).closest(".pg-play")) return;

    swiperRef.current?.autoplay?.stop();
    setAutoplayOverride(false);
  };

  return (
    <div className="pg-layout" data-reveal>
      <OrbitStage />

      <div className="pg-slider" onFocusCapture={pauseOnFocus}>
        <Swiper
          key={reducedMotion ? "reduced" : "motion"}
          className="pg-swiper"
          modules={[A11y, Autoplay, Keyboard]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            setActive(swiper.realIndex);
          }}
          onSlideChange={(swiper) => setActive(swiper.realIndex)}
          slidesPerView={1.06}
          spaceBetween={14}
          loop={!reducedMotion}
          speed={reducedMotion ? 0 : 720}
          grabCursor
          watchSlidesProgress
          keyboard={{ enabled: true, onlyInViewport: true }}
          a11y={{
            enabled: true,
            prevSlideMessage: "Aset sebelumnya",
            nextSlideMessage: "Aset berikutnya",
          }}
          autoplay={reducedMotion ? false : { delay: 6500, disableOnInteraction: false, pauseOnMouseEnter: true }}
          breakpoints={{
            720: { slidesPerView: 1.22, spaceBetween: 18 },
            1080: { slidesPerView: 1.38, spaceBetween: 22 },
          }}
        >
          {gallerySlides.map((item, index) => (
            <SwiperSlide key={item.id} className="pg-slide">
              <article
                className="pg-card"
                style={{ "--slide-accent": item.accent } as CSSProperties}
              >
                <div className={`pg-card-media${item.fit === "contain" ? " is-contain" : ""}`}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 720px) 88vw, (max-width: 1080px) 60vw, 460px"
                    unoptimized={item.src.endsWith(".svg")}
                  />
                  <span className="pg-card-tag">
                    {pad(index + 1)} · {item.kind}
                  </span>
                </div>

                <div className="pg-card-body">
                  <p className="mono-label">{item.project}</p>
                  <h3>{item.title}</h3>
                  <p>{item.note}</p>
                  <div className="pg-card-foot">
                    <Link href={`/proyek/${item.slug}`}>Catatan →</Link>
                    {item.live ? (
                      <a href={item.live} target="_blank" rel="noreferrer">
                        Buka aplikasi ↗
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="pg-readout">
          <span className="pg-readout-index">{pad(active + 1)}</span>
          <span className="pg-readout-name">{slide.title}</span>
          <span className="pg-readout-project">{slide.project}</span>
        </div>

        <div className="pg-controls">
          {reducedMotion ? null : (
            <button
              type="button"
              className={`pg-play${autoPlaying ? " is-on" : ""}`}
              onClick={toggleAutoplay}
              aria-label={autoPlaying ? "Jeda putar otomatis" : "Lanjutkan putar otomatis"}
            >
              <span aria-hidden="true">{autoPlaying ? "❚❚" : "▶"}</span>
            </button>
          )}

          <button type="button" onClick={() => step(-1)} aria-label="Aset sebelumnya">
            ←
          </button>

          <div className="pg-dots" role="group" aria-label="Pilih aset galeri">
            {gallerySlides.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-label={item.title}
                aria-current={index === active ? "true" : undefined}
                className={index === active ? "is-active" : ""}
                onClick={() => goToSlide(index)}
              />
            ))}
          </div>

          <span className="pg-count">
            {pad(active + 1)} / {pad(gallerySlides.length)}
          </span>

          <button type="button" onClick={() => step(1)} aria-label="Aset berikutnya">
            →
          </button>
        </div>
      </div>
    </div>
  );
}

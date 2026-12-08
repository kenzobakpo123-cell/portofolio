"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, FocusEvent } from "react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperClass } from "swiper/types";
import { A11y, Autoplay, EffectCoverflow, Keyboard } from "swiper/modules";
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
 * The gold object is built only when it is about to enter the viewport, so three.js never lands in
 * the initial bundle. Under reduced motion the scene is drawn once and only moves when dragged.
 */
function mountStage(THREE: typeof import("three"), host: HTMLDivElement) {
  const reduceMotion = window.matchMedia(REDUCED_QUERY).matches;
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const canvas = renderer.domElement;
  canvas.className = "pg-canvas";
  canvas.setAttribute("aria-hidden", "true");
  host.appendChild(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 0, 7.6);

  const root = new THREE.Group();
  root.rotation.set(0.32, -0.55, 0);
  scene.add(root);

  const gold = new THREE.Color("#caba50");
  const cream = new THREE.Color("#e3e1d4");

  const gemGeometry = new THREE.IcosahedronGeometry(1.52, 0);
  const gemMaterial = new THREE.MeshStandardMaterial({
    color: gold,
    metalness: 0.9,
    roughness: 0.26,
    flatShading: true,
  });
  const gem = new THREE.Mesh(gemGeometry, gemMaterial);
  root.add(gem);

  const edgeGeometry = new THREE.EdgesGeometry(gemGeometry);
  const edgeMaterial = new THREE.LineBasicMaterial({ color: cream, transparent: true, opacity: 0.42 });
  gem.add(new THREE.LineSegments(edgeGeometry, edgeMaterial));

  const innerGeometry = new THREE.IcosahedronGeometry(0.98, 1);
  const innerMaterial = new THREE.MeshBasicMaterial({ color: gold, wireframe: true, transparent: true, opacity: 0.14 });
  const inner = new THREE.Mesh(innerGeometry, innerMaterial);
  root.add(inner);

  const ringGroup = new THREE.Group();
  root.add(ringGroup);

  const ringGeometry = new THREE.TorusGeometry(2.2, 0.006, 6, 180);
  const ringMaterial = new THREE.MeshBasicMaterial({ color: gold, transparent: true, opacity: 0.42 });
  for (let index = 0; index < 3; index += 1) {
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.rotation.set(Math.PI / 2, 0, (index * Math.PI) / 3);
    ringGroup.add(ring);
  }

  const haloGeometry = new THREE.TorusGeometry(2.42, 0.003, 4, 180);
  const haloMaterial = new THREE.MeshBasicMaterial({ color: cream, transparent: true, opacity: 0.16 });
  const halo = new THREE.Mesh(haloGeometry, haloMaterial);
  halo.rotation.set(Math.PI / 2.35, 0.42, 0);
  root.add(halo);

  const nodeGeometry = new THREE.SphereGeometry(0.045, 12, 12);
  const nodeMaterial = new THREE.MeshBasicMaterial({ color: cream });
  const nodeOrbit = new THREE.Group();
  ringGroup.add(nodeOrbit);
  for (let index = 0; index < 7; index += 1) {
    const angle = (index / 7) * Math.PI * 2;
    const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
    node.position.set(Math.cos(angle) * 2.2, Math.sin(angle) * 0.4, Math.sin(angle) * 2.2);
    nodeOrbit.add(node);
  }

  const starCount = 170;
  const starPositions = new Float32Array(starCount * 3);
  for (let index = 0; index < starCount; index += 1) {
    const radius = 3.4 + Math.random() * 4.4;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    starPositions[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
    starPositions[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    starPositions[index * 3 + 2] = radius * Math.cos(phi);
  }
  const starGeometry = new THREE.BufferGeometry();
  starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
  const starMaterial = new THREE.PointsMaterial({
    color: cream,
    size: 0.03,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const stars = new THREE.Points(starGeometry, starMaterial);
  scene.add(stars);

  scene.add(new THREE.AmbientLight(0x8a8f9c, 1.1));

  const keyLight = new THREE.DirectionalLight(0xfff2c4, 3.4);
  keyLight.position.set(3.6, 4.2, 4.2);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x8fb4e8, 2.4);
  rimLight.position.set(-4.2, -1.8, 2.4);
  scene.add(rimLight);

  const coreLight = new THREE.PointLight(0xcaba50, 18, 9, 2);
  coreLight.position.set(0, 0, 1.2);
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
    targetX = clamp(targetX + deltaY * 0.004, -0.95, 0.95);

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
  const clock = new THREE.Clock();
  let raf = 0;
  let visible = false;

  const tick = () => {
    raf = window.requestAnimationFrame(tick);
    const delta = clock.getDelta();
    elapsed += delta;

    if (!dragging) targetY += delta * 0.13;
    root.rotation.x += (targetX - root.rotation.x) * 0.075;
    root.rotation.y += (targetY - root.rotation.y) * 0.075;
    root.position.y = Math.sin(elapsed * 0.7) * 0.06;
    inner.rotation.y = elapsed * 0.18;
    inner.rotation.x = elapsed * 0.11;
    ringGroup.rotation.y = elapsed * 0.14;
    ringGroup.rotation.x = Math.sin(elapsed * 0.22) * 0.08;
    halo.rotation.z = Math.sin(elapsed * 0.3) * 0.22;
    stars.rotation.y = elapsed * 0.012;
    draw();
  };

  const stop = () => {
    if (!raf) return;
    window.cancelAnimationFrame(raf);
    raf = 0;
  };

  const start = () => {
    if (reduceMotion || raf || !visible || document.hidden) return;
    clock.getDelta();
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
    gemGeometry.dispose();
    edgeGeometry.dispose();
    innerGeometry.dispose();
    ringGeometry.dispose();
    haloGeometry.dispose();
    nodeGeometry.dispose();
    starGeometry.dispose();
    gemMaterial.dispose();
    edgeMaterial.dispose();
    innerMaterial.dispose();
    ringMaterial.dispose();
    haloMaterial.dispose();
    nodeMaterial.dispose();
    starMaterial.dispose();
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
      aria-label="Objek tiga dimensi emas berbentuk kristal dengan tiga cincin. Bisa diputar dengan menariknya."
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
        <span>Gold crystal</span>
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
          modules={[A11y, Autoplay, EffectCoverflow, Keyboard]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            setActive(swiper.realIndex);
          }}
          onSlideChange={(swiper) => setActive(swiper.realIndex)}
          slidesPerView={1.12}
          spaceBetween={16}
          centeredSlides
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
          effect={reducedMotion ? "slide" : "coverflow"}
          coverflowEffect={{ rotate: 0, stretch: 0, depth: 140, modifier: 1.4, slideShadows: false }}
          breakpoints={{
            720: { slidesPerView: 1.55, spaceBetween: 20 },
            1080: { slidesPerView: 1.9, spaceBetween: 24 },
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

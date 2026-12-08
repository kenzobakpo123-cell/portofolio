"use client";

import { useEffect } from "react";

const SECTIONS = [
  { id: "bukti", index: "00", label: "Bukti" },
  { id: "galeri", index: "01", label: "Galeri" },
  { id: "tentang", index: "02", label: "Tentang" },
  { id: "pengalaman", index: "03", label: "Pengalaman" },
  { id: "arsip", index: "04", label: "Arsip" },
  { id: "kontak", index: "05", label: "Kontak" },
];

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * Splits a heading into word masks so each word can rise in on its own. The text stays in the DOM
 * (screen readers and no-JS visitors get the full sentence), and only the inner span is transformed.
 */
function splitWords(heading: HTMLElement) {
  const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
  const textNodes: Text[] = [];

  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    if (node.nodeValue?.trim()) textNodes.push(node);
  }

  let order = 0;

  for (const node of textNodes) {
    const parts = node.nodeValue?.split(/(\s+)/) ?? [];
    if (parts.length < 2) continue;

    const fragment = document.createDocumentFragment();

    for (const part of parts) {
      if (!part) continue;

      if (/^\s+$/.test(part)) {
        fragment.append(document.createTextNode(part));
        continue;
      }

      const word = document.createElement("span");
      word.className = "word";
      word.style.setProperty("--w", String(order));
      order += 1;

      const inner = document.createElement("span");
      inner.className = "word-inner";
      inner.textContent = part;

      word.append(inner);
      fragment.append(word);
    }

    node.replaceWith(fragment);
  }

  return order;
}

export function PageMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealNodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    if (reduceMotion) {
      revealNodes.forEach((node) => node.classList.add("is-revealed"));
    } else {
      root.classList.add("reveal-ready");

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
      );

      revealNodes.forEach((node) => observer.observe(node));

      // Word-by-word title entrance (only armed when JS is running)
      const headings = Array.from(document.querySelectorAll<HTMLElement>("[data-split]"));
      const words = headings.reduce((total, heading) => total + splitWords(heading), 0);
      if (words > 0) root.classList.add("split-ready");
    }

    const sections = SECTIONS.map((item) => ({
      ...item,
      element: document.getElementById(item.id),
    })).filter((item): item is (typeof SECTIONS)[number] & { element: HTMLElement } => Boolean(item.element));

    const hero = document.querySelector<HTMLElement>(".pro-hero-wrap");
    const beads = Array.from(document.querySelectorAll<HTMLAnchorElement>(".pro-beads a[data-target]"));

    let frame = 0;

    const update = () => {
      frame = 0;

      const viewport = window.innerHeight;
      const scrollable = Math.max(document.documentElement.scrollHeight - viewport, 1);
      root.style.setProperty("--page-progress", String(clamp(window.scrollY / scrollable)));

      if (hero) {
        hero.style.setProperty("--hero-progress", String(clamp(window.scrollY / Math.max(viewport * 0.92, 1))));
      }

      let active = "";

      for (const section of sections) {
        const rect = section.element.getBoundingClientRect();
        const travel = viewport + rect.height;
        const progress = clamp((viewport - rect.top) / Math.max(travel, 1));

        section.element.style.setProperty("--section-progress", progress.toFixed(4));

        if (rect.top <= viewport * 0.42 && rect.bottom > viewport * 0.42) {
          active = section.id;
        }
      }

      for (const link of beads) {
        const isActive = link.dataset.target === active;
        link.classList.toggle("is-active", isActive);
        if (isActive) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      }
    };

    const requestUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    // Counts the proof numbers up once, but leaves the final value untouched under reduced motion
    let countObserver: IntersectionObserver | undefined;

    if (!reduceMotion) {
      countObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;

            const element = entry.target as HTMLElement;
            const target = Number(element.dataset.count ?? "");
            const pad = Number(element.dataset.countPad ?? "2");
            countObserver?.unobserve(element);

            if (!Number.isFinite(target)) continue;

            const started = performance.now();
            const duration = 1100;

            const tick = (now: number) => {
              const t = clamp((now - started) / duration);
              const eased = 1 - Math.pow(1 - t, 3);
              element.textContent = String(Math.round(target * eased)).padStart(pad, "0");
              if (t < 1) window.requestAnimationFrame(tick);
              else element.textContent = String(target).padStart(pad, "0");
            };

            window.requestAnimationFrame(tick);
          }
        },
        { threshold: 0.6 },
      );

      document.querySelectorAll<HTMLElement>("[data-count]").forEach((node) => countObserver?.observe(node));
    }

    // Pointer spotlight + a very small tilt on bento and rail cards (desktop pointers only)
    let pointerFrame = 0;
    let pointerTarget: HTMLElement | null = null;
    let pointerX = 0;
    let pointerY = 0;

    const applyPointer = () => {
      pointerFrame = 0;
      if (!pointerTarget) return;

      const rect = pointerTarget.getBoundingClientRect();
      const x = ((pointerX - rect.left) / Math.max(rect.width, 1)) * 100;
      const y = ((pointerY - rect.top) / Math.max(rect.height, 1)) * 100;

      pointerTarget.style.setProperty("--mx", `${clamp(x / 100) * 100}%`);
      pointerTarget.style.setProperty("--my", `${clamp(y / 100) * 100}%`);
      pointerTarget.style.setProperty("--ry", `${((clamp(x / 100) - 0.5) * 2 * 3).toFixed(2)}deg`);
      pointerTarget.style.setProperty("--rx", `${((0.5 - clamp(y / 100)) * 2 * 3).toFixed(2)}deg`);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      const found = (event.target as Element | null)?.closest<HTMLElement>("[data-spot]") ?? null;
      if (found !== pointerTarget) {
        pointerTarget?.style.removeProperty("--rx");
        pointerTarget?.style.removeProperty("--ry");
        pointerTarget = found;
      }

      if (!pointerTarget) return;

      pointerX = event.clientX;
      pointerY = event.clientY;

      if (!pointerFrame) pointerFrame = window.requestAnimationFrame(applyPointer);
    };

    const handlePointerOut = (event: PointerEvent) => {
      if (!pointerTarget) return;
      const related = event.relatedTarget;

      if (related instanceof Node && pointerTarget.contains(related)) return;

      pointerTarget.style.removeProperty("--rx");
      pointerTarget.style.removeProperty("--ry");
      pointerTarget = null;
    };

    if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
      document.addEventListener("pointermove", handlePointerMove, { passive: true });
      document.addEventListener("pointerout", handlePointerOut, { passive: true });
    }

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      if (pointerFrame) window.cancelAnimationFrame(pointerFrame);
      countObserver?.disconnect();
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerout", handlePointerOut);
      root.classList.remove("reveal-ready", "split-ready");
    };
  }, []);

  return (
    <>
      <div className="pro-progress" aria-hidden="true">
        <span />
      </div>

      <nav className="pro-beads" aria-label="Pindah bagian">
        <span className="pro-beads-line" aria-hidden="true">
          <i />
        </span>
        {SECTIONS.map((section) => (
          <a key={section.id} href={`#${section.id}`} data-target={section.id} aria-label={section.label}>
            <span className="pro-beads-label" aria-hidden="true">
              {section.label}
            </span>
            <span className="pro-beads-index" aria-hidden="true">
              {section.index}
            </span>
            <span className="pro-beads-dot" aria-hidden="true" />
          </a>
        ))}
      </nav>
    </>
  );
}

import Lenis from "lenis";

// Smooth scrolling (Lenis) — same settings as the original design.
let lenis = null;
let rafId = 0;

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function initLenis() {
  if (prefersReducedMotion()) return () => {};
  lenis = new Lenis({
    duration: 1.2,
    easing: (x) => Math.min(1, 1.001 - Math.pow(2, -10 * x)),
    smoothWheel: true,
  });
  const loop = (time) => {
    lenis?.raf(time);
    rafId = requestAnimationFrame(loop);
  };
  rafId = requestAnimationFrame(loop);
  return () => {
    cancelAnimationFrame(rafId);
    lenis?.destroy();
    lenis = null;
  };
}

/** Lock / unlock page scroll (used while the full-screen menu is open). */
export function lockScroll(locked) {
  document.body.style.overflow = locked ? "hidden" : "";
  if (locked) lenis?.stop();
  else lenis?.start();
}

export function scrollToEl(el, offset = 0) {
  if (!el) return;
  if (lenis) {
    lenis.scrollTo(el, { offset, duration: 1.4 });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: "auto" });
  }
}

const OFFSETS = { about: -72, contact: -92 };

export function scrollToId(id, offset = OFFSETS[id] ?? 0) {
  if (id === "home" || id === "top") {
    if (lenis) lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0 });
    return;
  }
  scrollToEl(document.getElementById(id), offset);
}

export const extProps = (href) =>
  href.startsWith("http")
    ? { target: "_blank", rel: "noreferrer noopener" }
    : {};

// Frame-rate-independent inertial smooth scrolling (respects reduced motion, zoom & scrollbar drag)

let targetY = 0;
let currentY = 0;
let rafId = 0;
let lastTs = 0;
let isAnimating = false;
let initialized = false;

function maxScrollY() {
  return Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight,
  );
}

function clamp(v) {
  return Math.max(0, Math.min(maxScrollY(), v));
}

function step(ts) {
  if (!lastTs) lastTs = ts;
  const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
  lastTs = ts;

  // Exponential damping: silky glide with ~0.12s half-life regardless of 60Hz/144Hz monitor
  const factor = 1 - Math.exp(-9.5 * dt);
  currentY += (targetY - currentY) * factor;

  if (Math.abs(targetY - currentY) < 0.45) {
    currentY = targetY;
    window.scrollTo(0, currentY);
    isAnimating = false;
    rafId = 0;
    lastTs = 0;
    return;
  }

  window.scrollTo(0, currentY);
  rafId = requestAnimationFrame(step);
}

function kick() {
  if (!isAnimating) {
    isAnimating = true;
    lastTs = 0;
    rafId = requestAnimationFrame(step);
  }
}

export function smoothScrollTo(y) {
  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dest = clamp(y);
  if (prefersReduced) {
    window.scrollTo(0, dest);
    currentY = dest;
    targetY = dest;
    return;
  }
  if (!isAnimating) currentY = window.scrollY;
  targetY = dest;
  kick();
}

export function smoothScrollToSelector(selector) {
  if (!selector || selector === "#") {
    smoothScrollTo(0);
    return;
  }
  const el = document.querySelector(selector);
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const offsetTop = rect.top + window.scrollY - 64;
  smoothScrollTo(offsetTop);
}

export function initInertialScroll() {
  if (initialized || typeof window === "undefined") return () => {};
  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return () => {};

  initialized = true;
  currentY = window.scrollY;
  targetY = window.scrollY;

  const onWheel = (e) => {
    // Allow browser pinch-zoom and horizontal scrolls natively
    if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

    // Respect nested scrollable containers if any exist
    let node = e.target;
    while (node && node !== document.body && node !== document.documentElement) {
      const style = window.getComputedStyle(node);
      const oy = style.overflowY;
      if (
        (oy === "auto" || oy === "scroll") &&
        node.scrollHeight > node.clientHeight + 2
      ) {
        return;
      }
      node = node.parentElement;
    }

    e.preventDefault();
    if (!isAnimating) {
      currentY = window.scrollY;
      targetY = window.scrollY;
    }

    // Normalize line/page wheel modes to pixels
    let delta = e.deltaY;
    if (e.deltaMode === 1) delta *= 32;
    else if (e.deltaMode === 2) delta *= window.innerHeight * 0.85;

    targetY = clamp(targetY + delta * 1.05);
    kick();
  };

  // Sync if user drags scrollbar or uses keyboard PageDown/Home/End
  const onNativeScroll = () => {
    if (!isAnimating) {
      currentY = window.scrollY;
      targetY = window.scrollY;
    }
  };

  const onKeyDown = (e) => {
    if (
      ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(
        e.key,
      )
    ) {
      if (isAnimating) {
        cancelAnimationFrame(rafId);
        rafId = 0;
        isAnimating = false;
      }
      currentY = window.scrollY;
      targetY = window.scrollY;
    }
  };

  window.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("scroll", onNativeScroll, { passive: true });
  window.addEventListener("keydown", onKeyDown, { passive: true });

  return () => {
    initialized = false;
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("scroll", onNativeScroll);
    window.removeEventListener("keydown", onKeyDown);
  };
}

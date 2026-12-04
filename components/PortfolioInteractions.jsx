"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const MAGNETIC_SELECTOR = [
  ".playful-btn",
  ".uiux-detail-btn",
  ".creative-view-btn",
  ".dim3d-view-btn",
  ".selected-view-btn",
  ".say-hello-btn",
  ".btn-send",
  ".resume-btn",
  ".sidebar-resume-link",
  ".back-btn",
].join(", ");

const POLAROID_SELECTOR = [
  ".scrapbook-photo-card",
  ".about-art-print",
  ".uiux-scrap-card",
  ".uiux-featured-spread .uiux-image-trigger",
  ".creative-card",
].join(", ");

const FLOWER_SRC_RE =
  /(botanical-bouquet|flower1|flower2|lily|marigold)\.png/i;

const MAGNETIC_HALO_PX = 20;
const MAGNETIC_MAX_X = 7;
const MAGNETIC_MAX_Y = 5;
const POLAROID_MAX_TILT_DEG = 4.2;

export default function PortfolioInteractions() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const finePointerQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let hoverEnabled = finePointerQuery.matches && !reducedMotionQuery.matches;
    let bloomEnabled = !reducedMotionQuery.matches;

    // --------------------------------------------------
    // 1. Magnetic Buttons (proximity + hover spring pull)
    // --------------------------------------------------
    const magneticStates = new Map();
    let magRafId = null;

    const tickMagnetic = () => {
      let anyActive = false;

      magneticStates.forEach((state, el) => {
        if (!el.isConnected) {
          magneticStates.delete(el);
          return;
        }

        state.cx += (state.tx - state.cx) * 0.2;
        state.cy += (state.ty - state.cy) * 0.2;

        if (
          Math.abs(state.tx) < 0.01 &&
          Math.abs(state.ty) < 0.01 &&
          Math.abs(state.cx) < 0.05 &&
          Math.abs(state.cy) < 0.05
        ) {
          el.style.removeProperty("--mag-x");
          el.style.removeProperty("--mag-y");
          el.classList.remove("is-magnetic");
          magneticStates.delete(el);
          return;
        }

        el.style.setProperty("--mag-x", `${state.cx.toFixed(2)}px`);
        el.style.setProperty("--mag-y", `${state.cy.toFixed(2)}px`);
        anyActive = true;
      });

      if (anyActive) {
        magRafId = requestAnimationFrame(tickMagnetic);
      } else {
        magRafId = null;
      }
    };

    const ensureMagRaf = () => {
      if (magRafId === null && magneticStates.size > 0) {
        magRafId = requestAnimationFrame(tickMagnetic);
      }
    };

    const resetAllMagnetic = () => {
      magneticStates.forEach((state) => {
        state.tx = 0;
        state.ty = 0;
      });
      if (!hoverEnabled) {
        magneticStates.forEach((_, el) => {
          el.style.removeProperty("--mag-x");
          el.style.removeProperty("--mag-y");
          el.classList.remove("is-magnetic");
        });
        magneticStates.clear();
        if (magRafId !== null) {
          cancelAnimationFrame(magRafId);
          magRafId = null;
        }
      } else {
        ensureMagRaf();
      }
    };

    const handleMagneticMove = (e) => {
      if (!hoverEnabled) return;
      if (e.pointerType && e.pointerType !== "mouse") return;

      const buttons = document.querySelectorAll(MAGNETIC_SELECTOR);
      let closestBtn = null;
      let closestDist = Infinity;

      buttons.forEach((btn) => {
        if (btn.disabled) return;
        const rect = btn.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        const withinX =
          e.clientX >= rect.left - MAGNETIC_HALO_PX &&
          e.clientX <= rect.right + MAGNETIC_HALO_PX;
        const withinY =
          e.clientY >= rect.top - MAGNETIC_HALO_PX &&
          e.clientY <= rect.bottom + MAGNETIC_HALO_PX;

        if (!withinX || !withinY) return;

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dist = Math.hypot(e.clientX - centerX, e.clientY - centerY);

        if (dist < closestDist) {
          closestDist = dist;
          closestBtn = { btn, rect, centerX, centerY };
        }
      });

      magneticStates.forEach((state, el) => {
        if (!closestBtn || el !== closestBtn.btn) {
          state.tx = 0;
          state.ty = 0;
        }
      });

      if (closestBtn) {
        const { btn, rect, centerX, centerY } = closestBtn;
        const halfW = rect.width / 2 + MAGNETIC_HALO_PX;
        const halfH = rect.height / 2 + MAGNETIC_HALO_PX;
        const normX = Math.max(-1, Math.min(1, (e.clientX - centerX) / halfW));
        const normY = Math.max(-1, Math.min(1, (e.clientY - centerY) / halfH));

        let state = magneticStates.get(btn);
        if (!state) {
          state = { cx: 0, cy: 0, tx: 0, ty: 0 };
          magneticStates.set(btn, state);
        }

        state.tx = normX * MAGNETIC_MAX_X;
        state.ty = normY * MAGNETIC_MAX_Y;
        btn.classList.add("is-magnetic");
      }

      ensureMagRaf();
    };

    // --------------------------------------------------
    // 2. Interactive Polaroid Cards (3D tilt + float)
    // --------------------------------------------------
    const polaroidStates = new Map();
    let tiltRafId = null;

    const tickPolaroids = () => {
      let anyActive = false;

      polaroidStates.forEach((state, card) => {
        if (!card.isConnected) {
          polaroidStates.delete(card);
          return;
        }

        state.rx += (state.trx - state.rx) * 0.16;
        state.ry += (state.try - state.ry) * 0.16;
        state.ty += (state.tty - state.ty) * 0.16;

        if (
          !state.hovered &&
          Math.abs(state.rx) < 0.05 &&
          Math.abs(state.ry) < 0.05 &&
          Math.abs(state.ty) < 0.08
        ) {
          card.style.removeProperty("--tilt-rx");
          card.style.removeProperty("--tilt-ry");
          card.style.removeProperty("--tilt-y");
          card.classList.remove("is-tilting");
          polaroidStates.delete(card);
          return;
        }

        card.style.setProperty("--tilt-rx", `${state.rx.toFixed(2)}deg`);
        card.style.setProperty("--tilt-ry", `${state.ry.toFixed(2)}deg`);
        card.style.setProperty("--tilt-y", `${state.ty.toFixed(2)}px`);
        anyActive = true;
      });

      if (anyActive) {
        tiltRafId = requestAnimationFrame(tickPolaroids);
      } else {
        tiltRafId = null;
      }
    };

    const ensureTiltRaf = () => {
      if (tiltRafId === null && polaroidStates.size > 0) {
        tiltRafId = requestAnimationFrame(tickPolaroids);
      }
    };

    const resetAllPolaroids = () => {
      polaroidStates.forEach((state, card) => {
        state.hovered = false;
        state.trx = 0;
        state.try = 0;
        state.tty = 0;
        if (!hoverEnabled) {
          card.style.removeProperty("--tilt-rx");
          card.style.removeProperty("--tilt-ry");
          card.style.removeProperty("--tilt-y");
          card.classList.remove("is-tilting");
        }
      });
      if (!hoverEnabled) {
        polaroidStates.clear();
        if (tiltRafId !== null) {
          cancelAnimationFrame(tiltRafId);
          tiltRafId = null;
        }
      } else {
        ensureTiltRaf();
      }
    };

    const getPolaroidCards = () =>
      Array.from(document.querySelectorAll(POLAROID_SELECTOR));

    const bindPolaroids = () => {
      const cards = getPolaroidCards();
      const cleanups = [];

      cards.forEach((card) => {
        card.classList.add("polaroid-tilt-card");

        const onMove = (e) => {
          if (!hoverEnabled) return;
          if (e.pointerType && e.pointerType !== "mouse") return;

          const rect = card.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) return;

          const px = (e.clientX - rect.left) / rect.width - 0.5;
          const py = (e.clientY - rect.top) / rect.height - 0.5;

          // Dampen tilt slightly while hovering directly over an action button
          const overButton = Boolean(
            e.target &&
              e.target instanceof Element &&
              e.target.closest("button, a") &&
              !card.matches("button, a")
          );
          const scale = overButton ? 0.35 : 1;

          let state = polaroidStates.get(card);
          if (!state) {
            state = { rx: 0, ry: 0, ty: 0, trx: 0, try: 0, tty: 0, hovered: true };
            polaroidStates.set(card, state);
          }

          state.hovered = true;
          state.trx = -py * POLAROID_MAX_TILT_DEG * 2 * scale;
          state.try = px * POLAROID_MAX_TILT_DEG * 2 * scale;
          state.tty = -6;
          card.classList.add("is-tilting");
          ensureTiltRaf();
        };

        const onLeave = () => {
          const state = polaroidStates.get(card);
          if (!state) return;
          state.hovered = false;
          state.trx = 0;
          state.try = 0;
          state.tty = 0;
          ensureTiltRaf();
        };

        card.addEventListener("pointermove", onMove, { passive: true });
        card.addEventListener("pointerleave", onLeave, { passive: true });

        cleanups.push(() => {
          card.removeEventListener("pointermove", onMove);
          card.removeEventListener("pointerleave", onLeave);
        });
      });

      return () => cleanups.forEach((fn) => fn());
    };

    // --------------------------------------------------
    // 3. Bloom-on-Scroll Decorative Flowers (once/visit)
    // --------------------------------------------------
    let flowerObserver = null;
    const bloomedFlowers = new WeakSet();

    const setupFlowerBlooms = () => {
      if (flowerObserver) {
        flowerObserver.disconnect();
        flowerObserver = null;
      }

      const imgs = Array.from(document.querySelectorAll("img")).filter((img) => {
        if (img.closest("aside, header")) return false;
        const rawSrc = img.getAttribute("src") || "";
        let decodedSrc = rawSrc;
        try {
          decodedSrc = decodeURIComponent(rawSrc);
        } catch {
          decodedSrc = rawSrc;
        }
        return FLOWER_SRC_RE.test(decodedSrc);
      });

      if (!bloomEnabled) {
        imgs.forEach((img) => {
          img.classList.remove("bloom-flower-target", "is-bloomed");
          img.style.removeProperty("--bloom-delay");
        });
        return;
      }

      const pending = imgs.filter((img) => !bloomedFlowers.has(img));
      if (pending.length === 0) return;

      pending.forEach((img) => {
        img.classList.add("bloom-flower-target");
      });

      flowerObserver = new IntersectionObserver(
        (entries, observer) => {
          let batchIndex = 0;
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const target = entry.target;
            if (!bloomedFlowers.has(target)) {
              bloomedFlowers.add(target);
              const delayMs = Math.min(batchIndex * 90, 270);
              batchIndex += 1;
              target.style.setProperty("--bloom-delay", `${delayMs}ms`);
              target.classList.add("is-bloomed");
            }
            observer.unobserve(target);
          });
        },
        {
          threshold: 0.15,
          rootMargin: "0px 0px -24px 0px",
        }
      );

      pending.forEach((img) => flowerObserver.observe(img));
    };

    const unbindPolaroids = bindPolaroids();
    setupFlowerBlooms();

    const handleWindowLeave = () => {
      resetAllMagnetic();
      resetAllPolaroids();
    };

    const updateMediaStates = () => {
      hoverEnabled = finePointerQuery.matches && !reducedMotionQuery.matches;
      bloomEnabled = !reducedMotionQuery.matches;

      if (!hoverEnabled) {
        resetAllMagnetic();
        resetAllPolaroids();
      }
      setupFlowerBlooms();
    };

    window.addEventListener("pointermove", handleMagneticMove, { passive: true });
    window.addEventListener("blur", handleWindowLeave);
    document.addEventListener("mouseleave", handleWindowLeave);

    const addMQListener = (mq, fn) => {
      if (mq.addEventListener) mq.addEventListener("change", fn);
      else if (mq.addListener) mq.addListener(fn);
    };
    const removeMQListener = (mq, fn) => {
      if (mq.removeEventListener) mq.removeEventListener("change", fn);
      else if (mq.removeListener) mq.removeListener(fn);
    };

    addMQListener(finePointerQuery, updateMediaStates);
    addMQListener(reducedMotionQuery, updateMediaStates);

    return () => {
      if (magRafId !== null) cancelAnimationFrame(magRafId);
      if (tiltRafId !== null) cancelAnimationFrame(tiltRafId);
      if (flowerObserver) flowerObserver.disconnect();
      unbindPolaroids();

      magneticStates.forEach((_, el) => {
        el.style.removeProperty("--mag-x");
        el.style.removeProperty("--mag-y");
        el.classList.remove("is-magnetic");
      });
      magneticStates.clear();

      polaroidStates.forEach((_, card) => {
        card.style.removeProperty("--tilt-rx");
        card.style.removeProperty("--tilt-ry");
        card.style.removeProperty("--tilt-y");
        card.classList.remove("is-tilting");
      });
      polaroidStates.clear();

      window.removeEventListener("pointermove", handleMagneticMove);
      window.removeEventListener("blur", handleWindowLeave);
      document.removeEventListener("mouseleave", handleWindowLeave);
      removeMQListener(finePointerQuery, updateMediaStates);
      removeMQListener(reducedMotionQuery, updateMediaStates);
    };
  }, [pathname]);

  return null;
}

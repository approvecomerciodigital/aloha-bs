"use client";

import { useEffect } from "react";
import type Lenis from "lenis";

import { prefersReducedMotion } from "@/lib/motion";

/**
 * Lenis no mesmo relógio do GSAP (padrão do projeto de referência): um único
 * ticker para Lenis e ScrollTrigger, assim o `scrub` nunca treme. No toque o
 * celular usa a rolagem nativa, que é a mais fluida.
 */
let instance: Lenis | null = null;

export function scrollToTarget(target: string, offset = -72) {
  const el = document.querySelector<HTMLElement>(target);
  if (!el) return;
  if (instance) instance.scrollTo(el, { offset, duration: 1.4 });
  else {
    const y = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top: y, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }
}

export function lockScroll(lock: boolean) {
  if (instance) {
    if (lock) instance.stop();
    else instance.start();
  }
  document.documentElement.classList.toggle("is-locked", lock);
}

export function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      const [{ default: LenisCtor }, { gsap, ScrollTrigger }] = await Promise.all([import("lenis"), import("@/lib/gsap")]);
      if (cancelled) return;
      const lenis = new LenisCtor({ duration: 1.15, anchors: { offset: -72 } });
      instance = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      cleanup = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        instance = null;
      };
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return null;
}

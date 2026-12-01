"use client";

import { useEffect, useRef } from "react";

import { prefersReducedMotion } from "@/lib/motion";

interface Props {
  src: string;
  poster: string;
  /** versão vertical para telas estreitas */
  mobileSrc?: string;
  mobilePoster?: string;
  className?: string;
}

/**
 * Vídeo de fundo leve: escolhe o arquivo (horizontal/vertical) depois de
 * montar, toca só quando está na tela e respeita movimento reduzido.
 *
 * Safari/iOS só fazem autoplay se o atributo `muted` existir no HTML — o
 * React define apenas a propriedade, então o atributo é escrito à mão.
 */
export function BgVideo({ src, poster, mobileSrc, mobilePoster, className = "" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
    v.setAttribute("webkit-playsinline", "");

    const narrow = window.matchMedia("(max-width: 700px)").matches;
    if (narrow && mobilePoster) v.poster = mobilePoster;
    if (prefersReducedMotion()) return;

    v.src = narrow && mobileSrc ? mobileSrc : src;
    v.load();

    let visible = false;
    const tryPlay = () => {
      if (visible) v.play().catch(() => {});
    };
    v.addEventListener("canplay", tryPlay);

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible) tryPlay();
        else v.pause();
      },
      { threshold: 0.01 },
    );
    io.observe(v);

    // iOS em modo economia bloqueia autoplay: o primeiro toque destrava
    const unlock = () => tryPlay();
    window.addEventListener("touchstart", unlock, { once: true, passive: true });

    return () => {
      io.disconnect();
      v.removeEventListener("canplay", tryPlay);
      window.removeEventListener("touchstart", unlock);
    };
  }, [src, mobileSrc, mobilePoster]);

  return <video ref={ref} className={className} poster={poster} muted autoPlay loop playsInline preload="metadata" aria-hidden />;
}

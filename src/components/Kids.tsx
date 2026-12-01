"use client";

import Image from "next/image";
import { useRef } from "react";

import { BLUR } from "@/data/blur";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

/** Espaço Kids — novidade anunciada no Instagram. */
export function Kids() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(".kd__photo", { y: 80, rotate: -3, scale: 0.92 }, {
        y: -40,
        rotate: 0,
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "center center", scrub: 0.8 },
      });
    },
    { scope: root },
  );

  return (
    <section className="kd" id="kids" ref={root} aria-labelledby="kd-title">
      <div className="container kd__grid">
        <div className="kd__copy">
          <p className="eyebrow" data-fade>
            Novo Espaço Kids
          </p>
          <h2 id="kd-title" className="section-title" data-split>
            Em breve, um espaço para as <em>crianças.</em>
          </h2>
          <p className="lead" data-fade="0.1">
            Estamos preparando um espaço especial para os pequenos se divertirem enquanto você aproveita a quadra. Em breve
            divulgaremos a data de lançamento.
          </p>
        </div>
        <figure className="kd__photo">
          <Image src="/media/kids-playground-full.webp" alt="Projeto do Espaço Kids da Aloha" fill sizes="(max-width: 900px) 92vw, 50vw" placeholder="blur" blurDataURL={BLUR["kids-playground-full"]} />
          <figcaption className="glass-chip">Inauguração em breve</figcaption>
        </figure>
      </div>
    </section>
  );
}

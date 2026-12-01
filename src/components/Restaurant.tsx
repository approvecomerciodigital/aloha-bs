"use client";

import Image from "next/image";
import { useRef } from "react";

import { BgVideo } from "@/components/BgVideo";
import { ArrowUpRight } from "@/components/Icons";
import { BLUR } from "@/data/blur";
import { VIDEOS } from "@/data/videos";
import { SITE } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

/** Painéis com os vídeos originais do Instagram (npm run videos). */
const PANELS = [
  {
    key: "chopp",
    tag: "Trincando de gelado",
    title: "Chopp",
    text: "Tirado na hora, colarinho no ponto e caneca gelada — do jeito que o pós-jogo pede.",
    img: "bar-lights",
  },
  {
    key: "drinks",
    tag: "Vários drinks",
    title: "Drinks",
    text: "Gin, Licor 43 e drinks coloridos da casa, servidos nas mesas de frente para a quadra.",
    img: "food-chips",
  },
];

/**
 * Bar & Restaurante: título em escala de cinema e dois painéis (porções e
 * chopp) que se abrem como cortinas e andam em velocidades diferentes.
 */
export function Restaurant() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);

      gsap.fromTo(".rs__giant", { xPercent: 6 }, {
        xPercent: -18,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });

      q<HTMLElement>(".rs__panel").forEach((p, i) => {
        gsap.fromTo(p.querySelector(".rs__media"), { clipPath: "inset(14% 10% 14% 10% round 32px)" }, {
          clipPath: "inset(0% 0% 0% 0% round 28px)",
          ease: "none",
          scrollTrigger: { trigger: p, start: "top 92%", end: "top 30%", scrub: 0.6 },
        });
        gsap.fromTo(p.querySelector(".rs__media-in"), { scale: 1.3 }, {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: p, start: "top bottom", end: "bottom top", scrub: true },
        });
        gsap.fromTo(p, { y: i % 2 ? 120 : 0 }, {
          y: i % 2 ? -40 : 0,
          ease: "none",
          scrollTrigger: { trigger: ".rs__panels", start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section className="rs" id="restaurante" ref={root} aria-labelledby="rs-title">
      <p className="rs__giant display" aria-hidden>
        Bar &amp; Restaurante
      </p>

      <div className="container rs__head">
        <p className="script rs__script" data-fade>
          depois do jogo
        </p>
        <h2 id="rs-title" className="section-title section-title--light" data-split>
          Chopp gelado. <em>Drinks da casa.</em>
        </h2>
        <p className="lead lead--light" data-fade="0.1">
          Saiu da quadra, sentou à mesa: o bar e restaurante da Aloha fica de frente para a areia, com mesa cheia, luzes acesas
          e a resenha que continua depois do último ponto.
        </p>
      </div>

      <div className="container rs__panels">
        {PANELS.map((p) => (
          <article className={`rs__panel rs__panel--${p.key}`} key={p.key}>
            <div className="rs__media">
              <div className="rs__media-in">
                {VIDEOS.has(p.key) ? (
                  <BgVideo src={`/media/video/${p.key}.mp4`} poster={`/media/video/${p.key}.webp`} />
                ) : (
                  <Image src={`/media/${p.img}.webp`} alt={p.title} fill sizes="(max-width: 900px) 92vw, 44vw" placeholder="blur" blurDataURL={BLUR[p.img]} />
                )}
              </div>
              <div className="rs__caption">
                <p className="script">{p.tag}</p>
                <h3 className="display">{p.title}</h3>
              </div>
            </div>
            <p className="rs__text">{p.text}</p>
          </article>
        ))}
      </div>

      <div className="container rs__cta" data-fade>
        <a className="btn btn--orange" href={SITE.phones.festas.href} target="_blank" rel="noopener">
          Reservar mesa para o grupo <ArrowUpRight width={18} height={18} />
        </a>
        <a className="btn btn--ghost" href={SITE.instagram} target="_blank" rel="noopener">
          Ver o cardápio no {SITE.handle}
        </a>
      </div>
    </section>
  );
}

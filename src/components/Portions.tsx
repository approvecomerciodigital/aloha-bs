"use client";

import Image from "next/image";
import { useRef } from "react";

import { BgVideo } from "@/components/BgVideo";
import { ArrowUpRight } from "@/components/Icons";
import { BLUR } from "@/data/blur";
import { SITE } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

/* Pratos dos vídeos/foto originais da Aloha (referencias/). */
const DISHES = [
  {
    key: "tabua",
    tag: "Pra mesa toda",
    name: "Tábua mineira",
    text: "Mandioca cremosa, torresmo crocante e couve na tábua, do jeito mineiro.",
    video: "tabua",
  },
  {
    key: "picanha",
    tag: "Na chapa",
    name: "Chapa de picanha",
    text: "Picanha com abacaxi e provolone derretido, servida chiando na chapa.",
    video: "picanha",
  },
  {
    key: "burger",
    tag: "Hamburgueria",
    name: "Burgers",
    text: "Pão macio, queijo, salada e acompanhamento crocante na cestinha.",
    img: "burger",
  },
] as const;

/**
 * Porções & Burgers: três pratos em mídia grande, cada um abrindo como
 * cortina e andando em velocidade própria (o do meio desce mais).
 */
export function Portions() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      q<HTMLElement>(".pt__dish").forEach((d, i) => {
        gsap.fromTo(d.querySelector(".pt__media"), { clipPath: "inset(18% 12% 18% 12% round 28px)" }, {
          clipPath: "inset(0% 0% 0% 0% round 24px)",
          ease: "none",
          scrollTrigger: { trigger: d, start: "top 95%", end: "top 40%", scrub: 0.6 },
        });
        gsap.fromTo(d.querySelector(".pt__media-in"), { scale: 1.25 }, {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: d, start: "top bottom", end: "bottom top", scrub: true },
        });
        mm.add("(min-width: 901px)", () => {
          gsap.fromTo(d, { y: i === 1 ? 140 : 40 }, {
            y: i === 1 ? -40 : -10,
            ease: "none",
            scrollTrigger: { trigger: ".pt__grid", start: "top bottom", end: "bottom top", scrub: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section className="pt" id="porcoes" ref={root} aria-labelledby="pt-title">
      <div className="container pt__head">
        <p className="eyebrow eyebrow--light" data-fade>
          Porções &amp; Burgers
        </p>
        <h2 id="pt-title" className="section-title section-title--light" data-split>
          Pra dividir com a <em>resenha toda.</em>
        </h2>
        <p className="lead lead--light" data-fade="0.1">
          Do petisco mineiro à chapa chiando, passando pela hamburgueria: a cozinha da Aloha segura a mesa cheia depois do
          jogo.
        </p>
      </div>

      <div className="container pt__grid">
        {DISHES.map((d) => (
          <article className={`pt__dish pt__dish--${d.key}`} key={d.key}>
            <div className="pt__media">
              <div className="pt__media-in">
                {"video" in d ? (
                  <BgVideo src={`/media/video/${d.video}.mp4`} poster={`/media/video/${d.video}.webp`} />
                ) : (
                  <Image src={`/media/${d.img}.webp`} alt={d.name} fill sizes="(max-width: 900px) 92vw, 30vw" placeholder="blur" blurDataURL={BLUR[d.img]} />
                )}
              </div>
              <p className="pt__tag glass-chip">{d.tag}</p>
            </div>
            <h3 className="pt__name display">{d.name}</h3>
            <p className="pt__text">{d.text}</p>
          </article>
        ))}
      </div>

      <div className="container pt__cta" data-fade>
        <a className="btn btn--orange" href={SITE.pedidos || SITE.phones.delivery.href} target="_blank" rel="noopener">
          Ver cardápio e pedir <ArrowUpRight width={18} height={18} />
        </a>
      </div>
    </section>
  );
}

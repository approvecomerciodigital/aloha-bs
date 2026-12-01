"use client";

import Image from "next/image";
import { useRef } from "react";

import { ArrowUpRight, Star, WhatsApp } from "@/components/Icons";
import { BgVideo } from "@/components/BgVideo";
import { BLUR } from "@/data/blur";
import { SITE } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

/* Almoço executivo — opções de proteína */
const MENU = [
  { name: "Bife acebolado", note: "Contrafilé na chapa com cebola dourada" },
  { name: "Filé de frango grelhado", note: "Grelhado na hora" },
  { name: "Filé de peixe empanado", note: "Crocante por fora, macio por dentro" },
];

const SHOTS = [
  { src: "food-contrafile", alt: "Bife de contrafilé acebolado", speed: 10, cls: "kt__shot--b" },
  { src: "food-frango", alt: "Filé de frango grelhado acebolado", speed: -6, cls: "kt__shot--c" },
  { src: "food-prato", alt: "Prato do almoço da Aloha com feijão, farofa, arroz e proteína", speed: 16, cls: "kt__shot--d" },
];

/* informações do vídeo de divulgação do almoço */
const FACTS = [
  { k: "Prato P", v: "R$ 19,90" },
  { k: "Prato G", v: "R$ 24,90" },
  { k: "Opção Fit", v: "Salada + proteína" },
  { k: "Seg a sáb", v: "Cardápio do dia" },
];

/** Bar & Cozinha: colagem editorial com parallax em velocidades diferentes. */
export function Kitchen() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>(".kt__shot").forEach((el) => {
        const speed = Number(el.dataset.speed);
        gsap.fromTo(el, { yPercent: -speed }, {
          yPercent: speed,
          ease: "none",
          scrollTrigger: { trigger: ".kt__collage", start: "top bottom", end: "bottom top", scrub: true },
        });
        gsap.from(el.querySelector(".kt__shot-in"), {
          clipPath: "inset(100% 0% 0% 0% round 24px)",
          duration: 1.4,
          ease: "apple",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });
      gsap.fromTo(".kt__facts > div", { y: 24, autoAlpha: 0 }, {
        y: 0,
        autoAlpha: 1,
        stagger: 0.08,
        duration: 0.9,
        ease: "apple",
        scrollTrigger: { trigger: ".kt__facts", start: "top 92%", once: true },
      });
      gsap.fromTo(".kt__row", { y: 30, autoAlpha: 0 }, {
        y: 0,
        autoAlpha: 1,
        stagger: 0.08,
        duration: 1,
        ease: "apple",
        scrollTrigger: { trigger: ".kt__menu", start: "top 85%", once: true },
      });
      gsap.from(".kt__stars svg", {
        scale: 0,
        rotate: -90,
        stagger: 0.07,
        duration: 0.8,
        ease: "back.out(2.4)",
        scrollTrigger: { trigger: ".kt__delivery", start: "top 85%", once: true },
      });
    },
    { scope: root },
  );

  return (
    <section className="kt" id="cozinha" ref={root} aria-labelledby="kt-title">
      <div className="container kt__grid">
        <div className="kt__copy">
          <p className="eyebrow eyebrow--light" data-fade>
            Almoço &amp; Delivery
          </p>
          <h2 id="kt-title" className="section-title section-title--light" data-split>
            Agora você escolhe a <em>proteína.</em>
          </h2>
          <p className="lead lead--light" data-fade="0.1">
            Cardápio diferente todos os dias, de segunda a sábado. Comida brasileira de verdade, no salão de frente pra quadra ou
            na sua casa pelo delivery — sem taxa de entrega na região.
          </p>

          <div className="kt__exec">
            <h3>Almoço executivo</h3>
            <p>Escolha a sua proteína · batatas chips de cortesia no salão</p>
          </div>
          <dl className="kt__facts">
            {FACTS.map((f) => (
              <div key={f.k}>
                <dt>{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
          <ul className="kt__menu">
            {MENU.map((m) => (
              <li className="kt__row" key={m.name}>
                <span>{m.name}</span>
                <i />
                <small>{m.note}</small>
              </li>
            ))}
          </ul>
        </div>

        <div className="kt__collage">
          <figure className="kt__shot kt__shot--a kt__phone" data-speed={-10}>
            <div className="kt__shot-in">
              <BgVideo src="/media/video/almoco.mp4" poster="/media/video/almoco.webp" />
            </div>
          </figure>
          {SHOTS.map((s) => (
            <figure className={`kt__shot ${s.cls}`} key={s.src} data-speed={s.speed}>
              <div className="kt__shot-in">
                <Image src={`/media/${s.src}.webp`} alt={s.alt} fill sizes="(max-width: 900px) 60vw, 26vw" placeholder="blur" blurDataURL={BLUR[s.src]} />
              </div>
            </figure>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="kt__delivery glass" data-fade>
          <div className="kt__delivery-copy">
            <p className="kt__stars" aria-label="Avaliação 5 estrelas">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} width={18} height={18} />
              ))}
            </p>
            <h3>Peça seu almoço pelo delivery.</h3>
            <p>O que estão dizendo sobre o nosso almoço? Cinco estrelas. Também no iFood e no 99Food.</p>
          </div>
          <div className="kt__delivery-actions">
            {SITE.pedidos ? (
              <a className="btn btn--orange" href={SITE.pedidos} target="_blank" rel="noopener">
                Fazer pedido online <ArrowUpRight width={18} height={18} />
              </a>
            ) : (
              <a className="btn btn--orange" href={SITE.phones.delivery.href} target="_blank" rel="noopener">
                <WhatsApp width={18} height={18} /> {SITE.phones.delivery.display}
              </a>
            )}
            <a className="btn btn--ghost" href={SITE.ifood} target="_blank" rel="noopener">
              Pedir no iFood <ArrowUpRight width={18} height={18} />
            </a>
          </div>
        </div>
      </div>

    </section>
  );
}

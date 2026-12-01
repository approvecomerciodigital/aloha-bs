"use client";

import Image from "next/image";
import { useRef } from "react";

import { WhatsApp } from "@/components/Icons";
import { BLUR } from "@/data/blur";
import { SITE } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

const STEPS = [
  { n: "01", t: "Chama no WhatsApp", d: "Escolhe a modalidade e o melhor horário." },
  { n: "02", t: "Vem com roupa leve", d: "Protetor solar, garrafinha d’água e disposição." },
  { n: "03", t: "Pé na areia", d: "Professor acompanhando do aquecimento ao último ponto." },
];

/** Aulas experimentais — imagem que cresce com a rolagem + passo a passo. */
export function Classes() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(".cl__photo", { clipPath: "inset(8% 10% 8% 10% round 32px)" }, {
        clipPath: "inset(0% 0% 0% 0% round 32px)",
        ease: "none",
        scrollTrigger: { trigger: ".cl__photo", start: "top 95%", end: "center 55%", scrub: 0.6 },
      });
      gsap.fromTo(".cl__photo img", { scale: 1.3 }, {
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: ".cl__photo", start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.from(".cl__step", {
        x: -30,
        autoAlpha: 0,
        stagger: 0.12,
        duration: 1,
        ease: "apple",
        scrollTrigger: { trigger: ".cl__steps", start: "top 85%", once: true },
      });
      gsap.from(".cl__step-line", {
        scaleX: 0,
        transformOrigin: "0 50%",
        stagger: 0.12,
        duration: 1.2,
        ease: "apple",
        scrollTrigger: { trigger: ".cl__steps", start: "top 85%", once: true },
      });
    },
    { scope: root },
  );

  return (
    <section className="cl" id="aulas" ref={root} aria-labelledby="cl-title">
      <div className="container cl__grid">
        <figure className="cl__photo">
          <Image src="/media/aula-scene.webp" alt="Quadra da Aloha com o mural ao fundo e raquetes de beach tennis na areia" fill sizes="(max-width: 900px) 92vw, 48vw" placeholder="blur" blurDataURL={BLUR["aula-scene"]} style={{ objectPosition: "50% 62%" }} />
          <figcaption className="glass-chip">Futevôlei · Beach Tennis · Vôlei</figcaption>
        </figure>

        <div className="cl__copy">
          <p className="script cl__script" data-fade>
            Que tal
          </p>
          <h2 id="cl-title" className="section-title" data-split>
            Começar a semana praticando um <em>esporte novo?</em>
          </h2>
          <p className="lead" data-fade="0.1">
            Agende sua aula experimental e venha viver essa experiência. Turmas para todos os níveis, da primeira raquetada ao
            treino de competição.
          </p>

          <ol className="cl__steps">
            {STEPS.map((s) => (
              <li className="cl__step" key={s.n}>
                <span className="cl__step-n">{s.n}</span>
                <div>
                  <b>{s.t}</b>
                  <p>{s.d}</p>
                </div>
                <i className="cl__step-line" />
              </li>
            ))}
          </ol>

          <div className="cl__cta" data-fade="0.15">
            <a className="btn btn--orange" href={SITE.phones.aulas.href} target="_blank" rel="noopener">
              <WhatsApp width={18} height={18} /> Agendar aula experimental
            </a>
            <a className="cl__phone" href={SITE.phones.aulas.href} target="_blank" rel="noopener">
              <small>Aulas e horários</small>
              {SITE.phones.aulas.display}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

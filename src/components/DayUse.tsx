"use client";

import Image from "next/image";
import { useRef } from "react";

import { ArrowUpRight, Clock, WhatsApp } from "@/components/Icons";
import { BLUR } from "@/data/blur";
import { SITE } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

const PLANS = [
  { days: "Seg a Sex", from: "a partir das 14h", price: 20, student: 15 },
  { days: "Sáb e Dom", from: "a partir das 8h", price: 25, student: 20 },
];

/**
 * Day Use: o mural "Aloha" ocupa a tela com parallax. Os preços aparecem em
 * painéis de vidro (o único lugar com glass forte, para não exagerar).
 */
export function DayUse() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(".du__bg img", { yPercent: -10, scale: 1.2 }, {
        yPercent: 10,
        scale: 1.08,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.from(".du__plan", {
        y: 80,
        autoAlpha: 0,
        rotateX: -18,
        transformOrigin: "50% 100%",
        duration: 1.3,
        stagger: 0.12,
        ease: "apple",
        scrollTrigger: { trigger: ".du__plans", start: "top 85%", once: true },
      });
      // Niltão: a foto abre como uma cortina e o nome atravessa
      const tl = gsap.timeline({ scrollTrigger: { trigger: ".du__king", start: "top 78%", once: true } });
      tl.fromTo(".du__king-photo", { clipPath: "inset(12% 12% 12% 12% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.6, ease: "apple" })
        .fromTo(".du__king-photo img", { scale: 1.3 }, { scale: 1, duration: 1.8, ease: "apple" }, 0);
      gsap.fromTo(".du__king-name", { xPercent: 8 }, {
        xPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: ".du__king", start: "top bottom", end: "bottom top", scrub: true },
      });
    },
    { scope: root },
  );

  return (
    <section className="du" id="dayuse" ref={root} aria-labelledby="du-title">
      <div className="du__bg" aria-hidden>
        <Image src="/media/dayuse-bg.webp" alt="" fill sizes="100vw" placeholder="blur" blurDataURL={BLUR["dayuse-bg"]} />
      </div>
      <div className="du__shade" aria-hidden />

      <div className="container du__inner">
        <div className="du__head">
          <p className="script du__script" data-fade>
            Novo
          </p>
          <h2 id="du-title" className="section-title section-title--light" data-split>
            Day Use
            <br />
            todos os dias.
          </h2>
          <p className="lead lead--light" data-fade="0.1">
            A partir de 1º/12, as nossas 4 quadras ficam abertas para você jogar todos os dias. Chega com a galera, escolhe a
            modalidade e a areia é sua.
          </p>
        </div>

        <div className="du__plans">
          {PLANS.map((p) => (
            <article className="du__plan glass" key={p.days}>
              <header>
                <h3>{p.days}</h3>
                <p>
                  <Clock width={15} height={15} /> {p.from}
                </p>
              </header>
              <p className="du__price">
                <small>R$</small>
                {p.price}
              </p>
              <p className="du__student">
                Aluno Aloha <b>R$ {p.student}</b>
              </p>
            </article>
          ))}
          <article className="du__plan du__plan--club">
            <header>
              <h3>Clube Aloha</h3>
              <p>Jogue todos os dias do mês</p>
            </header>
            <p className="du__price">
              <small>R$</small>150<span>/mês</span>
            </p>
            <a className="du__club-cta" href={SITE.phones.aulas.href} target="_blank" rel="noopener">
              Quero ser do clube <ArrowUpRight width={18} height={18} />
            </a>
          </article>
        </div>

        <div className="du__king">
          <figure className="du__king-photo">
            <Image src="/media/niltao.webp" alt="Niltão, organizador do Day Use da Aloha" fill sizes="(max-width: 900px) 90vw, 36vw" placeholder="blur" blurDataURL={BLUR.niltao} />
          </figure>
          <div className="du__king-copy">
            <p className="eyebrow eyebrow--light" data-fade>
              Uma contratação de primeira
            </p>
            <p className="du__king-name display" aria-hidden>
              Niltão
            </p>
            <h3 className="du__king-title" data-split>
              O rei do Day Use agora é da Aloha.
            </h3>
            <p className="lead lead--light" data-fade="0.1">
              É ele quem organiza os jogos, monta os times e garante que ninguém fique de fora. Se liga no recado do Niltão: a
              resenha começa todo dia.
            </p>
            <a className="btn btn--orange" href={SITE.phones.aulas.href} target="_blank" rel="noopener" data-fade="0.2">
              <WhatsApp width={18} height={18} /> Reservar meu Day Use
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";

import { ArrowUpRight, WhatsApp } from "@/components/Icons";
import { Logo } from "@/components/Logo";
import { SITE } from "@/data/site";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

const TICKER = ["Futevôlei", "Beach Tennis", "Vôlei", "Funcional", "Day Use", "Bar", "Eventos"];

const AGENDA = [
  { d: "27–29", m: "nov", t: "1º Torneio de Futevôlei Aloha & FM Futevôlei", s: "10 anos da FM · Convidados, Misto, Aprendiz e Peladeiros" },
  { d: "21", m: "nov", t: "Final da Copa Sul-Americana no telão", s: "Jogo grande, mesa cheia e torcida junta" },
  { d: "20", m: "nov", t: "Feijoada com samba", s: "Feriado com roda de samba e feijoada completa" },
  { d: "15", m: "nov", t: "Gravação do DVD de Fernando Fernandes", s: "Seresta 2.0 ao vivo na Aloha" },
];

/** Eventos: faixa que acelera com a rolagem + agenda em linhas. */
export function Events() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const rows = gsap.utils.toArray<HTMLElement>(".ev__track");
      const loops = rows.map((row, i) =>
        gsap.to(row, { xPercent: i % 2 ? 0 : -50, startAt: { xPercent: i % 2 ? -50 : 0 }, duration: 38, ease: "none", repeat: -1 }),
      );
      // a velocidade da rolagem empurra a faixa
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const v = gsap.utils.clamp(-6, 6, self.getVelocity() / 220);
          loops.forEach((l) => {
            gsap.to(l, { timeScale: 1 + Math.abs(v), duration: 0.2, overwrite: true });
            gsap.to(l, { timeScale: 1, duration: 1.4, delay: 0.2, ease: "power2.out" });
          });
        },
      });
      gsap.from(".ev__row", {
        y: 50,
        autoAlpha: 0,
        stagger: 0.1,
        duration: 1.1,
        ease: "apple",
        scrollTrigger: { trigger: ".ev__list", start: "top 85%", once: true },
      });
      gsap.fromTo(".ev__party-logo", { rotate: -12, scale: 0.8 }, {
        rotate: 6,
        scale: 1.1,
        ease: "none",
        scrollTrigger: { trigger: ".ev__party", start: "top bottom", end: "bottom top", scrub: true },
      });
    },
    { scope: root },
  );

  return (
    <section className="ev" id="eventos" ref={root} aria-labelledby="ev-title">
      <div className="ev__ticker" aria-hidden>
        {[0, 1].map((r) => (
          <div className={`ev__band ev__band--${r}`} key={r}>
            <div className="ev__track">
              {[...TICKER, ...TICKER].map((t, i) => (
                <span key={i}>
                  {t}
                  <i>✦</i>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="container ev__head">
        <p className="eyebrow" data-fade>
          Eventos
        </p>
        <h2 id="ev-title" className="section-title" data-split>
          Agenda <em>lotada</em> na Aloha.
        </h2>
        <p className="lead" data-fade="0.1">
          Torneio, samba, show ao vivo e jogo no telão. Em novembro foi assim — e dezembro promete. Acompanhe as próximas datas
          no Instagram.
        </p>
      </div>

      <ol className="container ev__list">
        {AGENDA.map((a) => (
          <li className="ev__row" key={a.t}>
            <p className="ev__date">
              <b>{a.d}</b>
              <small>{a.m}</small>
            </p>
            <div className="ev__info">
              <h3>{a.t}</h3>
              <p>{a.s}</p>
            </div>
            <span className="ev__tag">Já rolou</span>
          </li>
        ))}
      </ol>

      <div className="container ev__more" data-fade>
        <a className="btn btn--dark" href={SITE.instagram} target="_blank" rel="noopener">
          Ver próximas datas no {SITE.handle} <ArrowUpRight width={18} height={18} />
        </a>
      </div>

      <div className="container">
        <div className="ev__party">
          <Logo className="ev__party-logo" label="" />
          <div className="ev__party-copy">
            <p className="script" data-fade>
              Bora comemorar?
            </p>
            <h3 className="display" data-split>
              Festas, aniversários e confraternizações.
            </h3>
            <p data-fade="0.1">Quadra, bar e cozinha para o seu evento. A gente cuida da estrutura, você chama a galera.</p>
            <a className="btn btn--light" href={SITE.phones.festas.href} target="_blank" rel="noopener" data-fade="0.15">
              <WhatsApp width={18} height={18} /> {SITE.phones.festas.display}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

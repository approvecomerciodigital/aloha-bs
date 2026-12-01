"use client";

import Image from "next/image";
import { useRef } from "react";

import { BgVideo } from "@/components/BgVideo";
import { BLUR } from "@/data/blur";
import { VIDEOS } from "@/data/videos";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

const SPORTS = [
  {
    name: "Futevôlei",
    tag: "O clássico da areia",
    text: "Pé, peito e cabeça. Turmas do iniciante ao avançado e o torneio que já virou tradição na Aloha.",
    img: "sport-futevolei",
    pos: "50% 55%",
    video: "futevolei",
  },
  {
    name: "Beach Tennis",
    tag: "Raquete na mão",
    text: "O esporte que mais cresce no Brasil, com professores que fazem você trocar bola já na primeira aula.",
    img: "aula-beachtennis",
    pos: "50% 70%",
    video: "beachtennis",
  },
  {
    name: "Vôlei",
    tag: "Rede alta",
    text: "Dupla, quarteto ou a resenha completa. Quadra oficial de areia para treinar ou só curtir o fim de tarde.",
    img: "sport-volei-quadra",
    pos: "50% 45%",
    video: "volei",
  },
  {
    name: "Funcional",
    tag: "Treino na areia",
    text: "Treino funcional com a resistência extra da areia. Aceitamos Gympass.",
    img: "sport-funcional",
    pos: "50% 55%",
    video: "funcional",
  },
] as const;

/**
 * Esportes: lista tipográfica à esquerda e um palco fixo à direita. Quando um
 * nome cruza o meio da tela, a foto correspondente é revelada por uma cortina
 * (clip-path) de baixo para cima. No celular o palco fica preso no topo.
 */
export function Sports() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const items = q<HTMLElement>(".sp__item");
      const shots = q<HTMLElement>(".sp__shot");
      const reduce = prefersReducedMotion();
      let current = 0;

      gsap.set(shots, { clipPath: "inset(100% 0% 0% 0%)" });
      gsap.set(shots[0], { clipPath: "inset(0% 0% 0% 0%)" });
      items[0].classList.add("is-active");

      const show = (i: number) => {
        if (i === current) return;
        const dir = i > current ? 1 : -1;
        items[current].classList.remove("is-active");
        items[i].classList.add("is-active");
        gsap.set(shots[i], { zIndex: 2 });
        gsap.set(shots[current], { zIndex: 1 });
        shots.forEach((s, k) => k !== i && k !== current && gsap.set(s, { zIndex: 0 }));
        if (reduce) {
          gsap.set(shots[i], { clipPath: "inset(0% 0% 0% 0%)" });
        } else {
          gsap.fromTo(
            shots[i],
            { clipPath: dir > 0 ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "apple", overwrite: true },
          );
          gsap.fromTo(shots[i].querySelector("img"), { scale: 1.25 }, { scale: 1.05, duration: 1.6, ease: "apple", overwrite: true });
        }
        q(".sp__count b")[0].textContent = String(i + 1).padStart(2, "0");
        current = i;
      };

      items.forEach((it, i) =>
        ScrollTrigger.create({
          trigger: it,
          start: "top 64%",
          end: "bottom 64%",
          onToggle: (self) => self.isActive && show(i),
        }),
      );

      if (!reduce) {
        // celular: cada foto abre como cortina ao entrar na tela
        q<HTMLElement>(".sp__inline").forEach((f) => {
          gsap.fromTo(f, { clipPath: "inset(18% 8% 0% 8% round 22px)" }, {
            clipPath: "inset(0% 0% 0% 0% round 22px)",
            ease: "none",
            scrollTrigger: { trigger: f, start: "top 95%", end: "top 45%", scrub: 0.6 },
          });
          gsap.fromTo(f.querySelector("img"), { scale: 1.25 }, {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: f, start: "top bottom", end: "bottom top", scrub: true },
          });
        });
        // o palco desacelera em relação à rolagem
        gsap.fromTo(".sp__stage-inner", { yPercent: -4 }, {
          yPercent: 4,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        });
      }
    },
    { scope: root },
  );

  return (
    <section className="sp" id="esportes" ref={root} aria-labelledby="sp-title">
      <div className="container sp__head">
        <p className="eyebrow eyebrow--light" data-fade>
          Modalidades
        </p>
        <div className="sp__title-row">
          <h2 id="sp-title" className="section-title section-title--light" data-split>
            Escolha o seu <em>jogo.</em>
          </h2>
          {/* a bola da hero rola até aqui e para ao lado do título */}
          <span className="sp__slot" aria-hidden>
            <span className="sp__shadow" />
          </span>
        </div>
      </div>

      <div className="container sp__grid">
        <div className="sp__stage">
          <div className="sp__stage-inner">
            {SPORTS.map((s, i) => (
              <figure className="sp__shot" key={s.name}>
                {"video" in s && VIDEOS.has(s.video) && <BgVideo src={`/media/video/${s.video}.mp4`} poster={`/media/video/${s.video}.webp`} />}
                <Image
                  src={`/media/${s.img}.webp`}
                  alt={s.name}
                  fill
                  sizes="(max-width: 900px) 92vw, 46vw"
                  style={{ objectPosition: s.pos }}
                  placeholder="blur"
                  blurDataURL={BLUR[s.img]}
                  priority={i === 0}
                />
              </figure>
            ))}
            <p className="sp__count glass-chip" aria-hidden>
              <b>01</b> / 0{SPORTS.length}
            </p>
          </div>
        </div>

        <ol className="sp__list">
          {SPORTS.map((s, i) => (
            <li className="sp__item" key={s.name}>
              <figure className="sp__inline">
                {"video" in s && VIDEOS.has(s.video) && <BgVideo src={`/media/video/${s.video}.mp4`} poster={`/media/video/${s.video}.webp`} />}
                <Image src={`/media/${s.img}.webp`} alt="" fill sizes="92vw" style={{ objectPosition: s.pos }} placeholder="blur" blurDataURL={BLUR[s.img]} />
              </figure>
              <span className="sp__num">0{i + 1}</span>
              <h3 className="sp__name">{s.name}</h3>
              <p className="sp__tag script">{s.tag}</p>
              <p className="sp__text">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

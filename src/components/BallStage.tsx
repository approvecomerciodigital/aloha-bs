"use client";

import { useRef } from "react";

import { BgVideo } from "@/components/BgVideo";
import { ArrowRight, WhatsApp } from "@/components/Icons";
import { scrollToTarget } from "@/components/SmoothScroll";
import { SITE } from "@/data/site";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { isFinePointer, prefersReducedMotion } from "@/lib/motion";

/** Palavras entre *asteriscos* acendem em laranja. */
const MANIFESTO =
  "*Sejam* *bem-vindos.* Aqui o dia começa com *aula* na areia, a tarde vira *Day* *Use* nas 4 quadras e a noite termina no *bar,* *restaurante* e *hamburgueria* — de frente pra rede.";
const WORDS = MANIFESTO.split(" ").map((w) => ({ word: w.replace(/\*/g, ""), hot: w.startsWith("*") }));

/**
 * Hero + Manifesto compartilham um "trilho" onde vive a bola de futevôlei.
 * Ao rolar, a bola sai da hero, rola (rotação proporcional à distância
 * percorrida) e pousa na areia da seção de baixo.
 */
export function BallStage() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const ball = q<HTMLElement>(".ball")[0];
      const slotA = q<HTMLElement>(".hero__slot")[0];
      // destino: ao lado do título "Escolha o seu jogo." (seção Esportes, fora do trilho)
      const slotB = document.querySelector<HTMLElement>(".sp__slot")!;
      const reduce = prefersReducedMotion();

      /* posiciona a bola sobre um slot (coordenadas relativas ao trilho) */
      const rel = (s: HTMLElement) => {
        const r = s.getBoundingClientRect();
        const t = el.getBoundingClientRect();
        return { x: r.left - t.left, y: r.top - t.top, w: r.width };
      };
      const place = () => {
        const a = rel(slotA);
        gsap.set(ball, { left: a.x, top: a.y, width: a.w, height: a.w });
      };
      place();
      const onRefreshInit = () => {
        gsap.set(ball, { x: 0, y: 0, scale: 1 });
        place();
      };
      ScrollTrigger.addEventListener("refreshInit", onRefreshInit);
      const cleanups: (() => void)[] = [() => ScrollTrigger.removeEventListener("refreshInit", onRefreshInit)];
      const done = () => () => cleanups.forEach((f) => f());

      if (reduce) {
        gsap.set(".sp__shadow", { autoAlpha: 0 });
        return done();
      }

      /* ── entrada da hero ── */
      const title = SplitText.create(".hero__title", { type: "lines", mask: "lines", linesClass: "split-line" });
      const intro = gsap.timeline({ defaults: { ease: "apple" } });
      intro
        .fromTo(".hero__bg", { scale: 1.22, filter: "brightness(0.2)" }, { scale: 1.06, filter: "brightness(1)", duration: 2.6, ease: "power2.out" }, 0)
        .from(".hero__eyebrow", { y: 20, autoAlpha: 0, duration: 1 }, 0.35)
        .from(".hero__script", { y: 30, autoAlpha: 0, rotate: -4, duration: 1.2 }, 0.45)
        .from(title.lines, { yPercent: 115, duration: 1.3, stagger: 0.1 }, 0.5)
        .from(".hero__sub", { y: 24, autoAlpha: 0, filter: "blur(8px)", duration: 1.1, clearProps: "filter" }, 0.8)
        .from(".hero__ctas > *", { y: 24, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.95)
        .from(".hero__chips > *", { y: 20, autoAlpha: 0, duration: 1, stagger: 0.06 }, 1.1)
        // a bola cai do céu, afunda na areia e assenta
        .fromTo(".ball__drop", { y: () => -window.innerHeight * 1.1, rotation: -220 }, { y: 0, rotation: 0, duration: 1.6, ease: "sand" }, 0.35)
        .fromTo(".hero__shadow", { scale: 0.2, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.9, ease: "power2.out" }, 0.85)
        .fromTo(".hero__dust i", { scale: 0, autoAlpha: 0.9, x: 0, y: 0 }, {
          scale: 1,
          autoAlpha: 0,
          x: (i) => (i % 2 ? 1 : -1) * (40 + i * 16),
          y: (i) => -20 - (i % 3) * 18,
          duration: 1.1,
          stagger: 0.015,
          ease: "power2.out",
        }, 0.98);

      /* flutuação sutil depois de assentar */
      gsap.to(".ball__float", { y: -10, duration: 2.4, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 2.2 });

      /* ── viagem da bola: hero → (pequena) lado esquerdo do vídeo → título "Escolha o seu jogo." ── */
      const slotV = q<HTMLElement>(".intro__via")[0];
      const path = () => {
        const a = rel(slotA), v = rel(slotV), b = rel(slotB);
        const d1 = Math.hypot(v.x - a.x, v.y - a.y);
        const d2 = Math.hypot(b.x - v.x, b.y - v.y);
        return { a, v, b, d1, d2 };
      };
      // fração do percurso no 1º trecho (proporcional à distância)
      const p0 = path();
      const t1 = p0.d1 / (p0.d1 + p0.d2);
      // rolar: ângulo = distância / circunferência média do trecho
      const turn = (dx: number, dist: number, w1: number, w2: number) => Math.sign(dx || 1) * (dist / (Math.PI * ((w1 + w2) / 2))) * 360;

      const travel = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          endTrigger: slotB,
          end: "center 55%",
          scrub: 0.9,
          invalidateOnRefresh: true,
        },
      });
      travel
        // trecho 1: encolhe e desce pelo lado esquerdo do vídeo
        .to(ball, { x: () => { const p = path(); return p.v.x - p.a.x; }, ease: "sine.inOut", duration: t1 }, 0)
        .to(ball, { y: () => { const p = path(); return p.v.y - p.a.y; }, ease: "power1.in", duration: t1 }, 0)
        .to(ball, { scale: () => { const p = path(); return p.v.w / p.a.w; }, ease: "power2.out", duration: t1 * 0.6 }, 0)
        .to(".ball__spin", { rotation: () => { const p = path(); return turn(p.v.x - p.a.x, p.d1, p.a.w, p.v.w); }, ease: "none", duration: t1 }, 0)
        // trecho 2: segue até o título e cresce um pouco para parar ao lado dele
        .to(ball, { x: () => { const p = path(); return p.b.x - p.a.x; }, ease: "sine.inOut", duration: 1 - t1 }, t1)
        .to(ball, { y: () => { const p = path(); return p.b.y - p.a.y; }, ease: "none", duration: 1 - t1 }, t1)
        .to(ball, { scale: () => { const p = path(); return p.b.w / p.a.w; }, ease: "power1.inOut", duration: 1 - t1 }, t1)
        .to(".ball__spin", {
          rotation: () => { const p = path(); return turn(p.v.x - p.a.x, p.d1, p.a.w, p.v.w) + turn(p.b.x - p.v.x, p.d2, p.v.w, p.b.w); },
          ease: "none",
          duration: 1 - t1,
        }, t1)
        .to(".hero__shadow", { autoAlpha: 0, scale: 0.4, duration: 0.12, ease: "power2.in" }, 0)
        .fromTo(".sp__shadow", { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1, duration: 0.08, ease: "power2.out" }, 0.92);

      /* ── saída da hero por rolagem ── */
      gsap
        .timeline({
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.6 },
          defaults: { ease: "none" },
        })
        .to(".hero__bg", { yPercent: 18, scale: 1.14 }, 0)
        .to(".hero__copy", { y: -110, autoAlpha: 0 }, 0)
        .to(".hero__chips", { y: 50, autoAlpha: 0 }, 0)
        .to(".hero__veil", { opacity: 1 }, 0);

      /* ── manifesto acende palavra a palavra ── */
      gsap.fromTo(".intro__word", { opacity: 0.14 }, {
        opacity: 1,
        stagger: 0.1,
        ease: "none",
        scrollTrigger: { trigger: ".intro__text", start: "top 80%", end: "bottom 52%", scrub: 0.8 },
      });
      gsap.fromTo(".intro__word.is-hot", { color: "#1a120c" }, {
        color: "#f26b1d",
        stagger: 0.1,
        ease: "none",
        scrollTrigger: { trigger: ".intro__text", start: "top 70%", end: "bottom 48%", scrub: 0.8 },
      });

      /* ── parallax do ponteiro na bola (só mouse) ── */
      if (isFinePointer()) {
        const px = gsap.quickTo(".ball__par", "x", { duration: 1.4, ease: "power3.out" });
        const py = gsap.quickTo(".ball__par", "y", { duration: 1.4, ease: "power3.out" });
        const pr = gsap.quickTo(".ball__par", "rotation", { duration: 1.6, ease: "power3.out" });
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          px(nx * 26);
          py(ny * 18);
          pr(nx * 8);
        };
        const hero = q<HTMLElement>(".hero")[0];
        hero.addEventListener("pointermove", onMove);
        cleanups.push(() => hero.removeEventListener("pointermove", onMove));
      }
      return done();
    },
    { scope: root },
  );

  return (
    <div className="track" ref={root}>
      <section className="hero" id="inicio" aria-label="Aloha Beach Sports">
        <div className="hero__bg" aria-hidden>
          <BgVideo
            src="/media/video/hero-drone.mp4"
            poster="/media/video/hero-drone.webp"
            mobileSrc="/media/video/hero-drone-m.mp4"
            mobilePoster="/media/video/hero-drone-m.webp"
          />
        </div>
        <div className="hero__shade" aria-hidden />
        <div className="hero__veil" aria-hidden />

        <div className="hero__inner container">
          <div className="hero__copy">
            <p className="hero__eyebrow eyebrow eyebrow--light">Arena Beach Sports · Eldorado, Contagem</p>
            <p className="hero__script script" aria-hidden>
              Aloha,
            </p>
            <h1 className="hero__title display">
              Viva essa
              <br />
              energia<span className="text-orange">.</span>
            </h1>
            <p className="hero__sub">
              Futevôlei, beach tennis, vôlei e funcional em 4 quadras de areia no Eldorado — com bar, restaurante e hamburgueria
              a poucos passos da rede.
            </p>
            <div className="hero__ctas">
              <a className="btn btn--orange" href={SITE.phones.aulas.href} target="_blank" rel="noopener">
                <WhatsApp width={18} height={18} /> Agendar aula experimental
              </a>
              <button className="btn btn--glass" onClick={() => scrollToTarget("#dayuse")}>
                Day Use a partir de R$ 20 <ArrowRight width={18} height={18} />
              </button>
            </div>
          </div>

          <div className="hero__slot" aria-hidden>
            <span className="hero__shadow" />
            <span className="hero__dust">
              {Array.from({ length: 10 }, (_, i) => (
                <i key={i} />
              ))}
            </span>
          </div>
        </div>

        <ul className="hero__chips container" aria-label="Destaques">
          <li className="glass-chip">
            <b>4</b> quadras de areia
          </li>
          <li className="glass-chip">
            <b>7/7</b> Day Use
          </li>
          <li className="glass-chip">Bar · Cozinha · Delivery</li>
          <li className="hero__scroll" aria-hidden>
            <span>Role</span>
            <i />
          </li>
        </ul>
      </section>

      <section className="intro" id="aloha" aria-label="Sobre a Aloha">
        <div className="container intro__grid">
          <div>
            <p className="eyebrow">Aloha Beach Sports</p>
            <h2 className="intro__text">
              {WORDS.map((w, i) => (
                <span key={i} className={`intro__word${w.hot ? " is-hot" : ""}`}>
                  {w.word}{" "}
                </span>
              ))}
            </h2>
          </div>

          <div className="intro__pad">
            {/* ponto de passagem: a bola desce pequena pelo lado esquerdo do vídeo */}
            <span className="intro__via" aria-hidden />
            <div className="intro__wall" aria-hidden>
              <BgVideo src="/media/video/boas-vindas.mp4" poster="/media/video/boas-vindas.webp" />
            </div>
            <p className="intro__caption glass-chip">
              <span className="script">a bola rola todos os dias</span>
            </p>
          </div>
        </div>

        <dl className="container intro__stats" data-stagger>
          <div>
            <dt>Quadras de areia</dt>
            <dd data-count="4">4</dd>
          </div>
          <div>
            <dt>Dias de Day Use</dt>
            <dd>
              <span data-count="7">7</span>
              <small>/7</small>
            </dd>
          </div>
          <div>
            <dt>Modalidades</dt>
            <dd data-count="4">4</dd>
          </div>
          <div>
            <dt>Na comunidade</dt>
            <dd>
              <span data-count="7.3" data-decimals="1">7,3</span>
              <small>mil</small>
            </dd>
          </div>
        </dl>
      </section>

      {/* a bola: posição/escala (rolagem) › queda (entrada) › mouse › flutuação › giro */}
      <div className="ball" aria-hidden>
        <div className="ball__drop">
          <div className="ball__par">
            <div className="ball__float">
              <div className="ball__spin">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/media/ball-aloha-lit.webp" alt="" width={900} height={900} draggable={false} fetchPriority="high" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

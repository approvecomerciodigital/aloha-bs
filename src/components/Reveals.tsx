"use client";

import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Entradas globais (padrão do projeto de referência):
 *  [data-split]  título sobe linha a linha por trás de uma máscara
 *  [data-fade]   elemento sobe com leve desfoque
 *  [data-stagger] filhos entram em sequência
 *  [data-count]  número conta até o valor
 */
export function Reveals() {
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const splits: SplitText[] = [];

    const run = () => {
      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        const split = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "split-line", autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.15,
              stagger: 0.09,
              ease: "apple",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            }),
        });
        splits.push(split);
      });

      gsap.utils.toArray<HTMLElement>("[data-fade]").forEach((el) => {
        gsap.fromTo(el, { y: 28, autoAlpha: 0, filter: "blur(8px)" }, {
          y: 0,
          autoAlpha: 1,
          filter: "blur(0px)",
          duration: 1.1,
          ease: "apple",
          delay: Number(el.dataset.fade || 0),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          clearProps: "filter",
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((el) => {
        gsap.fromTo(el.children, { y: 36, autoAlpha: 0 }, {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          stagger: 0.08,
          ease: "apple",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // sobe e cresce conforme a rolagem (logo gigante do rodapé)
      gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
        gsap.fromTo(el, { yPercent: 35, scale: 0.9 }, {
          yPercent: 0,
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom bottom", scrub: 0.6 },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const to = Number(el.dataset.count);
        const dec = Number(el.dataset.decimals || 0);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: to,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
          onUpdate: () => (el.textContent = obj.v.toLocaleString("pt-BR", { minimumFractionDigits: dec, maximumFractionDigits: dec })),
        });
      });
      ScrollTrigger.refresh();
    };

    let alive = true;
    document.fonts.ready.then(() => alive && run());
    return () => {
      alive = false;
      splits.forEach((s) => s.revert());
    };
  });

  return null;
}

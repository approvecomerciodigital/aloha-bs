"use client";

import { useEffect, useRef, useState } from "react";

import { Logo } from "@/components/Logo";
import { WhatsApp } from "@/components/Icons";
import { lockScroll, scrollToTarget } from "@/components/SmoothScroll";
import { NAV, SITE } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

export function Header() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      root.current?.classList.toggle("is-hidden", y > last && y > window.innerHeight * 0.9 && !document.documentElement.classList.contains("is-locked"));
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => lockScroll(open), [open]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(".hd__bar > *:not(.hd__logo)", { y: -24, autoAlpha: 0, duration: 1.1, stagger: 0.08, ease: "apple", delay: 0.6 });
      // logo: revelado de baixo para cima com um giro leve
      gsap.fromTo(
        ".hd__logo .logo",
        { clipPath: "inset(100% 0% 0% 0%)", yPercent: 40, rotate: -10, scale: 0.85 },
        { clipPath: "inset(0% 0% 0% 0%)", yPercent: 0, rotate: 0, scale: 1, duration: 1.4, ease: "apple", delay: 0.35 },
      );
    },
    { scope: root },
  );

  useGSAP(
    () => {
      if (!open || prefersReducedMotion()) return;
      gsap.from(".hd__menu-link", { yPercent: 110, duration: 0.9, stagger: 0.05, ease: "apple" });
      gsap.from(".hd__menu-foot > *", { y: 20, autoAlpha: 0, duration: 0.8, stagger: 0.06, delay: 0.25, ease: "apple" });
    },
    { scope: root, dependencies: [open] },
  );

  const go = (href: string) => {
    setOpen(false);
    requestAnimationFrame(() => scrollToTarget(href));
  };

  return (
    <header ref={root} className={`hd${solid ? " is-solid" : ""}${open ? " is-open" : ""}`}>
      <div className="hd__bar">
        <a href="#inicio" className="hd__logo" onClick={(e) => (e.preventDefault(), go("#inicio"))} aria-label="Aloha Beach Sports — início">
          <Logo />
        </a>
        <nav className="hd__nav" aria-label="Seções">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={(e) => (e.preventDefault(), go(n.href))}>
              {n.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--orange btn--sm hd__cta" href={SITE.phones.aulas.href} target="_blank" rel="noopener">
          <WhatsApp width={17} height={17} /> Agendar aula
        </a>
        <button className="hd__burger" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <i />
          <i />
        </button>
      </div>

      <div className="hd__menu" aria-hidden={!open}>
        <nav>
          {NAV.map((n, i) => (
            <span className="hd__menu-mask" key={n.href}>
              <a className="hd__menu-link" href={n.href} tabIndex={open ? 0 : -1} onClick={(e) => (e.preventDefault(), go(n.href))}>
                <small>0{i + 1}</small>
                {n.label}
              </a>
            </span>
          ))}
        </nav>
        <div className="hd__menu-foot">
          <a className="btn btn--orange" href={SITE.phones.aulas.href} target="_blank" rel="noopener" tabIndex={open ? 0 : -1}>
            <WhatsApp width={18} height={18} /> Agendar aula experimental
          </a>
          <p>
            {SITE.address.street} · {SITE.address.district} · {SITE.address.city}
          </p>
        </div>
      </div>
    </header>
  );
}

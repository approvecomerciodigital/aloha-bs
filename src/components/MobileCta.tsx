"use client";

import { useEffect, useState } from "react";

import { WhatsApp } from "@/components/Icons";
import { SITE } from "@/data/site";

/** Botão flutuante de agendamento no celular — aparece depois da hero. */
export function MobileCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => {
      const footer = document.querySelector(".vs");
      const nearEnd = footer ? footer.getBoundingClientRect().top < window.innerHeight * 0.8 : false;
      setShow(window.scrollY > window.innerHeight * 0.85 && !nearEnd);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <a className={`mcta${show ? " is-on" : ""}`} href={SITE.phones.aulas.href} target="_blank" rel="noopener" aria-hidden={!show} tabIndex={show ? 0 : -1}>
      <span className="mcta__icon">
        <WhatsApp width={20} height={20} />
      </span>
      <span>
        <small>Aula experimental</small>
        Agendar pelo WhatsApp
      </span>
    </a>
  );
}

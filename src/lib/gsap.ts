"use client";

import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

/** Registro único do GSAP — importe sempre daqui. */
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, useGSAP);

  /* saída longa e macia, a curva "Apple". */
  CustomEase.create("apple", "0.16,1,0.3,1");
  /* quique da bola na areia: cai, afunda um pouco e assenta. */
  CustomEase.create(
    "sand",
    "M0,0 C0.2,0 0.36,0.86 0.42,1 0.46,1.04 0.5,0.9 0.58,0.9 0.66,0.9 0.7,1 0.74,1 0.8,1 0.86,0.98 1,1",
  );

  ScrollTrigger.config({ ignoreMobileResize: true });
  gsap.defaults({ ease: "power3.out" });
}

export { gsap, ScrollTrigger, SplitText, CustomEase, useGSAP };

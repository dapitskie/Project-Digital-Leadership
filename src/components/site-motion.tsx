"use client";

import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SiteMotion() {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {

      // ponytail: one reveal per section; restore reduced-motion by reverting triggers.
      gsap.utils.toArray<HTMLElement>(".section-intro, .space-photo, .space-features, .menu-card, .mahjong-board, .student-note, .gallery-item, .map-frame, .visit-details").forEach((el) => {
        if (el.getBoundingClientRect().top < innerHeight * 0.92) return;
        gsap.from(el, { y: 30, opacity: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 91%", once: true } });
      });

      if (matchMedia("(min-width: 821px) and (pointer: fine)").matches) {
        gsap.fromTo(".hero-photo img", { yPercent: -5, scale: 1.1 }, { yPercent: 5, scale: 1.1, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.8 } });
        gsap.to(".hero-detail", { y: -30, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 } });
      }

    });

    return () => media.revert();
  }, []);
  return null;
}

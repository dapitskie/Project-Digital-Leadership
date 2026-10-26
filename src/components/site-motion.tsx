"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SiteMotion() {
  const loader = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const overlay = loader.current;
    if (!overlay) return;
    let active = true;
    let seen = false;
    try { seen = sessionStorage.getItem("118-welcome") === "seen"; } catch {}
    const media = gsap.matchMedia();
    const hideLoader = () => { overlay.style.display = "none"; };

    media.add({ motion: "(prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)" }, (context) => {
      if (context.conditions?.reduce) {
        hideLoader();
        return;
      }
      const showIntro = !seen && !location.hash && window.scrollY < 20;
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      if (showIntro) {
        gsap.set(overlay, { display: "grid", visibility: "visible" });
        intro.from(".loader-tile", { y: 40, rotation: -9, opacity: 0, stagger: 0.09, duration: 0.5 })
          .fromTo(".loader-line span", { scaleX: 0 }, { scaleX: 1, duration: 0.65 }, 0)
          .to(overlay, { yPercent: -100, duration: 0.6, ease: "power3.inOut", onComplete: () => {
            hideLoader();
            try { sessionStorage.setItem("118-welcome", "seen"); } catch {}
          } }, 0.8);
      } else hideLoader();

      if (window.scrollY < 20 && !location.hash) {
        const start = showIntro ? 1.05 : 0;
        intro.from(".hero-line > span", { yPercent: 110, rotation: 3, stagger: 0.1, duration: 0.85 }, start)
          .from(".hero-description, .hero-actions, .hero-footnote", { y: 18, opacity: 0, stagger: 0.1, duration: 0.6 }, start + 0.25)
          .from(".hero-photo", { clipPath: "inset(10% 0 0 0)", opacity: 0.3, duration: 1 }, start)
          .from(".club-stamp", { scale: 0.7, opacity: 0, duration: 0.8 }, start + 0.35);
      }

      gsap.utils.toArray<HTMLElement>(".story-heading, .story-content, .section-heading, .menu-panel, .mahjong-copy, .gallery-item, .visit-copy, .visit-detail, .faq-section > div, .footer-top").forEach((element) => {
        // Content already in view (including anchor landings) must remain visible.
        if (element.getBoundingClientRect().top < window.innerHeight * 0.9) return;
        gsap.from(element, { y: 30, opacity: 0.2, duration: 0.85, ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 92%", once: true } });
      });
      gsap.fromTo(".ribbon > div", { x: 0 }, { x: -140, ease: "none",
        scrollTrigger: { trigger: ".ribbon", start: "top bottom", end: "bottom top", scrub: 0.8 } });
      gsap.from(".mahjong-art > g", { y: 65, rotation: (i) => [12, -12, 5][i], stagger: 0.12, ease: "none",
        scrollTrigger: { trigger: ".mahjong-visual", start: "top 90%", end: "center 45%", scrub: 0.7 } });
      const dismiss = () => { hideLoader(); intro.progress(1); };
      window.addEventListener("keydown", dismiss, { once: true });
      window.addEventListener("pointerdown", dismiss, { once: true });
      return () => {
        window.removeEventListener("keydown", dismiss);
        window.removeEventListener("pointerdown", dismiss);
      };
    });
    media.add("(min-width: 851px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".hero-photo > img", { yPercent: -4, scale: 1.1 }, { yPercent: 4, scale: 1.1, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.6 } });
      gsap.fromTo(".club-stamp", { rotation: -14 }, { rotation: 10, y: -25, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.8 } });
    });
    const refresh = () => { if (active) ScrollTrigger.refresh(); };
    document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => {
      active = false;
      window.removeEventListener("load", refresh);
      media.revert();
    };
  }, []);

  return (
    <>
      <div className="site-loader" ref={loader} aria-hidden="true">
        <div className="loader-content">
          <span className="loader-caption">ONE EIGHTEENTH COFFEE CLUB</span>
          <div className="loader-tiles"><span className="loader-tile">1</span><span className="loader-tile">1</span><span className="loader-tile">8</span></div>
          <div className="loader-line"><span /></div>
          <span className="loader-caption">COFFEE DOWNSTAIRS. TILES UPSTAIRS.</span>
        </div>
      </div>
      <noscript><style>{`.site-loader { display: none !important; }`}</style></noscript>
    </>
  );
}

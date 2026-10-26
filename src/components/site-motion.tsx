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
    try { seen = sessionStorage.getItem("118-coffee-and-tiles") === "seen"; } catch {}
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
        intro.from(".loader-cup", { y: 10, opacity: 0, duration: 0.45 }, 0)
          .from(".loader-mahjong", { x: 35, y: -14, rotation: 14, opacity: 0, stagger: 0.12, duration: 0.6, ease: "back.out(1.3)" }, 0.15)
          .fromTo(".loader-coffee", { y: 48 }, { y: 0, duration: 0.85, ease: "power1.inOut" }, 0.15)
          .fromTo(".loader-pour", { strokeDashoffset: 1, opacity: 0 }, { strokeDashoffset: 0, opacity: 0.8, duration: 0.35 }, 0.12)
          .to(".loader-pour", { opacity: 0, duration: 0.2 }, 0.8)
          .fromTo(".loader-steam", { y: 9, opacity: 0, strokeDashoffset: 1 }, { y: -5, opacity: 0.6, strokeDashoffset: 0, duration: 0.65, stagger: 0.1 }, 0.75)
          .from(".loader-title", { y: 8, opacity: 0, duration: 0.45 }, 0.3)
          .to(overlay, { yPercent: -100, duration: 0.6, ease: "power3.inOut", onComplete: () => {
            hideLoader();
            try { sessionStorage.setItem("118-coffee-and-tiles", "seen"); } catch {}
          } }, 1.6);
      } else hideLoader();

      if (window.scrollY < 20 && !location.hash) {
        const start = showIntro ? 1.85 : 0;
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
          <svg className="loader-scene" viewBox="0 0 340 180" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <defs>
              <clipPath id="loader-cup-clip"><path d="M40 87h108v25c0 24-21 37-54 37s-54-13-54-37Z" /></clipPath>
            </defs>
            <ellipse cx="94" cy="154" rx="72" ry="7" fill="currentColor" opacity=".06" stroke="none" />
            <g className="loader-cup">
              <path d="M148 94h7c26 0 24 33-8 33" />
              <path d="M40 87h108v25c0 24-21 37-54 37s-54-13-54-37Z" fill="var(--cream)" />
              <g clipPath="url(#loader-cup-clip)">
                <g className="loader-coffee" stroke="none">
                  <path d="M39 108h110v42H39Z" fill="currentColor" opacity=".15" />
                  <ellipse cx="94" cy="108" rx="55" ry="7" fill="currentColor" opacity=".38" />
                </g>
              </g>
              <ellipse cx="94" cy="87" rx="54" ry="7" />
              <path d="M24 151c26 13 118 13 142 0" />
              <path className="loader-pour" d="M95 18c-6 22-5 45-1 73" pathLength="1" strokeDasharray="1" />
              <path className="loader-steam" d="M66 67c-16-17 15-22 1-39" pathLength="1" strokeDasharray="1" />
              <path className="loader-steam" d="M93 60c-15-17 16-23 2-42" pathLength="1" strokeDasharray="1" />
              <path className="loader-steam" d="M121 67c-15-15 14-23 1-37" pathLength="1" strokeDasharray="1" />
            </g>
            <g className="loader-mahjong"><g transform="translate(186 72) rotate(-12 24 36)">
              <rect y="6" width="49" height="72" rx="6" fill="#315747" stroke="#315747" />
              <rect width="49" height="72" rx="6" fill="var(--cream)" />
              <rect x="5" y="5" width="39" height="60" rx="3" opacity=".15" />
              <g strokeWidth="2">{[21, 48].map(y => [16, 33].map(x => <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" />))}</g>
            </g></g>
            <g className="loader-mahjong"><g transform="translate(225 57) rotate(4 24 36)">
              <rect y="6" width="49" height="72" rx="6" fill="#315747" stroke="#315747" />
              <rect width="49" height="72" rx="6" fill="var(--cream)" />
              <rect x="5" y="5" width="39" height="60" rx="3" opacity=".15" />
              <path d="M17 18v36m15-36v36M12 21h10m5 0h10M12 36h10m5 0h10M12 51h10m5 0h10" stroke="#315747" strokeWidth="2.5" />
            </g></g>
            <g className="loader-mahjong"><g transform="translate(265 80) rotate(14 24 36)">
              <rect y="6" width="49" height="72" rx="6" fill="#315747" stroke="#315747" />
              <rect width="49" height="72" rx="6" fill="var(--cream)" />
              <rect x="5" y="5" width="39" height="60" rx="3" opacity=".15" />
              <path d="M13 26h24v19H13ZM25 16v40" strokeWidth="3" />
            </g></g>
          </svg>
          <p className="loader-title">Good things take a moment.</p>
          <span className="loader-caption loader-tagline">COFFEE DOWNSTAIRS. TILES UPSTAIRS.</span>
        </div>
      </div>
      <noscript><style>{`.site-loader { display: none !important; }`}</style></noscript>
    </>
  );
}

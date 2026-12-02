"use client";

import { useEffect, useRef, useState } from "react";
import { cafe } from "@/lib/cafe";
import { Icon } from "./icons";

const links = [["Ruang", "#space"], ["Menu", "#menu"], ["Komunitas", "#community"], ["Lokasi", "#location"]];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header className="site-header">
      <div className="nav-wrap container">
        <a className="wordmark" href="#home" aria-label="118th Coffee Club, kembali ke beranda" onClick={() => setOpen(false)}><span className="wordmark-number">118</span><span className="wordmark-caption">coffee club</span></a>
        <nav className="desktop-nav" aria-label="Navigasi utama">{links.map(([label, href]) => <a href={href} key={href}>{label}</a>)}</nav>
        <a className="nav-visit button" href="#location" onClick={() => setOpen(false)}>Kunjungi <Icon name="arrow" /></a>
        <button ref={toggle} className="mobile-toggle" aria-label={open ? "Tutup navigasi" : "Buka navigasi"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}><Icon name={open ? "close" : "menu"} /></button>
      </div>
      <nav className="mobile-nav" id="mobile-navigation" aria-label="Navigasi ponsel" hidden={!open}>
        {links.map(([label, href]) => <a href={href} key={href} onClick={() => setOpen(false)}>{label}<Icon name="arrow" /></a>)}
        <a href={cafe.contact} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>Hubungi 118th<Icon name="arrow" /></a>
      </nav>
    </header>
  );
}

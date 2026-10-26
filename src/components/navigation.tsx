"use client";

import { useEffect, useState } from "react";
import { cafe } from "@/lib/cafe";
import { Icon } from "./icons";

const links = [
  ["Cerita kami", "#cerita"],
  ["Menu", "#menu"],
  ["Mahjong", "#mahjong"],
  ["Galeri", "#galeri"],
];

export function Navigation() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header className="site-header">
      <div className="nav-wrap container">
        <a
          className="wordmark"
          href="#home"
          aria-label="118th Coffee, kembali ke beranda"
          onClick={() => setOpen(false)}
        >
          <span className="wordmark-number">
            118<sup>th</sup>
            <span className="wordmark-dot">.</span>
          </span>
          <span className="wordmark-caption">COFFEE & MAHJONG</span>
        </a>
        <nav className="desktop-nav" aria-label="Navigasi utama">
          {links.map(([label, href]) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
        </nav>
        <a className="button button-small nav-visit" href="#lokasi">
          Mampir yuk <Icon name="arrow" className="arrow-diagonal" />
        </a>
        <button
          className="mobile-toggle"
          aria-label={open ? "Tutup navigasi" : "Buka navigasi"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
      <nav
        className="mobile-nav"
        id="mobile-navigation"
        aria-label="Navigasi ponsel"
        hidden={!open}
      >
        {links.map(([label, href]) => (
          <a href={href} key={href} onClick={() => setOpen(false)}>
            {label}
            <Icon name="arrow" />
          </a>
        ))}
        <a href="#lokasi" onClick={() => setOpen(false)}>
          Lokasi & jam buka
          <Icon name="pin" />
        </a>
        <a
          href={cafe.contact}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
        >
          Hubungi 118th
          <Icon name="arrow" />
        </a>
      </nav>
    </header>
  );
}

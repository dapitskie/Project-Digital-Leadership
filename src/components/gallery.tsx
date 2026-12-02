"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gallery } from "@/lib/cafe";
import { Icon } from "./icons";

export function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);

  return (
    <>
      <div className="gallery-grid">
        {gallery.map((item, index) => (
          <button className={`gallery-item gallery-item-${index}`} key={item.image} aria-label={`Perbesar foto: ${item.label}`} onClick={() => { setSelected(index); dialog.current?.showModal(); }}>
            <span className="gallery-photo"><Image src={item.image} alt={item.alt} fill sizes="(max-width: 560px) 100vw, (max-width: 820px) 50vw, 34vw" /></span>
            <span className="gallery-caption">{item.label}<Icon name="plus" /></span>
          </button>
        ))}
      </div>
      <dialog
        className="gallery-dialog"
        aria-labelledby="gallery-dialog-title"
        ref={dialog}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={(event) => { if (event.key === "ArrowRight") { event.preventDefault(); setSelected((i) => (i + 1) % gallery.length); } else if (event.key === "ArrowLeft") { event.preventDefault(); setSelected((i) => (i - 1 + gallery.length) % gallery.length); } }}
      >
        <div className="dialog-header">
          <div><h2 id="gallery-dialog-title">{gallery[selected].label}</h2></div>
          <button className="close-button" aria-label="Tutup foto" onClick={() => dialog.current?.close()}><Icon name="close" /></button>
        </div>
        <div className="gallery-lightbox">
          <button aria-label="Foto sebelumnya" onClick={() => setSelected((i) => (i - 1 + gallery.length) % gallery.length)}><Icon name="arrow" className="arrow-back" /></button>
          <Image src={gallery[selected].image} alt={gallery[selected].alt} width={1280} height={1200} sizes="90vw" />
          <button aria-label="Foto berikutnya" onClick={() => setSelected((i) => (i + 1) % gallery.length)}><Icon name="arrow" /></button>
        </div>
        <div className="gallery-dots" role="group" aria-label="Pilih foto">{gallery.map((item, i) => <button key={item.image} className={i === selected ? "active" : ""} aria-label={`Foto ${i + 1}: ${item.label}`} aria-current={i === selected} onClick={() => setSelected(i)} />)}</div>
        <p className="photo-credit">Dokumentasi sajian 118th Coffee.</p>
      </dialog>
    </>
  );
}

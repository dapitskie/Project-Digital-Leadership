"use client";

import Image from "next/image";
import { useRef } from "react";
import { cafe, menuCategories } from "@/lib/cafe";
import { Icon } from "./icons";

export function CoffeeMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <div className="menu-grid">
        {menuCategories.map((category, i) => (
          <article className={`menu-card menu-card-${category.id}`} key={category.id}>
            <figure><Image src={category.image} alt={category.alt} fill loading={i === 0 ? "eager" : undefined} sizes="(max-width: 560px) 100vw, (max-width: 820px) 50vw, 34vw" /><span>{category.label}</span></figure>
            <div className="menu-card-copy"><h3>{category.caption}</h3><ul>{category.items.map((item) => <li key={item}>{item}</li>)}</ul></div>
          </article>
        ))}
      </div>
      <div className="menu-footer"><p>Menu dan harga dapat berubah mengikuti ketersediaan.</p><button className="button" onClick={() => dialog.current?.showModal()}>Lihat papan menu <Icon name="plus" /></button></div>
      <dialog className="menu-dialog" ref={dialog} aria-labelledby="menu-dialog-title" onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className="dialog-header"><div><h2 id="menu-dialog-title">Papan menu</h2></div><button className="close-button" aria-label="Tutup menu" onClick={() => dialog.current?.close()}><Icon name="close" /></button></div>
        <p className="dialog-note">Foto papan menu untuk referensi; ketuk gambar untuk membuka ukuran penuh. Konfirmasi ketersediaan dan harga terbaru dengan tim 118th.</p>
        <div className="menu-board-images"><a href="/aset7.jpeg" target="_blank" rel="noopener noreferrer"><Image src="/aset7.jpeg" alt="Daftar menu minuman 118th Coffee" width={1280} height={905} sizes="(max-width: 760px) 90vw, 760px" /></a><a href="/aset9.jpeg" target="_blank" rel="noopener noreferrer"><Image src="/aset9.jpeg" alt="Daftar menu makanan 118th Coffee" width={1131} height={1600} sizes="(max-width: 760px) 90vw, 500px" /></a></div>
        <a className="button" href={cafe.contact} target="_blank" rel="noopener noreferrer">Tanya menu hari ini <Icon name="arrow" /></a>
      </dialog>
    </>
  );
}

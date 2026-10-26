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
          <button
            className={`gallery-item gallery-item-${index}`}
            key={item.image}
            aria-label={`Perbesar foto: ${item.label}`}
            onClick={() => {
              setSelected(index);
              dialog.current?.showModal();
            }}
          >
            <Image
              src={item.image}
              alt={item.alt}
              width={800}
              height={950}
              sizes="(max-width: 600px) 85vw, 33vw"
            />
            <span className="gallery-caption">
              {item.label}
              <Icon name="plus" />
            </span>
          </button>
        ))}
      </div>
      <dialog
        className="gallery-dialog"
        aria-labelledby="gallery-dialog-title"
        ref={dialog}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="dialog-header">
          <h2 id="gallery-dialog-title">{gallery[selected].label}</h2>
          <button
            className="close-button"
            aria-label="Tutup foto"
            onClick={() => dialog.current?.close()}
          >
            <Icon name="close" />
          </button>
        </div>
        <Image
          src={gallery[selected].image}
          alt={gallery[selected].alt}
          width={1280}
          height={1200}
          sizes="90vw"
        />
        <p className="photo-credit">
          Foto tempat & sajian: listing publik One Eighteenth Coffee di FoodMo.
        </p>
      </dialog>
    </>
  );
}

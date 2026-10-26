"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { cafe, menuCategories } from "@/lib/cafe";
import { Icon } from "./icons";

export function CoffeeMenu() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const dialog = useRef<HTMLDialogElement>(null);
  const category = menuCategories[active];

  function handleKey(event: React.KeyboardEvent, index: number) {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % menuCategories.length;
    else if (event.key === "ArrowLeft")
      next = (index - 1 + menuCategories.length) % menuCategories.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = menuCategories.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <>
      <div className="menu-tabs" role="tablist" aria-label="Kategori menu">
        {menuCategories.map((item, index) => (
          <button
            key={item.id}
            id={`tab-${item.id}`}
            role="tab"
            aria-selected={active === index}
            aria-controls={`panel-${item.id}`}
            tabIndex={active === index ? 0 : -1}
            ref={(el) => {
              tabs.current[index] = el;
            }}
            onClick={() => setActive(index)}
            onKeyDown={(event) => handleKey(event, index)}
          >
            {item.label}
            <span aria-hidden="true">↗</span>
          </button>
        ))}
      </div>
      <div
        className="menu-panel"
        role="tabpanel"
        id={`panel-${category.id}`}
        aria-labelledby={`tab-${category.id}`}
        tabIndex={0}
      >
        <figure className="menu-image">
          <Image
            src={category.image}
            alt={category.alt}
            width={640}
            height={700}
            sizes="(max-width: 700px) 100vw, 45vw"
          />
          <figcaption>{category.caption}</figcaption>
          <span className="image-corner" aria-hidden="true">
            118<sup>th</sup>
          </span>
        </figure>
        <div className="menu-items">
          <div className="menu-list">
            {category.items.map((item, index) => (
              <article className="menu-item" key={item.name}>
                <span className="item-number">0{index + 1}</span>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.detail}</p>
                </div>
                <span className="item-star" aria-hidden="true">
                  ✳
                </span>
              </article>
            ))}
          </div>
          <div className="menu-bottom">
            <button
              className="text-link"
              onClick={() => dialog.current?.showModal()}
            >
              Intip menu minuman{" "}
              <Icon name="arrow" className="arrow-diagonal" />
            </button>
            <p>
              Pilihan dari menu publik. Menu dan harga dapat berubah; tanya tim
              kami untuk pilihan hari ini.
            </p>
          </div>
        </div>
      </div>
      <dialog
        className="menu-dialog"
        ref={dialog}
        aria-labelledby="menu-dialog-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="dialog-header">
          <div>
            <p className="eyebrow">FROM OUR MENU</p>
            <h2 id="menu-dialog-title">Ada yang bikin penasaran?</h2>
          </div>
          <button
            className="close-button"
            aria-label="Tutup menu"
            onClick={() => dialog.current?.close()}
          >
            <Icon name="close" />
          </button>
        </div>
        <p className="dialog-note">
          Foto referensi menu dari listing publik. Konfirmasi ketersediaan dan
          harga terbaru dengan tim 118th.
        </p>
        <Image
          src="/images/space-02.webp"
          alt="Foto referensi menu minuman One Eighteenth Coffee: specialty coffee, flavored latte, chocolate, matcha, dan teh"
          width={900}
          height={1200}
          sizes="(max-width: 700px) 90vw, 620px"
        />
        <a
          className="button"
          href={cafe.contact}
          target="_blank"
          rel="noopener noreferrer"
        >
          Tanya menu terbaru <Icon name="arrow" />
        </a>
      </dialog>
    </>
  );
}

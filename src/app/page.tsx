import Image from "next/image";
import { SiteMotion } from "@/components/site-motion";
import { Navigation } from "@/components/navigation";
import { CoffeeMenu } from "@/components/menu";
import { Gallery } from "@/components/gallery";
import { Icon, MahjongArt } from "@/components/icons";
import { cafe } from "@/lib/cafe";

const external = { target: "_blank", rel: "noopener noreferrer" };

export default function Home() {
  return (
    <>
      <SiteMotion />
      <a className="skip-link" href="#main">
        Langsung ke konten
      </a>
      <div className="announcement">
        <span>YOUR NEIGHBOURHOOD COFFEE & MAHJONG CLUB</span>
        <span className="announcement-location">
          SIWALANKERTO, SURABAYA <span aria-hidden="true">↗</span>
        </span>
      </div>
      <Navigation />
      <main id="main">
        <section
          className="hero container"
          id="home"
          aria-labelledby="hero-title"
        >
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="little-star" aria-hidden="true">
                ✳
              </span>{" "}
              A LITTLE ESCAPE IN SIWALANKERTO
            </p>
            <h1 id="hero-title">
              <span className="hero-line"><span>Good coffee.</span></span>{" "}
              <span className="hero-line"><span>Better</span></span>{" "}
              <span className="hero-line"><span><em>company.</em></span></span>
            </h1>
            <p className="hero-description">
              Secangkir kopi. Cerita yang mengalir.
              <br />
              Dan selalu ada alasan untuk satu ronde lagi.
            </p>
            <div className="hero-actions">
              <a className="button" href="#menu">
                Temukan favoritmu <Icon name="arrow" />
              </a>
              <a
                className="text-link hero-location"
                href={cafe.maps}
                {...external}
              >
                <Icon name="pin" />
                Temukan kami
              </a>
            </div>
            <div className="hero-footnote">
              <span className="tiny-line" />
              YOUR TABLE IS WAITING. SINCE 2015.
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo">
              <Image
                src="/images/space-05.webp"
                alt="Suasana hangat One Eighteenth Coffee di Siwalankerto: meja kayu, kursi burgundi, dan dinding bata putih"
                fill
                priority
                sizes="(max-width: 700px) 100vw, 50vw"
              />
              <div className="photo-label">
                <span className="photo-label-dot" /> A LITTLE CORNER, A LOT OF
                STORIES.
              </div>
            </div>
            <div
              className="club-stamp"
              aria-label="One Eighteenth Coffee Club, established 2015"
            >
              <span>ONE EIGHTEENTH</span>
              <Icon name="coffee" />
              <span>COFFEE CLUB · EST. 2015</span>
            </div>
            <div className="hero-note">
              <span>coffee downstairs,</span>
              <span>tiles upstairs.</span>
              <svg viewBox="0 0 100 48" aria-hidden="true">
                <path
                  d="M4 4c19 34 43 37 85 23m-10-9 13 8-9 13"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </section>

        <div className="ribbon" aria-hidden="true">
          <div>
            GOOD COFFEE <span>✳</span> GOOD COMPANY <span>✳</span> ONE MORE
            ROUND <span>✳</span> MAKE YOURSELF AT HOME <span>✳</span> GOOD
            COFFEE <span>✳</span> GOOD COMPANY
          </div>
        </div>

        <section
          className="story section-space container"
          id="cerita"
          aria-labelledby="story-title"
        >
          <div className="story-heading">
            <p className="eyebrow">HELLO, WE'RE 118TH.</p>
            <h2 id="story-title">
              Bukan cuma <br />
              tempat <em>ngopi.</em>
            </h2>
            <div className="story-doodle" aria-hidden="true">
              <Icon name="coffee" />
              <span>stay a little longer.</span>
            </div>
          </div>
          <div className="story-content">
            <p className="story-lead">
              Ada obrolan yang terlalu seru untuk buru-buru pulang.
            </p>
            <p>
              Di tengah Siwalankerto, 118th menjadi tempat singgah untuk kopi
              dan kebersamaan sejak 2015. Datang untuk secangkir kopi, tinggal
              untuk cerita yang belum selesai.
            </p>
            <p>
              Kopi di bawah, mahjong di atas. Mau menikmati waktu sendiri atau
              mengumpulkan teman satu meja, selalu ada cara untuk membuat harimu
              sedikit lebih menyenangkan.
            </p>
            <a className="text-link" href={cafe.instagram} {...external}>
              Kenalan lebih dekat{" "}
              <Icon name="arrow" className="arrow-diagonal" />
            </a>
            <div className="story-meta">
              <span>EST. 2015</span>
              <span>SIWALANKERTO, SURABAYA</span>
              <span>COFFEE & MAHJONG</span>
            </div>
          </div>
        </section>

        <section
          className="menu-section section-space"
          id="menu"
          aria-labelledby="menu-title"
        >
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">SOMETHING FOR EVERY MOOD</p>
                <h2 id="menu-title">
                  What's your <em>usual?</em>
                </h2>
              </div>
              <p>
                Dari kopi pertama sampai gigitan terakhir.
                <br />
                Cari teman yang pas untuk harimu.
              </p>
            </div>
            <CoffeeMenu />
          </div>
        </section>

        <section
          className="mahjong-section"
          id="mahjong"
          aria-labelledby="mahjong-title"
        >
          <div className="container mahjong-layout">
            <div className="mahjong-copy">
              <p className="eyebrow">UPSTAIRS, THE GOOD TIMES CONTINUE.</p>
              <h2 id="mahjong-title">
                Kopi dulu.
                <br />
                <em>Satu ronde lagi?</em>
              </h2>
              <p>
                Ada yang lebih seru dari ngopi bareng: mengumpulkan teman,
                menyusun tiles, dan membiarkan waktu berjalan sedikit lebih
                pelan.
              </p>
              <p>
                Naik ke atas, bawa teman satu meja. Tanya tim kami untuk info
                sesi dan ketersediaan tempat mahjong.
              </p>
              <a
                className="button button-cream"
                href={cafe.contact}
                {...external}
              >
                Yuk, tanya soal mahjong <Icon name="arrow" />
              </a>
              <span className="mahjong-fine">
                COFFEE DOWNSTAIRS. TILES UPSTAIRS. GOOD TIMES EVERYWHERE.
              </span>
            </div>
            <div className="mahjong-visual">
              <span className="mahjong-handwritten">
                a little friendly competition.
              </span>
              <MahjongArt />
              <div className="mahjong-visual-footer">
                <span>THE 118TH SOCIAL CLUB</span>
                <span aria-hidden="true">✳</span>
                <span>TAKE A SEAT. MAKE A MEMORY.</span>
              </div>
            </div>
          </div>
        </section>

        <section
          className="gallery-section section-space container"
          id="galeri"
          aria-labelledby="gallery-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">LITTLE MOMENTS, BIG FEELINGS</p>
              <h2 id="gallery-title">
                Life around <em>118th.</em>
              </h2>
            </div>
            <a className="text-link" href={cafe.instagram} {...external}>
              <Icon name="instagram" />
              @118coffeeclub <Icon name="arrow" className="arrow-diagonal" />
            </a>
          </div>
          <Gallery />
          <div className="gallery-footer">
            <p>
              Kopi yang menemani. Sudut yang bikin betah. Cerita yang dibawa
              pulang.
            </p>
            <a href={cafe.instagram} {...external}>
              Lebih banyak cerita di Instagram <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section
          className="visit-section section-space"
          id="lokasi"
          aria-labelledby="visit-title"
        >
          <div className="container visit-layout">
            <div className="visit-copy">
              <p className="eyebrow">COME AS YOU ARE.</p>
              <h2 id="visit-title">
                See you
                <br />
                at <em>118th.</em>
                <span aria-hidden="true">✳</span>
              </h2>
              <p>
                Nggak perlu alasan khusus.
                <br />
                Mampir aja, kami siapkan tempat ceritanya.
              </p>
              <a className="button" href={cafe.maps} {...external}>
                Buka petunjuk arah{" "}
                <Icon name="arrow" className="arrow-diagonal" />
              </a>
            </div>
            <div className="visit-details">
              <div className="visit-detail">
                <Icon name="pin" />
                <div>
                  <p className="eyebrow">FIND OUR LITTLE CORNER</p>
                  <address>
                    {cafe.address}
                    <br />
                    {cafe.city}, Jawa Timur
                  </address>
                  <a href={cafe.maps} {...external}>
                    Lihat di Google Maps <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
              <div className="visit-detail">
                <Icon name="clock" />
                <div>
                  <p className="eyebrow">MAKE TIME FOR GOOD TIMES</p>
                  <p className="hours">
                    Senin–Sabtu <span>10.00–22.00 WIB</span>
                  </p>
                  <p className="hours-note">
                    Untuk hari Minggu & hari libur, cek kabar terbaru di
                    Instagram.
                  </p>
                </div>
              </div>
              <div className="visit-detail">
                <Icon name="instagram" />
                <div>
                  <p className="eyebrow">LET'S KEEP IN TOUCH</p>
                  <a
                    className="contact-handle"
                    href={cafe.instagram}
                    {...external}
                  >
                    @118coffeeclub{" "}
                    <Icon name="arrow" className="arrow-diagonal" />
                  </a>
                  <a className="contact-chat" href={cafe.contact} {...external}>
                    Tanya menu, kunjungan, atau mahjong{" "}
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="faq-section container" aria-labelledby="faq-title">
          <div>
            <p className="eyebrow">BEFORE YOU DROP BY</p>
            <h2 id="faq-title">
              Sedikit info <br />
              <em>sebelum mampir.</em>
            </h2>
          </div>
          <div className="faq-list">
            <details>
              <summary>
                118th Coffee ada di mana?
                <Icon name="plus" />
              </summary>
              <p>
                Kami ada di Jl. Siwalankerto No. 118, Wonocolo, Surabaya.{" "}
                <a href={cafe.maps} {...external}>
                  Buka Google Maps
                </a>{" "}
                untuk petunjuk arah menuju cafe.
              </p>
            </details>
            <details>
              <summary>
                Bagaimana cara tanya tempat mahjong?
                <Icon name="plus" />
              </summary>
              <p>
                Hubungi tim kami melalui{" "}
                <a href={cafe.contact} {...external}>
                  tautan kontak resmi 118th
                </a>{" "}
                untuk menanyakan jadwal, ketentuan bermain, dan ketersediaan
                tempat sebelum datang.
              </p>
            </details>
            <details>
              <summary>
                Ada pilihan selain kopi?
                <Icon name="plus" />
              </summary>
              <p>
                Ada pilihan non-coffee seperti matcha, chocolate, dan teh, juga
                makanan. Cek <a href="#menu">pilihan menu</a> atau hubungi kami
                untuk ketersediaan hari ini.
              </p>
            </details>
            <details>
              <summary>
                Jam buka dan info terbarunya di mana?
                <Icon name="plus" />
              </summary>
              <p>
                Bio Instagram resmi mencantumkan Senin–Sabtu pukul 10.00–22.00
                WIB. Untuk hari Minggu, hari libur, perubahan jadwal, dan kabar
                terbaru, cek{" "}
                <a href={cafe.instagram} {...external}>
                  @118coffeeclub
                </a>
                .
              </p>
            </details>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <a
              className="footer-logo"
              href="#home"
              aria-label="Kembali ke awal"
            >
              118<sup>th</sup>
              <span>.</span>
            </a>
            <p>
              Good coffee.
              <br />
              <em>Even better company.</em>
            </p>
            <a
              className="footer-instagram"
              href={cafe.instagram}
              {...external}
              aria-label="Instagram 118th Coffee"
            >
              <Icon name="instagram" />
            </a>
          </div>
          <div className="footer-bottom">
            <span>© 2026 ONE EIGHTEENTH COFFEE MAHJONG.</span>
            <span>
              WITH LOVE, FROM SIWALANKERTO. <span aria-hidden="true">♡</span>
            </span>
            <a href="#home">BACK TO TOP ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}

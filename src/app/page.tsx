import Image from "next/image";
import { Navigation } from "@/components/navigation";
import { CoffeeMenu } from "@/components/menu";
import { Gallery } from "@/components/gallery";
import { SiteMotion } from "@/components/site-motion";
import { Icon } from "@/components/icons";
import { cafe, heroPhotos, mahjongRoom, spaceFeatures, visitEntrance } from "@/lib/cafe";

const external = { target: "_blank", rel: "noopener noreferrer" };

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Langsung ke konten</a>
      <Navigation />
      <SiteMotion />
      <main id="main">
        <section className="hero container" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title"><span>Nugas dulu.</span><span>Ngobrol lanjut.</span><span>Mahjong sampai lupa pulang.</span></h1>
            <p className="hero-description">Kopi, comfort food, dan meja yang nyaman untuk membuka laptop, lalu lupa waktu bersama teman. Di lantai dua, ada meja mahjong.</p>
            <div className="hero-actions">
              <a className="button" href={cafe.maps} {...external}>Cek lokasi <Icon name="pin" /></a>
              <a className="button button-quiet" href="#menu">Lihat menu <Icon name="arrow" /></a>
            </div>
            <dl className="hero-rail">
              <div><dt>Hari</dt><dd>Senin–Sabtu</dd></div>
              <div><dt>Jam</dt><dd>10.00–22.00 WIB</dd></div>
              <div><dt>Kawasan</dt><dd>Siwalankerto, Surabaya</dd></div>
            </dl>
          </div>
          <div className="hero-visual">
            <figure className="hero-photo">
              <Image src={heroPhotos.main.image} alt={heroPhotos.main.alt} fill priority sizes="(max-width: 900px) 92vw, 48vw" />
              <figcaption>Bar 118th, Siwalankerto.</figcaption>
            </figure>
            <figure className="hero-detail">
              <Image src={heroPhotos.detail.image} alt={heroPhotos.detail.alt} fill sizes="(max-width: 560px) 34vw, 220px" />
            </figure>
          </div>
        </section>

        <div className="club-strip"><div className="container"><span>Kopi di lantai bawah</span><i aria-hidden="true" /><span>Meja mahjong di atas</span><i aria-hidden="true" /><span>Sejak 2015</span><i aria-hidden="true" /><span>Siwalankerto 118</span></div></div>

        <section className="space-section section-space container" id="space" aria-labelledby="space-title">
          <div className="section-intro">
            <div><h2 id="space-title">Ruang untuk fokus.<br />Suasana untuk betah.</h2></div>
            <p>118th dibuat seperti ruang singgah, bukan tempat untuk buru-buru. Pilih sudutmu, pesan minuman hangat, lalu lanjutkan hari dengan ritmemu sendiri.</p>
          </div>
          <div className="space-grid">
            <figure className="space-photo">
              <Image src="/images/space-05.webp" alt="Area duduk 118th Coffee di Siwalankerto" fill loading="eager" sizes="(max-width: 820px) 100vw, 62vw" />
              <figcaption>Meja kayu, cahaya hangat, suasana tenang.</figcaption>
            </figure>
            <div className="space-features">
              {spaceFeatures.map((feature) => (
                <article key={feature.title}>
                  <Icon name={feature.icon} />
                  <div><h3>{feature.title}</h3><p>{feature.body}</p></div>
                </article>
              ))}
              <a className="text-link" href={cafe.maps} {...external}>Lihat rute ke 118th <Icon name="arrow" /></a>
            </div>
          </div>
        </section>

        <section className="menu-section section-space" id="menu" aria-labelledby="menu-title">
          <div className="container">
            <div className="section-intro menu-intro"><div><h2 id="menu-title">Pilih teman<br />dudukmu.</h2></div><p>Kopi untuk mulai, matcha untuk jeda, dan makanan hangat kalau obrolannya masih panjang.</p></div>
            <CoffeeMenu />
          </div>
        </section>

        <section className="community-section section-space" id="community" aria-labelledby="community-title">
          <div className="container community-layout">
            <div className="community-copy">
              <h2 id="community-title">Kopi di bawah.<br />Mahjong di atas.</h2>
              <p>Lantai dua 118th dipakai untuk meja mahjong. Tempo permainannya pelan, jadi tetap ada waktu untuk ngobrol dan untuk turun pesan kopi lagi.</p>
              <div className="community-actions">
                <a className="button button-cream" href={cafe.contact} {...external}>Tanya jadwal bermain <Icon name="arrow" /></a>
                <a className="text-link text-link-cream" href={cafe.instagram} {...external}>@118coffeeclub <Icon name="instagram" /></a>
              </div>
              <article className="student-note">
                <span aria-hidden="true">KTM</span>
                <div><h3>Bawa kartu mahasiswa.</h3><p>Promo mahasiswa berganti tiap periode. Tanyakan yang berlaku di kasir.</p></div>
              </article>
            </div>
            <div className="mahjong-board">
              <figure className="mahjong-poster">
                <Image src={mahjongRoom.poster.image} alt={mahjongRoom.poster.alt} fill sizes="(max-width: 1080px) 60vw, 30vw" />
              </figure>
              <figure className="mahjong-photo">
                <Image src={mahjongRoom.table.image} alt={mahjongRoom.table.alt} fill sizes="(max-width: 1080px) 40vw, 22vw" />
              </figure>
            </div>
          </div>
        </section>

        <section className="gallery-section section-space container" aria-labelledby="gallery-title">
          <div className="section-intro gallery-intro"><div><h2 id="gallery-title">Yang baru dari 118.</h2></div><a className="text-link" href={cafe.instagram} {...external}>@118coffeeclub <Icon name="instagram" /></a></div>
          <Gallery />
        </section>

        <section className="visit-section section-space" id="location" aria-labelledby="visit-title">
          <div className="container">
            <div className="section-intro visit-intro"><div><h2 id="visit-title">Ketemu di{" "}<br />Siwalankerto.</h2></div><p>Datang untuk satu gelas. Tinggal untuk menyelesaikan tugas, makan siang, atau satu ronde lagi.</p></div>
            <div className="visit-layout">
              <div className="map-frame"><iframe title="Peta lokasi 118th Coffee di Siwalankerto" src="https://www.google.com/maps?q=One%20Eighteenth%20Coffee%20Jl.%20Siwalankerto%20118%20Surabaya&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>
              <div className="visit-details">
                <figure className="visit-photo">
                  <Image src={visitEntrance.image} alt={visitEntrance.alt} fill sizes="(max-width: 820px) 100vw, 32vw" />
                  <figcaption>Etalase depan, malam hari.</figcaption>
                </figure>
                <div className="visit-detail"><Icon name="pin" /><div><p>Alamat</p><address>{cafe.address}<br />{cafe.city}, Jawa Timur</address></div></div>
                <div className="visit-detail"><Icon name="clock" /><div><p>Jam buka</p><strong>Senin–Sabtu<br />10.00–22.00 WIB</strong></div></div>
                <div className="visit-actions"><a className="button" href={cafe.maps} {...external}>Buka Google Maps <Icon name="arrow" /></a><a className="text-link" href={cafe.contact} {...external}>Hubungi 118th <Icon name="arrow" /></a></div>
                <p className="hours-note">Jam khusus hari Minggu dan hari libur mengikuti pengumuman terbaru di Instagram.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-top"><a className="footer-logo" href="#home" aria-label="118th Coffee, kembali ke awal">118</a><p>coffee club <span>Siwalankerto, Surabaya · sejak 2015</span></p><div className="footer-links"><a href="#menu">Menu</a><a href="#community">Komunitas</a><a href={cafe.instagram} {...external}>Instagram</a></div></div>
        <div className="container footer-bottom"><span>© 2026 One Eighteenth Coffee</span><a href="#home">Kembali ke atas</a></div>
      </footer>
    </>
  );
}

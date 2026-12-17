import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const C = { blue: '#0F3C65', cream: '#FFF2CF', yellow: '#FFD84D', coral: '#FF5B3E' };

function Mark({ size = 48, className = '', top = C.cream, bottom = C.cream }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 100 100" role="img" aria-label="Logomark Baseera">
      <rect x="3" y="3" width="94" height="94" rx="3" fill="none" stroke="currentColor" strokeWidth="5" />
      <path d="M23 17h23c19 0 29 9 29 23 0 9-5 16-14 19 12 3 18 10 18 21 0 15-12 23-32 23H23V17Z" fill="none" />
      <path d="M24 17h19c15 0 24 7 24 18s-9 18-24 18H24V17Z" fill={top} stroke={C.blue} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M24 53h24c16 0 25 7 25 19S64 91 48 91H24V53Z" fill={bottom} stroke={C.blue} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M31 24h12c8 0 13 4 13 11s-5 11-13 11H31V24Zm0 36h17c9 0 14 4 14 12s-5 12-14 12H31V60Z" fill={C.blue} />
    </svg>
  );
}

function Wordmark({ light = false, compact = false }) {
  return <a className={`wordmark ${light ? 'wordmark-light' : ''}`} href="#beranda" aria-label="Baseera, kembali ke beranda">
    <Mark size={42} />
    {!compact && <span>aseera</span>}
  </a>;
}

const nav = [['Tentang', '#tentang'], ['Filosofi', '#filosofi'], ['Bidang Gerak', '#bidang-gerak'], ['Program', '#program'], ['Kontak', '#kontak']];

function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="navbar">
    <div className="nav-inner">
      <Wordmark />
      <button className="menu-toggle" aria-label="Buka navigasi" aria-expanded={open} onClick={() => setOpen(!open)}><span/><span/></button>
      <nav className={open ? 'nav-links nav-open' : 'nav-links'}>
        {nav.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="button button-coral nav-cta" href="#kolaborasi" onClick={() => setOpen(false)}>Mari Terhubung <span>↗</span></a>
      </nav>
    </div>
  </header>;
}

const tiles = [
  { kind: 'eye', bg: C.yellow, fg: C.blue, alt: C.coral },
  { kind: 'arch', bg: C.cream, fg: C.blue, alt: C.yellow },
  { kind: 'steps', bg: C.coral, fg: C.cream, alt: C.yellow },
  { kind: 'star', bg: C.blue, fg: C.yellow, alt: C.cream },
  { kind: 'letter', bg: C.cream, fg: C.blue, alt: C.coral },
  { kind: 'arch', bg: C.yellow, fg: C.blue, alt: C.coral },
  { kind: 'steps', bg: C.blue, fg: C.cream, alt: C.yellow },
  { kind: 'eye', bg: C.coral, fg: C.cream, alt: C.yellow },
  { kind: 'star', bg: C.yellow, fg: C.blue, alt: C.coral }
];

function TileArt({ kind, fg }) {
  if (kind === 'eye') return <svg viewBox="0 0 100 100"><path d="M10 50Q50 8 90 50Q50 92 10 50Z" fill="none" stroke={fg} strokeWidth="7"/><circle cx="50" cy="50" r="15" fill={fg}/><circle cx="55" cy="44" r="5" fill={C.yellow}/></svg>;
  if (kind === 'arch') return <svg viewBox="0 0 100 100"><path d="M18 88V48a32 32 0 0 1 64 0v40" fill="none" stroke={fg} strokeWidth="9"/><path d="M35 88V50a15 15 0 0 1 30 0v38" fill="none" stroke={fg} strokeWidth="5"/></svg>;
  if (kind === 'steps') return <svg viewBox="0 0 100 100"><path d="M14 83h24V64h20V45h20V26h10" fill="none" stroke={fg} strokeWidth="9" strokeLinejoin="miter"/><path d="M14 91h72" stroke={fg} strokeWidth="4"/></svg>;
  if (kind === 'star') return <svg viewBox="0 0 100 100"><path d="M50 5 60 39 95 50 60 61 50 95 40 61 5 50 40 39Z" fill={fg}/></svg>;
  return <Mark size="100%" top={fg} bottom={fg} />;
}

function HeroTiles() {
  const [active, setActive] = useState(-1);
  return <div className="tile-grid" aria-label="Pola geometris Baseera">
    {tiles.map((tile, i) => {
      const flipped = active === i;
      return <button key={i} className="tile" style={{ background: flipped ? tile.fg : tile.bg, color: flipped ? tile.bg : tile.fg }} onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(-1)} onFocus={() => setActive(i)} onBlur={() => setActive(-1)} aria-label={`Motif geometris ${tile.kind}`}>
        <TileArt kind={tile.kind} fg={flipped ? tile.bg : tile.fg} />
      </button>;
    })}
  </div>;
}

function Hero() {
  return <section className="hero" id="beranda">
    <div className="hero-copy">
      <p className="arabic" lang="ar" dir="rtl">بَصِيرَة</p>
      <p className="eyebrow eyebrow-light">BASEERA · SEE THE UNSEEN</p>
      <h1>See the<br/><em>Unseen.</em></h1>
      <p className="hero-description">Melihat lebih dalam, memahami lebih utuh, dan bergerak membawa makna.</p>
      <a href="#tentang" className="button button-coral">Kenali Baseera <span>↗</span></a>
      <span className="hero-index">01 — 04 / A JOURNEY OF MEANING</span>
    </div>
    <div className="hero-art"><HeroTiles/><div className="art-note"><span>بصيرة</span><span>Clarity beyond the surface.</span></div></div>
  </section>;
}

function SectionIntro({ number, label, title, children, id }) {
  return <div className="section-intro" id={id}>
    <div className="section-kicker"><span>{number}</span><span>{label}</span></div>
    <div><h2>{title}</h2>{children && <div className="intro-body">{children}</div>}</div>
  </div>;
}

function About() {
  return <section className="about section-pad" id="tentang">
    <SectionIntro number="01" label="TENTANG BASEERA" title={<>Nama yang mengajak<br/><em>melihat lebih dalam.</em></>}>
      <p>Baseera berangkat dari kata <i>Basirah</i> — kejernihan pandangan dan kedalaman pemahaman. Sebuah cara melihat sesuatu sampai ke maknanya, bukan berhenti di permukaan.</p>
      <p>Kami percaya, pemahaman yang utuh mengubah cara seseorang melangkah. Dari rasa ingin tahu, tumbuh kesadaran; dari kesadaran, lahir gerak yang membawa manfaat.</p>
    </SectionIntro>
    <div className="about-stamp"><span>بصيرة</span><strong>Look closer.<br/>Understand deeper.</strong><span className="stamp-cross">✳</span></div>
  </section>;
}

const meanings = [
  { title: 'Inisial B', subtitle: 'B untuk Basirah', text: 'Merepresentasikan kejernihan pandangan dan kedalaman pemahaman — melihat melampaui yang tampak.', top: C.cream, bottom: C.cream },
  { title: 'Dua Kitab Bertumpuk', subtitle: 'Al-Qur’an dan Sunnah', text: 'Dua rujukan utama yang menjadi pijakan, menentukan arah, dan menuntun setiap langkah.', top: C.yellow, bottom: C.coral },
  { title: 'Dua Ruang', subtitle: 'Belajar dan berbagi', text: 'Ruang untuk menerima ilmu dengan rendah hati, lalu membagikannya agar manfaatnya terus bertumbuh.', top: C.cream, bottom: C.cream }
];

function Philosophy() {
  const [selected, setSelected] = useState(0);
  return <section className="philosophy section-pad" id="filosofi">
    <SectionIntro number="02" label="FILOSOFI LOGO" title={<>Tiga makna dalam<br/><em>satu huruf.</em></>} />
    <div className="philosophy-layout">
      <div className="logo-stage" aria-live="polite">
        <div className="logo-stage-grid"></div>
        <Mark size="min(68%, 360px)" top={meanings[selected].top} bottom={meanings[selected].bottom} className="hero-mark"/>
        <span className="stage-label">BASEERA / MARK 01</span>
        <span className="stage-arabic" lang="ar">بصيرة</span>
      </div>
      <div className="meaning-list">
        {meanings.map((item, i) => <button key={item.title} className={selected === i ? 'meaning-item meaning-active' : 'meaning-item'} onMouseEnter={() => setSelected(i)} onFocus={() => setSelected(i)} onClick={() => setSelected(i)} aria-pressed={selected === i}>
          <span className="meaning-number">0{i + 1}</span>
          <span className="meaning-copy"><strong>{item.title}</strong><small>{item.subtitle}</small>{selected === i && <p>{item.text}</p>}</span>
          <span className="meaning-arrow">↗</span>
        </button>)}
      </div>
    </div>
  </section>;
}

function Motion() {
  return <section className="motion section-pad" id="bidang-gerak">
    <SectionIntro number="03" label="BIDANG GERAK" title={<>Dua ruang,<br/><em>satu perjalanan.</em></>} />
    <div className="motion-cards">
      <article className="motion-card motion-blue"><span className="card-number">01 / INWARD</span><div className="arch-symbol"><span>↓</span></div><h3>Masuk untuk<br/><em>Belajar.</em></h3><p>Kita masuk dan belajar hingga makna yang utuh kita dapatkan. Menumbuhkan ruang bertanya, mengkaji, dan memahami.</p><span className="card-foot">MENERIMA · MEMAHAMI</span></article>
      <article className="motion-card motion-yellow"><span className="card-number">02 / OUTWARD</span><div className="arch-symbol"><span>↑</span></div><h3>Keluar untuk<br/><em>Menyebarkan.</em></h3><p>Lalu keluar untuk menyebarkan ilmu yang kita dapatkan. Mengubah pemahaman menjadi karya dan manfaat.</p><span className="card-foot">BERBAGI · MEMBERI MANFAAT</span></article>
    </div>
    <p className="motion-note"><span>ARAH GERAK KAMI</span> Komunitas kajian Islam, literasi, dan media dakwah kreatif — sebuah ruang kolaborasi untuk belajar, berkarya, dan menyebarkan kebaikan.</p>
  </section>;
}

const programs = [
  { n: '01', type: 'RUANG BELAJAR', title: 'Majelis Makna', text: 'Ruang kajian dan diskusi tematik untuk menelusuri ilmu, mengajukan pertanyaan, dan merawat pemahaman.' , symbol: '◒'},
  { n: '02', type: 'RUANG LITERASI', title: 'Baca Berdaya', text: 'Gerakan membaca, menulis, dan mengolah gagasan menjadi wawasan yang dekat dengan kehidupan.', symbol: '▤'},
  { n: '03', type: 'RUANG KREASI', title: 'Ruang Sebar', text: 'Laboratorium konten dan media kreatif untuk menyampaikan pesan bermakna dengan cara yang relevan.', symbol: '✳'}
];

function Programs() {
  return <section className="programs section-pad" id="program">
    <SectionIntro number="04" label="PROGRAM & KEGIATAN" title={<>Dari pemahaman,<br/><em>menjadi pergerakan.</em></>}><p>Program Baseera dirancang sebagai perjalanan: bertumbuh melalui ilmu, mengolahnya menjadi karya, lalu menghadirkan manfaat bagi sekitar.</p></SectionIntro>
    <div className="program-grid">{programs.map((p, i) => <article className={`program-card program-${i + 1}`} key={p.n}>
      <div className="program-arch"><span>{p.symbol}</span><b>{p.n}</b></div>
      <div className="program-content"><span className="program-type">{p.type}</span><h3>{p.title}</h3><p>{p.text}</p><a href="#kolaborasi" aria-label={`Diskusikan program ${p.title}`}>Jelajahi program <span>↗</span></a></div>
    </article>)}</div>
    <p className="program-disclaimer">Nama program di atas merupakan placeholder awal dan dapat disesuaikan dengan program resmi Baseera.</p>
  </section>;
}

function Collaboration() {
  return <section className="collaboration" id="kolaborasi">
    <div className="collab-mark">✳</div><div><span className="eyebrow">OPEN FOR COLLABORATION</span><h2>Makna tumbuh<br/>saat <em>dibagikan.</em></h2><p>Punya gagasan, ingin belajar bersama, atau tertarik berkolaborasi? Mari mulai percakapan.</p></div>
    <a className="button button-blue" href="mailto:our.baseera@gmail.com?subject=Kolaborasi%20bersama%20Baseera">Mari Berkolaborasi <span>↗</span></a>
  </section>;
}

function Footer() {
  return <footer className="footer" id="kontak">
    <div className="footer-main"><div><Wordmark light/><p className="footer-tagline">See the Unseen.</p><p className="footer-desc">Melihat lebih dalam.<br/>Bergerak membawa makna.</p></div>
      <div className="footer-nav"><span className="footer-label">JELAJAHI</span>{nav.map(([label, href]) => <a href={href} key={href}>{label}</a>)}</div>
      <div className="footer-contact"><span className="footer-label">SAPA KAMI</span><a href="mailto:our.baseera@gmail.com">our.baseera@gmail.com ↗</a><span className="footer-arabic" lang="ar">بصيرة</span></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} BASEERA. ALL RIGHTS RESERVED.</span><span>SEE BEYOND THE SURFACE.</span></div>
  </footer>;
}

function App() {
  return <><Navbar/><main><Hero/><About/><Philosophy/><Motion/><Programs/><Collaboration/></main><Footer/></>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);

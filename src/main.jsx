import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { createRoot } from 'react-dom/client';
import './styles.css';

const C = { blue: '#0F3C65', cream: '#FFF2CF', yellow: '#FFD84D', coral: '#FF5B3E' };

function Mark({ size = 40, className = '', frame = 'currentColor', top = null, bottom = null }) {
  const hasCustomFills = top !== null || bottom !== null;
  const width = typeof size === 'number' ? Number((size * 0.85).toFixed(2)) : size;
  return (
    <svg className={className} width={width} height={size} viewBox="0 0 85 100" role="img" aria-label="Logomark Baseera">
      {hasCustomFills ? (
        <>
          <rect width="85" height="100" fill={frame} />
          <path d="M14.3 14.3H50.7A20 16.15 0 0 1 50.7 46.6H14.3Z" fill={top ?? 'none'} />
          <path d="M14.3 53.4H50.7A20 16.15 0 0 1 50.7 85.7H14.3Z" fill={bottom ?? 'none'} />
        </>
      ) : (
        <path
          fill={frame}
          fillRule="evenodd"
          d="M0 0H85V100H0Z M14.3 14.3H50.7A20 16.15 0 0 1 50.7 46.6H14.3Z M14.3 53.4H50.7A20 16.15 0 0 1 50.7 85.7H14.3Z"
        />
      )}
    </svg>
  );
}
function Wordmark({ light = false, className = '', id, tabIndex }) {
  return (
    <a id={id} tabIndex={tabIndex} className={`wordmark ${light ? 'wordmark-light' : ''} ${className}`} href="#beranda" aria-label="Baseera, kembali ke beranda">
      <Mark size={32} frame={light ? C.cream : C.blue} />
      <span>aseera</span>
    </a>
  );
}
const nav = [['Beranda', '#beranda'], ['Tentang', '#tentang'], ['Visi & Misi', '#visi-misi'], ['Filosofi Logo', '#filosofi'], ['Arah Gerak', '#arah-gerak'], ['Kepengurusan', '#kepengurusan'], ['Program & Events', '#program'], ['Kontak', '#kontak']];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#beranda');
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      document.body.classList.toggle('has-scrolled', window.scrollY > 420);
      let current = '#beranda';
      nav.forEach(([, href]) => {
        const section = document.querySelector(href);
        if (section && section.getBoundingClientRect().top <= 150) current = href;
      });
      setActive(current);
    };
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, []);
  const trackRef = useRef(null);
  const [ind, setInd] = useState({ x: 0, y: 0, w: 0, h: 0, placed: false, animated: false });
  useLayoutEffect(() => {
    const place = () => {
      const el = trackRef.current?.querySelector('.nav-pill.nav-active');
      if (!el || !el.offsetWidth) return;
      setInd((prev) => (prev.x === el.offsetLeft && prev.y === el.offsetTop && prev.w === el.offsetWidth && prev.h === el.offsetHeight)
        ? prev
        : { ...prev, x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight, placed: true });
    };
    place();
    window.addEventListener('resize', place);
    document.fonts?.ready?.then(place);
    return () => window.removeEventListener('resize', place);
  }, [active]);
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setInd((prev) => ({ ...prev, animated: true }))));
    return () => cancelAnimationFrame(id);
  }, []);
  useEffect(() => {
    if (!open) return undefined;
    const closeOutside = (event) => {
      if (!event.target.closest('.nav-links, .menu-toggle')) setOpen(false);
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open]);
  const closeMenu = () => setOpen(false);
  return <header className="navbar">
    <div className="site-progress" aria-hidden="true"><span style={{width: progress + '%'}}/></div>
    <div className="nav-inner">
      <Wordmark className="navbar-logo-target"/>
      <nav id="primary-navigation" className={open ? 'nav-links nav-open' : 'nav-links'} aria-label="Navigasi utama">
        <div className="nav-pill-track" ref={trackRef}>
          <span
            className={`nav-pill-indicator${ind.placed ? ' is-placed' : ''}${ind.animated ? ' is-animated' : ''}`}
            aria-hidden="true"
            style={{ width: ind.w, height: ind.h, transform: `translate(${ind.x}px, ${ind.y}px)` }}
          />
          {nav.map(([label, href], index) => <a
            key={href}
            href={href}
            className={active === href ? 'nav-pill nav-active' : 'nav-pill'}
            aria-current={active === href ? 'location' : undefined}
            onClick={closeMenu}
            style={{'--nav-index': index}}
          >{label}</a>)}
        </div>
        <a className="button button-coral nav-cta" href="#kolaborasi" onClick={closeMenu}>Mari Terhubung <span>↗</span></a>
      </nav>
      <button className={open ? 'menu-toggle menu-toggle-open' : 'menu-toggle'} type="button" aria-label={open ? 'Tutup navigasi' : 'Buka navigasi'} aria-controls="primary-navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span/><span/>
      </button>
    </div>
  </header>;
}

const tiles = [
  { kind: 'eye', bg: C.yellow, fg: C.coral }, { kind: 'arch', bg: C.cream, fg: C.blue },
  { kind: 'steps', bg: C.coral, fg: C.yellow }, { kind: 'star', bg: C.blue, fg: C.cream },
  { kind: 'letter', bg: C.cream, fg: C.blue }, { kind: 'arch', bg: C.yellow, fg: C.blue },
  { kind: 'steps', bg: C.blue, fg: C.cream }, { kind: 'eye', bg: C.coral, fg: C.yellow },
  { kind: 'star', bg: C.yellow, fg: C.coral }
];
function TileArt({ kind, fg }) {
  if (kind === 'eye') return <svg viewBox="0 0 100 100"><path d="M10 50Q50 8 90 50Q50 92 10 50Z" fill="none" stroke={fg} strokeWidth="7"/><circle cx="50" cy="50" r="15" fill={fg}/></svg>;
  if (kind === 'arch') return <svg viewBox="0 0 100 100"><path d="M18 88V48a32 32 0 0 1 64 0v40M35 88V50a15 15 0 0 1 30 0v38" fill="none" stroke={fg} strokeWidth="8"/></svg>;
  if (kind === 'steps') return <svg viewBox="0 0 100 100"><path d="M14 83h24V64h20V45h20V26h10" fill="none" stroke={fg} strokeWidth="9"/></svg>;
  if (kind === 'star') return <svg viewBox="0 0 100 100"><path d="M50 5 60 39 95 50 60 61 50 95 40 61 5 50 40 39Z" fill={fg}/></svg>;
  return <Mark size="100%" frame={fg} />;
}
function HeroTiles() {
  const [active, setActive] = useState(-1);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const pulse = (i) => {
    setActive(i);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setActive(-1), 700);
  };
  return <div className="tile-grid" aria-label="Pola geometris Baseera">{tiles.map((tile,i) => <button key={i} className="tile" style={{background:active===i?tile.fg:tile.bg,color:active===i?tile.bg:tile.fg}} onMouseEnter={()=>setActive(i)} onMouseLeave={()=>setActive(-1)} onFocus={()=>setActive(i)} onBlur={()=>setActive(-1)} onPointerDown={(e)=>{ if (e.pointerType !== 'mouse') pulse(i); }} aria-label={`Motif geometris ${tile.kind}`}><TileArt kind={tile.kind} fg={active===i?tile.bg:tile.fg}/></button>)}</div>;
}
function GravityText({ text, start = 0 }) {
  let n = start;
  return text.split(' ').map((word, w, arr) => (
    <React.Fragment key={w}>
      <span className="g-word" aria-hidden="true">
        {Array.from(word).map((ch, i) => (
          <span className="g-letter" key={i} style={{ '--i': n++ }}>{ch}</span>
        ))}
      </span>
      {w < arr.length - 1 ? ' ' : null}
    </React.Fragment>
  ));
}
function Hero() {
  const [play, setPlay] = useState(false);
  useEffect(() => {
    const delay = shouldPlayIntro() ? 2400 : 150;
    const timer = window.setTimeout(() => setPlay(true), delay);
    return () => window.clearTimeout(timer);
  }, []);
  return <section className="hero" id="beranda"><div className="hero-copy"><div className="hero-deco" aria-hidden="true"><svg className="deco deco-1" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="none" stroke={C.cream} strokeWidth="2"/><circle cx="50" cy="50" r="30" fill="none" stroke={C.cream} strokeWidth="2"/></svg><svg className="deco deco-2" viewBox="0 0 100 100"><path d="M50 5 60 39 95 50 60 61 50 95 40 61 5 50 40 39Z" fill={C.yellow}/></svg><svg className="deco deco-3" viewBox="0 0 100 100"><path d="M18 88V48a32 32 0 0 1 64 0v40M35 88V50a15 15 0 0 1 30 0v38" fill="none" stroke={C.coral} strokeWidth="8"/></svg></div><p className="arabic" lang="ar" dir="rtl">بَصِيرَة</p><p className="eyebrow eyebrow-light">BASEERA · SEE THE UNSEEN</p><h1 className={play ? 'gravity-title is-falling' : 'gravity-title'} aria-label="See the Unseen."><GravityText text="See the" /><br/><em><GravityText text="Unseen." start={6} /></em></h1><p className="hero-description">Melihat lebih dalam, memahami lebih utuh, dan bergerak membawa makna.</p><a href="#tentang" className="button button-coral">Kenali Baseera <span>↗</span></a><span className="hero-index">A JOURNEY OF FAITH, KNOWLEDGE & MEANING</span></div>
    <div className="hero-art"><HeroTiles/><div className="art-note"><span>بصيرة</span><span>Clarity beyond the surface.</span></div></div></section>;
}
function SectionIntro({number,label,title,children,id}) {
  return <div className="section-intro" id={id}><div className="section-kicker"><span>{number}</span><span>{label}</span></div><div><h2>{title}</h2>{children&&<div className="intro-body">{children}</div>}</div></div>;
}
function About() {
  return <section className="about section-pad" id="tentang"><SectionIntro number="01" label="TENTANG BASEERA" title={<>Ruang untuk belajar,<br/><em>bertumbuh, dan bergerak.</em></>}>
    <p>BASEERA merupakan ruang gerak dakwah yang berlandaskan iman, ilmu, dan kepedulian terhadap kebutuhan umat.</p>
    <p>Kami hadir sebagai ruang bagi setiap individu untuk belajar, bertumbuh, dan menemukan perspektif dalam menjalani kehidupan. Melalui pendekatan dakwah yang edukatif, komunikatif, dan inklusif, BASEERA berupaya menghadirkan nilai-nilai Islam dengan cara yang dekat, relevan, dan mudah dipahami oleh berbagai kalangan.</p>
    <p>Bagi BASEERA, dakwah bukan sekadar menyampaikan pesan, melainkan juga tentang membersamai dan mendampingi setiap individu dalam perjalanan belajarnya.</p>
    <p className="about-quote">“We believe that every journey of growth deserves a space to begin.”</p>
  </SectionIntro><div className="about-stamp"><span>بصيرة</span><strong>Look closer.<br/>Understand deeper.</strong><span className="stamp-cross">✳</span></div>
    <div className="about-details"><article><span className="detail-label">LATAR BELAKANG</span><h3>Setiap perjalanan punya titik awal.</h3><p>Di tengah perkembangan zaman dan derasnya arus informasi, kebutuhan terhadap ruang belajar dan lingkungan yang mendukung pertumbuhan keislaman menjadi semakin penting.</p><p>Tidak setiap orang memulai perjalanan keilmuannya dari titik yang sama. Ada yang sedang mencari arah, ada yang baru mengenal dasar-dasar agama, dan ada pula yang ingin memperdalam pemahaman serta mengembangkan potensinya.</p><p>Berangkat dari kebutuhan tersebut, BASEERA hadir dengan gagasan untuk mendekatkan ilmu, membuka ruang dialog, serta menghadirkan pendekatan dakwah yang relevan dengan kehidupan generasi masa kini.</p></article>
    <article><span className="detail-label">SEJARAH KAMI</span><h3>Berawal dari sebuah gagasan.</h3><p>BASEERA lahir dari sebuah gagasan untuk menghadirkan ruang dakwah yang tidak hanya berorientasi pada penyampaian materi, tetapi juga pada proses pendampingan dan pertumbuhan individu.</p><p>Dari gagasan tersebut, BASEERA mulai membangun fondasi organisasi, merumuskan arah gerak, serta menyusun bidang-bidang yang akan menjadi ruang pengembangan kontribusinya.</p><p>Saat ini, BASEERA berada pada tahap awal perjalanannya. Dengan semangat untuk menghadirkan dakwah yang lebih dekat dan bermakna, kami terus menyiapkan langkah untuk bertumbuh dan memberikan manfaat bagi masyarakat.</p><span className="established">ESTABLISHED · DECEMBER 2026</span></article></div>
  </section>;
}
const meanings = [
  {title:'Inisial B — Basirah',subtitle:'Kejernihan pandangan',text:'Logo BASEERA terinspirasi dari inisial huruf B yang merepresentasikan Basirah: kejernihan pandangan dan kedalaman pemahaman.'},
  {title:'Dua Kitab Bertumpuk',subtitle:'Al-Qur’an dan Sunnah',text:'Dua kitab bertumpuk melambangkan Al-Qur’an dan Sunnah, rujukan utama yang menentukan arah dan langkah kami.'},
  {title:'Dua Ruang',subtitle:'See the Unseen',text:'Dua ruang menggambarkan perjalanan memahami sesuatu yang belum sepenuhnya terlihat. Kita masuk untuk belajar, menggali, dan menemukan pemahaman yang lebih utuh. Setelah itu, kita kembali keluar untuk membagikan ilmu dan menghadirkan manfaat bagi sekitar.'}
];
function VisionMission() {
  const missions = [
    'Menghadirkan edukasi dan dakwah Islam yang relevan dengan kebutuhan generasi.',
    'Mendukung pengembangan potensi, karakter, dan pemahaman keislaman melalui proses belajar dan pendampingan.',
    'Menumbuhkan lingkungan kebersamaan yang terbuka, suportif, dan saling menguatkan.',
    'Mendorong kolaborasi dan kepedulian sosial sebagai jalan menghadirkan manfaat bagi masyarakat.',
    'Memanfaatkan media digital dan pertemuan langsung secara kreatif agar pesan edukasi dan dakwah dapat dijangkau lebih luas.'
  ];
  return <section className="vision-mission section-pad" id="visi-misi">
    <SectionIntro number="02" label="VISI & MISI" title={<>Arah yang kami tuju,<br/><em>langkah yang kami hidupi.</em></>} />
    <div className="vm-vision"><div className="vm-vision-label"><span>OUR VISION</span></div>
      <div className="vm-vision-copy"><span className="vm-index">01 / VISI</span><h3>Menjadi ruang tumbuh generasi muslim yang memiliki bashirah, memahami dengan ilmu, meyakini dengan iman, serta melangkah dalam kebaikan dan kebermanfaatan bagi sesama.</h3></div>
      <span className="vm-vision-mark" aria-hidden="true">B</span></div>
    <div className="vm-mission"><div className="vm-mission-heading"><span className="detail-label">OUR MISSION / 02</span><h3>Lima langkah{' '}<br/><em>yang kami upayakan.</em></h3><p>Misi BASEERA menjadi pijakan dalam menghadirkan ruang belajar, bertumbuh, dan memberi manfaat.</p></div>
      <div className="vm-list">{missions.map((mission, index) => <article className="vm-item" key={index}><span className="vm-item-number">0{index + 1}</span><p>{mission}</p><span className="vm-item-arrow" aria-hidden="true">↗</span></article>)}</div></div>
  </section>;
}
function Philosophy() {
  const [selected, setSelected] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [rot, setRot] = useState({ x: -10, y: 18 });
  const [dragging, setDragging] = useState(false);
  const stageRef = useRef(null);
  const rotRef = useRef({ x: -10, y: 18 });
  const dragRef = useRef({ active: false, startX: 0, startY: 0, baseX: -10, baseY: 18 });

  const presets = [
    { x: -10, y: 18 },
    { x: -6, y: 198 },
    { x: 14, y: 386 }
  ];

  const hotspots = [
    { index: 0, code: '01', title: 'Inisial B — Basirah', short: 'Kejernihan pandangan', cls: 'bsr-hotspot--top', calloutCls: 'bsr-callout--top', lineStyle: { left: '54%', top: '24%', width: '16%' } },
    { index: 1, code: '02', title: 'Dua Kitab Bertumpuk', short: 'Al-Qur’an & Sunnah', cls: 'bsr-hotspot--mid', calloutCls: 'bsr-callout--mid', lineStyle: { left: '56%', top: '50%', width: '14%' } },
    { index: 2, code: '03', title: 'Dua Ruang', short: 'See the Unseen', cls: 'bsr-hotspot--bot', calloutCls: 'bsr-callout--bot', lineStyle: { left: '54%', top: '76%', width: '16%' } }
  ];

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;
    if (!('IntersectionObserver' in window)) { setRevealed(true); return undefined; }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { setRevealed(true); observer.unobserve(entry.target); } });
    }, { threshold: 0.2 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (dragging) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;
    const target = presets[selected] || presets[0];
    let raf = 0;
    const t0 = performance.now();
    let last = t0;
    const c0 = rotRef.current;
    const dy0 = ((c0.y - target.y) % 360 + 540) % 360 - 180;
    rotRef.current = { x: c0.x, y: target.y + dy0 };
    const tick = (now) => {
      const t = (now - t0) / 1000;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const k = 1 - Math.exp(-dt * 5.5);
      const cur = rotRef.current;
      const gx = target.x + Math.cos(t * 0.65) * 4;
      const gy = target.y + Math.sin(t * 0.85) * 9;
      const next = { x: cur.x + (gx - cur.x) * k, y: cur.y + (gy - cur.y) * k };
      rotRef.current = next;
      setRot(next);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [selected, dragging]);

  const selectMeaning = (idx) => {
    setSelected(idx);
    setRevealed(true);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const p = presets[idx] || presets[0];
      rotRef.current = { x: p.x, y: p.y };
      setRot({ x: p.x, y: p.y });
    }
  };

  const onPointerDown = (e) => {
    if (e.target.closest('button')) return;
    dragRef.current = { active: true, startX: e.clientX, startY: e.clientY, baseX: rotRef.current.x, baseY: rotRef.current.y };
    setDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!dragRef.current.active) return;
    const next = { x: dragRef.current.baseX - (e.clientY - dragRef.current.startY) * 0.55, y: dragRef.current.baseY + (e.clientX - dragRef.current.startX) * 0.62 };
    rotRef.current = next;
    setRot(next);
  };
  const onPointerUp = (e) => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setDragging(false);
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  const frameFill = selected === 0 ? C.blue : selected === 1 ? '#154A7A' : C.blue;
  const topFill = selected === 1 ? C.yellow : selected === 2 ? C.yellow : C.cream;
  const bottomFill = selected === 1 ? C.coral : selected === 2 ? '#FFE394' : C.cream;
  const depthLayers = 12;

  return (
    <section className="philosophy section-pad" id="filosofi">
      <SectionIntro number="03" label="FILOSOFI LOGO" title={<>Sebuah tanda,<br/><em>sebuah perjalanan.</em></>} />
      <div className="philosophy-layout">
        <div
          ref={stageRef}
          className={`logo-stage bsr-3d-stage bsr-3d-mode-${selected} ${revealed ? 'is-revealed' : ''} ${dragging ? 'is-dragging' : ''}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <div className="logo-stage-grid" />
          <span className="stage-label">BASEERA / 3D BRAND MARK</span>
          <span className="stage-arabic" lang="ar">بصيرة</span>
          <div className="bsr-3d-viewport" aria-label="Logo 3D Baseera berporos 360 derajat">
            <div className="bsr-3d-pivot">
              <div className="bsr-3d-object" style={{ transform: `rotateX(${rot.x.toFixed(2)}deg) rotateY(${rot.y.toFixed(2)}deg)` }}>
                {Array.from({ length: depthLayers }, (_, idx) => {
                  const z = (idx - (depthLayers - 1) / 2) * 3.2;
                  const isFront = idx === depthLayers - 1;
                  const isBack = idx === 0;
                  return (
                    <div key={idx} className={`bsr-3d-slice ${isFront ? 'is-front' : ''} ${isBack ? 'is-back' : ''}`} style={{ transform: `translateZ(${z}px)` }}>
                      <Mark size={210} frame={isFront || isBack ? frameFill : '#184F82'} top={isFront ? topFill : isBack ? C.cream : '#134470'} bottom={isFront ? bottomFill : isBack ? C.cream : '#134470'} />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          {hotspots.map((spot) => {
            const active = selected === spot.index;
            return (
              <React.Fragment key={spot.code}>
                <button type="button" className={`bsr-hotspot ${spot.cls} ${active ? 'is-active' : ''}`} aria-pressed={active} aria-label={`Petunjuk ${spot.code}: ${spot.title}`} onClick={() => selectMeaning(spot.index)}><span>{spot.code}</span></button>
                <span className="bsr-hotspot-line" style={spot.lineStyle} aria-hidden="true" />
                <button type="button" className={`bsr-callout ${spot.calloutCls} ${active ? 'is-active' : ''}`} onClick={() => selectMeaning(spot.index)}><b>{spot.code}</b><span>{spot.short}</span></button>
              </React.Fragment>
            );
          })}
        </div>
        <div className="meaning-list">
          {meanings.map((item, i) => (
            <button key={item.title} className={selected === i ? 'meaning-item meaning-active' : 'meaning-item'} onFocus={() => selectMeaning(i)} onClick={() => selectMeaning(i)} aria-pressed={selected === i}>
              <span className="meaning-number">0{i + 1}</span>
              <span className="meaning-copy"><strong>{item.title}</strong><small>{item.subtitle}</small><p>{item.text}</p></span>
              <span className="meaning-arrow">↗</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
function Direction() {
  return <><section className="motion section-pad" id="arah-gerak"><SectionIntro number="04" label="ARAH GERAK" title={<>Dari pemahaman,<br/><em>menjadi kebermanfaatan.</em></>}><p>Bagi BASEERA, pemahaman terhadap nilai-nilai Islam perlu diwujudkan dalam kehidupan. Karena itu, arah gerak kami berangkat dari proses belajar dan pendampingan, lalu diteruskan melalui karya, kolaborasi, dan kontribusi yang membawa manfaat bagi masyarakat.</p></SectionIntro>
    <div className="motion-cards"><article className="motion-card motion-blue"><span className="card-number">01 / PENGEMBANGAN</span><div className="arch-symbol"><span>↓</span></div><h3>Belajar dan<br/><em>Mengembangkan.</em></h3><p>Menghadirkan ruang belajar dan pendampingan agar setiap individu dapat memperluas wawasan, memperdalam pemahaman keislaman, dan mengembangkan potensinya.</p><span className="card-foot">BELAJAR · BERTUMBUH</span></article>
    <article className="motion-card motion-yellow"><span className="card-number">02 / KONTRIBUSI</span><div className="arch-symbol"><span>↑</span></div><h3>Berkarya dan<br/><em>Memberi Manfaat.</em></h3><p>Mendorong penerapan ilmu melalui gagasan, karya, kolaborasi, dan kepedulian sebagai bentuk kontribusi dakwah yang membawa manfaat bagi lingkungan sekitar.</p><span className="card-foot">BERKARYA · BERKONTRIBUSI</span></article></div>
  </section>
  <section className="principles section-pad"><SectionIntro number="05" label="PRINSIP & TUJUAN" title={<>Berpegang pada nilai,<br/><em>bergerak dengan arah.</em></>}/>
    <div className="principle-grid"><article><span className="detail-label">PRINSIP KAMI / 01</span><h3>Al-Qur’an dan Sunnah sebagai Pedoman Arah</h3><p>Menjadikan Al-Qur’an dan Sunnah sebagai rujukan utama dalam membangun pemahaman serta menentukan arah dan langkah BASEERA.</p></article><article><span className="detail-label">PRINSIP KAMI / 02</span><h3>Mendampingi dan Membersamai, Bukan Menggurui</h3><p>Menghadirkan pendekatan dakwah yang edukatif, komunikatif, dan inklusif dengan membersamai proses belajar, bukan menggurui.</p></article></div>
    <div className="goals"><span className="detail-label">TUJUAN BASEERA</span><div><b>01</b><p><strong>Menghadirkan pesan dakwah yang relevan di kanal digital maupun tatap muka.</strong> Menyampaikan nilai-nilai Islam melalui media digital dan pertemuan langsung agar lebih mudah diterima.</p></div><div><b>02</b><p><strong>Menjadi ruang untuk belajar dan bertumbuh bersama.</strong> Membersamai individu dalam proses belajar, mengembangkan pemahaman, dan bertumbuh dalam lingkungan yang saling mendukung.</p></div></div>
  </section></>;
}
const departments = [
  { name:'Event & Production', chief:'Tsaqif Ibrahimovic', members:['Ravi Ramadhan Aviantara Pakaya','Shidqie Kamil Muhammad','Arkaan Muhammad Hafiizh Shabri','Maslamah Syafiq Basalamah'] },
  { name:'Logistics & Resources', chief:'Muhammad Hafiz Putra Susanto', members:['Amirulhafizh Muhammad Fatih Darul','M. Khikam Muzadi'] },
  { name:'Public Relations', chief:"Muhammad Rafi Syahid", members:['Naufal Fakhri Maulana','Abdullah Umair','Roshan Kalevi','Muhammad Kinza'] },
  { name:'Creative & Media', chief:'Muhammad Rafi Aulia', members:['Muhammad Haikal','Hikam A’thoillah Al Hakim','Gigar Muhammad Razzan','Haikal Baihakki'] },
  { name:'Digital System', chief:'Haziq Jiratullah', members:['Bhekti Nugroho S','Putra Pandega Halu'] }
];
function Leadership() {
  const [openDept, setOpenDept] = useState(null);
  const [openExec, setOpenExec] = useState(null);
  const toggleDept = (name) => setOpenDept((prev) => (prev === name ? null : name));
  const toggleExec = (role) => setOpenExec((prev) => (prev === role ? null : role));
  useEffect(() => {
    if (!openDept && !openExec) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setOpenDept(null);
        setOpenExec(null);
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [openDept, openExec]);
  return (
    <section className="leadership section-pad" id="kepengurusan">
      <SectionIntro number="06" label="PEOPLE BEHIND BASEERA" title={<>Digerakkan oleh<br/><em>semangat dan kebersamaan.</em></>}><p>Kenali tim yang mengemban amanah, mengambil peran, dan berjalan bersama dalam perjalanan BASEERA.</p></SectionIntro>
      <div className="bsr-org-frame" aria-label="Bagan Struktur Kepengurusan Baseera">
        <div className="bsr-org-tier bsr-org-tier--single"><article className="bsr-org-node bsr-org-node--exec"><div className="bsr-org-card-wrap"><div className="bsr-org-card"><h3 className="bsr-org-role">PRESIDENT</h3></div></div><button type="button" className={`bsr-org-pill bsr-org-pill--btn ${openExec === 'PRESIDENT' ? 'is-active' : ''}`} aria-expanded={openExec === 'PRESIDENT'} aria-controls="exec-panel-president" onClick={() => toggleExec('PRESIDENT')}><span>{openExec === 'PRESIDENT' ? 'Tutup Nama' : 'Lihat Nama'}</span><svg className="bsr-org-caret" width="11" height="11" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.25 6 7.75l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" /></svg></button><div id="exec-panel-president" className={`bsr-org-dropdown-wrap ${openExec === 'PRESIDENT' ? 'is-open' : ''}`} aria-hidden={openExec !== 'PRESIDENT'} inert={openExec === 'PRESIDENT' ? undefined : ''}><div className="bsr-org-dropdown-clip"><div className="bsr-org-dropdown"><div className="bsr-org-dd-group"><strong className="bsr-org-dd-chief">Naufal Zahran Daffa</strong></div></div></div></div><span className="bsr-org-dot bsr-org-dot--bottom" aria-hidden="true" /></article></div>
        <div className="bsr-org-stem" aria-hidden="true" />
        <div className="bsr-org-tier bsr-org-tier--single"><article className="bsr-org-node bsr-org-node--exec"><span className="bsr-org-dot bsr-org-dot--top" aria-hidden="true" /><div className="bsr-org-card-wrap"><div className="bsr-org-card"><h3 className="bsr-org-role">VICE PRESIDENT</h3></div></div><button type="button" className={`bsr-org-pill bsr-org-pill--btn ${openExec === 'VICE PRESIDENT' ? 'is-active' : ''}`} aria-expanded={openExec === 'VICE PRESIDENT'} aria-controls="exec-panel-vice-president" onClick={() => toggleExec('VICE PRESIDENT')}><span>{openExec === 'VICE PRESIDENT' ? 'Tutup Nama' : 'Lihat Nama'}</span><svg className="bsr-org-caret" width="11" height="11" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.25 6 7.75l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" /></svg></button><div id="exec-panel-vice-president" className={`bsr-org-dropdown-wrap ${openExec === 'VICE PRESIDENT' ? 'is-open' : ''}`} aria-hidden={openExec !== 'VICE PRESIDENT'} inert={openExec === 'VICE PRESIDENT' ? undefined : ''}><div className="bsr-org-dropdown-clip"><div className="bsr-org-dropdown"><div className="bsr-org-dd-group"><strong className="bsr-org-dd-chief">Muhammad Aldran Adiwangsa Yayin</strong></div></div></div></div><span className="bsr-org-dot bsr-org-dot--bottom" aria-hidden="true" /></article></div>
        <div className="bsr-org-stem bsr-org-stem--short" aria-hidden="true" />
        <div className="bsr-org-support-grid">
          <div className="bsr-org-support-col bsr-org-support-col--left"><article className="bsr-org-node bsr-org-node--support"><span className="bsr-org-dot bsr-org-dot--top" aria-hidden="true" /><div className="bsr-org-card-wrap"><div className="bsr-org-card"><h3 className="bsr-org-role">SECRETARY</h3></div></div><button type="button" className={`bsr-org-pill bsr-org-pill--btn ${openExec === 'SECRETARY' ? 'is-active' : ''}`} aria-expanded={openExec === 'SECRETARY'} aria-controls="exec-panel-secretary" onClick={() => toggleExec('SECRETARY')}><span>{openExec === 'SECRETARY' ? 'Tutup Nama' : 'Lihat Nama'}</span><svg className="bsr-org-caret" width="11" height="11" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.25 6 7.75l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" /></svg></button><div id="exec-panel-secretary" className={`bsr-org-dropdown-wrap ${openExec === 'SECRETARY' ? 'is-open' : ''}`} aria-hidden={openExec !== 'SECRETARY'} inert={openExec === 'SECRETARY' ? undefined : ''}><div className="bsr-org-dropdown-clip"><div className="bsr-org-dropdown"><div className="bsr-org-dd-group"><strong className="bsr-org-dd-chief">Muflih Zidan Fahmi</strong></div></div></div></div><span className="bsr-org-dot bsr-org-dot--bottom" aria-hidden="true" /></article></div>
          <div className="bsr-org-support-col bsr-org-support-col--right"><article className="bsr-org-node bsr-org-node--support"><span className="bsr-org-dot bsr-org-dot--top" aria-hidden="true" /><div className="bsr-org-card-wrap"><div className="bsr-org-card"><h3 className="bsr-org-role">TREASURER</h3></div></div><button type="button" className={`bsr-org-pill bsr-org-pill--btn ${openExec === 'TREASURER' ? 'is-active' : ''}`} aria-expanded={openExec === 'TREASURER'} aria-controls="exec-panel-treasurer" onClick={() => toggleExec('TREASURER')}><span>{openExec === 'TREASURER' ? 'Tutup Nama' : 'Lihat Nama'}</span><svg className="bsr-org-caret" width="11" height="11" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.25 6 7.75l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" /></svg></button><div id="exec-panel-treasurer" className={`bsr-org-dropdown-wrap ${openExec === 'TREASURER' ? 'is-open' : ''}`} aria-hidden={openExec !== 'TREASURER'} inert={openExec === 'TREASURER' ? undefined : ''}><div className="bsr-org-dropdown-clip"><div className="bsr-org-dropdown"><div className="bsr-org-dd-group"><strong className="bsr-org-dd-chief">Muhammad Dzaki Ali Syifaa</strong></div></div></div></div><span className="bsr-org-dot bsr-org-dot--bottom" aria-hidden="true" /></article></div>
        </div>
        <div className="bsr-org-bridge"><div className="bsr-org-bridge-arms" aria-hidden="true"><span className="bsr-org-bridge-arm bsr-org-bridge-arm--left" /><span className="bsr-org-bridge-arm bsr-org-bridge-arm--right" /></div><div className="bsr-org-coord-badge">KOORDINASI DEPARTEMEN</div></div>
        <div className="bsr-org-stem bsr-org-stem--short" aria-hidden="true" />
        <div className="bsr-org-dept-grid">
          {departments.map((department) => {
            const isOpen = openDept === department.name;
            const panelId = `dept-panel-${department.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
            return (
              <div className={`bsr-org-dept-col ${isOpen ? 'is-open' : ''}`} key={department.name}>
                <article className="bsr-org-node bsr-org-node--dept">
                  <span className="bsr-org-dot bsr-org-dot--top" aria-hidden="true" />
                  <div className="bsr-org-card-wrap"><div className="bsr-org-card bsr-org-card--dept"><h3 className="bsr-org-role bsr-org-role--dept">{department.name}</h3></div></div>
                  <button type="button" className={`bsr-org-pill bsr-org-pill--btn ${isOpen ? 'is-active' : ''}`} aria-expanded={isOpen} aria-controls={panelId} onClick={() => toggleDept(department.name)}><span>{isOpen ? 'Tutup Tim' : 'Lihat Tim'}</span><svg className="bsr-org-caret" width="11" height="11" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.25 6 7.75l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
                  <div id={panelId} className={`bsr-org-dropdown-wrap ${isOpen ? 'is-open' : ''}`} aria-hidden={!isOpen} inert={isOpen ? undefined : ''}>
                    <div className="bsr-org-dropdown-clip">
                      <div className="bsr-org-dropdown">
                        <div className="bsr-org-dd-group"><span className="bsr-org-dd-label">KETUA</span><strong className="bsr-org-dd-chief">{department.chief}</strong></div>
                        <div className="bsr-org-dd-group"><span className="bsr-org-dd-label">ANGGOTA</span><ul className="bsr-org-dd-list">{department.members.map((member, k) => <li key={member} style={{'--k': k}}>{member}</li>)}</ul></div>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
function Collaboration() {
  return <section className="collaboration" id="kolaborasi"><div className="collab-mark">✳</div><div><span className="eyebrow">OPEN FOR COLLABORATION</span><h2>Makna tumbuh<br/>saat <em>dibagikan.</em></h2><p>Punya gagasan, ingin belajar bersama, atau tertarik berkolaborasi? Mari mulai percakapan.</p></div><a className="button button-blue" href="mailto:our.baseera@gmail.com?subject=Kolaborasi%20bersama%20Baseera">Mari Berkolaborasi <span>↗</span></a></section>;
}
function Footer() {
  return <footer className="footer" id="kontak"><div className="footer-main"><div><Wordmark light/><p className="footer-tagline">See the Unseen.</p><p className="footer-desc">Melihat lebih dalam.<br/>Bergerak membawa makna.</p></div>
    <div className="footer-nav"><span className="footer-label">JELAJAHI</span>{nav.map(([label,href])=><a href={href} key={href}>{label}</a>)}</div>
    <div className="footer-contact"><span className="footer-label">HUBUNGI BASEERA</span><a href="tel:+6281292796558">+62 812-9279-6558</a><small>Muhammad Rafi Syahid</small><a href="mailto:our.baseera@gmail.com">our.baseera@gmail.com ↗</a><p className="footer-address">Jl. Basuki Rahmat, Gang SMA 3, Perumahan Rabbani Residence Blok D7, Kelurahan Tegal Besar, Kecamatan Kaliwates, Kabupaten Jember.</p><span className="footer-arabic" lang="ar">بصيرة</span></div>
  </div><div className="footer-bottom"><span>© 2026 Digital System Baseera. All Right Reserved.</span><span>SEE BEYOND THE SURFACE.</span></div></footer>;
}


function ProgramTeaser() {
  return <section className="program-teaser section-pad" id="program">
    <SectionIntro number="07" label="PROGRAM & EVENTS" title={<>Dari gagasan,<br/><em>menuju aksi.</em></>}>
      <p>Kenali bidang pengembangan dan ruang kontribusi yang sedang disiapkan BASEERA.</p>
    </SectionIntro>
    <div className="program-teaser-panel">
      <div className="program-teaser-copy"><span className="program-overline">PROGRAM &amp; INISIATIF · BASEERA</span><h3>Setiap gagasan punya<br/><em>ruang untuk diwujudkan.</em></h3><p>Jelajahi empat bidang pengembangan BASEERA dan temukan bagaimana kami merancang ruang belajar, kolaborasi, serta kontribusi.</p><a className="button button-coral" href="./program.html">Jelajahi Program Kami <span>↗</span></a></div>

    </div>
  </section>;
}
function ProgramPage() {
  const categories = [
    { number: '01', title: 'Education', subtitle: 'Menghadirkan ruang edukasi dan pembelajaran untuk memperluas wawasan, memperdalam pemahaman keislaman, serta mengembangkan pengetahuan.', symbol: '↗' },
    { number: '02', title: 'Community', subtitle: 'Mendorong terbentuknya lingkungan yang saling mendukung, memperkuat hubungan antarindividu, dan membuka kesempatan untuk tumbuh bersama.', symbol: '◎' },
    { number: '03', title: 'Social Impact', subtitle: 'Mengembangkan inisiatif yang berangkat dari kepedulian terhadap lingkungan dan masyarakat, dengan orientasi pada kebermanfaatan.', symbol: '✳' },
    { number: '04', title: 'Digital Initiative', subtitle: 'Memanfaatkan media dan teknologi digital untuk mengembangkan konten edukatif, menyampaikan pesan dakwah, dan memperluas jangkauan informasi.', symbol: '⌘' }
  ];
  useEffect(() => {
    const page = document.querySelector('.program-page');
    if (!page) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    page.classList.add('program-motion-ready');
    if (reduced || !('IntersectionObserver' in window)) {
      page.querySelectorAll('[data-program-reveal]').forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -45px 0px' });
    page.querySelectorAll('[data-program-reveal]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return <div className="program-page">
    <a className="skip-link" href="#program-main-content">Lewati ke konten utama</a>
    <header className="program-page-nav"><a className="wordmark" href="./" aria-label="Kembali ke beranda"><Mark size={32} frame={C.blue}/><span>aseera</span></a><a className="program-back-link" href="./">← Kembali ke Beranda</a></header>
    <main id="program-main-content" tabIndex="-1">
      <section className="program-page-hero program-page-hero-text-only program-hero-animated">
        <div className="program-page-hero-copy">
          <span className="program-overline program-hero-enter">RUANG GERAK BASEERA</span>
          <h1 className="program-title-reveal">Programs<br/><em>&amp; Events.</em></h1>
          <p className="program-hero-enter">Kenali bidang pengembangan, inisiatif, dan kegiatan yang menjadi bagian dari perjalanan BASEERA.</p>
          <a className="program-hero-link program-hero-enter" href="#bidang-pengembangan">Jelajahi bidang <span>↓</span></a>
          <span className="program-hero-note">LEARN · GROW · CONTRIBUTE</span>
        </div>
        <div className="program-hero-index" aria-hidden="true"><span>BASEERA</span><strong>01</strong><span>OUR JOURNEY</span></div>
      </section>
      <section className="program-page-intro section-pad" data-program-reveal>
        <span className="program-overline">A PLACE TO BEGIN</span>
        <h2>Mengenal ruang<br/><em>pengembangan BASEERA.</em></h2>
        <p>Program dan inisiatif BASEERA dirancang berdasarkan empat bidang pengembangan. Setiap bidang memiliki fokus yang berbeda, mulai dari edukasi, penguatan komunitas, kepedulian sosial, hingga pemanfaatan ruang digital.</p>
        <p>Melalui bidang-bidang ini, BASEERA menyiapkan arah pengembangan kegiatan yang dapat disesuaikan dengan kebutuhan dan kesempatan.</p>
      </section>
      <section className="program-categories section-pad" id="bidang-pengembangan" data-program-reveal>
        <div className="program-category-heading"><div><span className="program-overline">01 / BIDANG PENGEMBANGAN</span><h2>Where ideas<br/><em>take shape.</em></h2></div><p>Empat ruang yang menjadi arah pengembangan program BASEERA. Bentuk kegiatannya akan tumbuh mengikuti kebutuhan dan kesempatan.</p></div>
        <div className="program-category-grid">{categories.map((item)=><article className="program-category-card" key={item.number} style={{ "--card-index": Number(item.number) - 1 }} data-program-reveal><div className="program-category-top"><span className="program-category-number">{item.number}</span><span className="program-category-icon">{item.symbol}</span></div><h3>{item.title}</h3><p>{item.subtitle}</p><span className="program-category-status">AREA OF GROWTH <b>↗</b></span></article>)}</div>
      </section>
      <section className="program-upcoming section-pad" id="program-unggulan" data-program-reveal>
        <div className="program-section-heading">
          <div><span className="program-overline">02 / KEGIATAN TERDEKAT</span><h2>Something meaningful<br/><em>is on its way.</em></h2></div>
          <span className="program-status">COMING SOON</span>
        </div>
        <article className="program-coming-card">
          <div className="program-coming-copy">
            <span className="program-card-index">BASEERA · KEGIATAN PERDANA</span>
            <h3>Langkah pertama<br/><em>segera dimulai.</em></h3>
            <p>Saat ini, BASEERA sedang menyiapkan kegiatan perdananya. Informasi mengenai konsep kegiatan, jadwal, lokasi, serta mekanisme pendaftaran akan diumumkan melalui halaman ini.</p>
            <span className="program-card-status"><i/> INFORMASI SEGERA HADIR</span>
          </div>
          <div className="program-coming-art" aria-hidden="true"><span className="program-art-spark">✳</span><strong>01</strong><small>THE FIRST STEP</small></div>
        </article>
      </section>
      <section className="program-join" data-program-reveal><span className="program-overline">GROW WITH BASEERA</span><h2>Temukan ruangmu.<br/><em>Jadilah bagian dari perjalanan.</em></h2><p>Ingin mengenal BASEERA lebih dekat, mengikuti kegiatan, atau menjajaki peluang kolaborasi? Kami terbuka untuk memulai percakapan.</p><a className="button button-coral" href="mailto:our.baseera@gmail.com?subject=Informasi%20Program%20BASEERA">Hubungi BASEERA <span>↗</span></a></section>
    </main>
    <footer className="program-page-footer"><a className="wordmark wordmark-light" href="./"><Mark size={30} frame={C.cream}/><span>aseera</span></a><span>© 2026 Digital System Baseera. All Right Reserved.</span><a href="./">Kembali ke Beranda ↑</a></footer>
  </div>;
}

function shouldPlayIntro() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return false;
  const devAlwaysPlay = window.__BASEERA_INTRO_DEV_ALWAYS_PLAY__ ?? true;
  if (devAlwaysPlay) return true;
  if (document.documentElement.classList.contains('intro-boot')) return true;
  try {
    return sessionStorage.getItem('baseera_intro_seen') !== 'true';
  } catch {
    return true;
  }
}

function createVelvetGrainPattern(ctx) {
  const tile = document.createElement('canvas'); tile.width = 96; tile.height = 96;
  const tctx = tile.getContext('2d'); if (!tctx) return null;
  const img = tctx.createImageData(96, 96); const d = img.data;
  let seed = 1337;
  const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  for (let y = 0; y < 96; y++) for (let x = 0; x < 96; x++) {
    const i = (y * 96 + x) * 4; const nap = (rand() * 0.72 + (x % 3 === 0 ? 0.28 : 0.12)) * 255;
    d[i] = nap; d[i + 1] = nap; d[i + 2] = nap; d[i + 3] = 255;
  }
  tctx.putImageData(img, 0, 0); return ctx.createPattern(tile, 'repeat');
}
function clampVal(v, min, max) { return v < min ? min : v > max ? max : v; }
function smoothstep(e0, e1, x) { const t = clampVal((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); }
function smootherstep(x) { const t = clampVal(x, 0, 1); return t * t * t * (t * (t * 6 - 15) + 10); }
function renderVelvetCurtains(ctx, W, H, elapsedSec, grainPattern) {
  ctx.clearRect(0, 0, W, H);
  const rawP = clampVal((elapsedSec - 0.32) / 1.6, 0, 1);
  if (rawP >= 1) return false;
  const halfW = W * 0.5, COLS = W < 640 ? 34 : 52, ROWS = W < 640 ? 16 : 22, PLEATS = W < 640 ? 5.5 : 7.5;
  const sampleStops = [0, 0.25, 0.5, 0.75, 1];
  const computeVertex = (side, u, v) => {
    const vLag = 0.16 * Math.pow(v, 1.35) + 0.04 * Math.sin(v * Math.PI);
    const ease = smootherstep(clampVal(rawP * 1.24 - vLag, 0, 1));
    const vel = Math.sin(ease * Math.PI);
    const outerX = -0.18 * W, closedInner = halfW + 2.5, openInner = -0.14 * W;
    const swoop = Math.sin(ease * Math.PI) * Math.sin(v * Math.PI * 0.92) * W * 0.052;
    const innerEdge = closedInner + (openInner - closedInner) * ease - swoop;
    const baseX = outerX + (innerEdge - outerX) * (u + 0.04 * ease * Math.sin(u * Math.PI * 2));
    const sideOffset = side === 1 ? 0.92 : 0;
    const foldAngle = u * PLEATS * Math.PI * 2 + Math.sin(v * 2.85 - elapsedSec * 3.6 + sideOffset) * (0.14 + 0.6 * vel) + sideOffset;
    const z = Math.sin(foldAngle) * 0.82 + Math.sin(foldAngle * 2.0 + 0.85) * 0.18;
    const dzdu = Math.cos(foldAngle) * 0.82 + Math.cos(foldAngle * 2.0 + 0.85) * 0.36;
    const localX = baseX + ((1 - ease) * Math.sin(elapsedSec * 2.4 + u * 5.0 + v * 2.5 + sideOffset) * 3.2 * (0.18 + 0.82 * v) + vel * Math.sin(u * 8.5 - elapsedSec * 8.8 + v * 3.2) * 15.0 * (0.22 + 0.78 * v) + Math.cos(foldAngle) * (7.5 + 9.5 * v) * (1 - 0.35 * ease)) * (0.28 + 0.72 * u);
    return { x: side === -1 ? localX : W - localX, y: -8 + (H + 24) * v + Math.sin(foldAngle) * 5.5 * v * v, z, dzdu };
  };
  const shadeVelvet = (u, v, z, dzdu) => {
    const depth = (z + 1) * 0.5, nx = clampVal(dzdu / 1.15, -1, 1);
    const diffuse = (0.32 + 0.68 * clampVal(nx * 0.52 + 0.5, 0, 1)) * (0.22 + 0.78 * Math.pow(depth, 0.85)) * (0.56 + 0.44 * smoothstep(0, 0.16, v)) * (1.0 - 0.22 * smoothstep(0.82, 1.0, v));
    const sheen = Math.pow(Math.abs(nx), 1.55) * (0.35 + 0.65 * depth) * 0.58 * (0.56 + 0.44 * smoothstep(0, 0.16, v));
    let r = 4 + 11 * diffuse + 34 * sheen, g = 16 + 44 * diffuse + 54 * sheen, b = 32 + 69 * diffuse + 66 * sheen;
    const rim = Math.pow(clampVal((u - 0.76) / 0.24, 0, 1), 2.15) * (0.14 + 0.48 * Math.sin(rawP * Math.PI)) * (0.38 + 0.62 * depth) * (0.55 + 0.45 * Math.sin(v * Math.PI));
    return `rgb(${(r + (255 - r) * rim * 0.56) | 0},${(g + (218 - g) * rim * 0.50) | 0},${(b + (110 - b) * rim * 0.30) | 0})`;
  };
  for (const side of [-1, 1]) {
    const grid = Array.from({ length: COLS + 1 }, (_, c) => Array.from({ length: ROWS + 1 }, (__, r) => computeVertex(side, c / COLS, r / ROWS)));
    const innerCol = grid[COLS];
    if (!innerCol.some((pt) => (side === -1 ? pt.x > -48 : pt.x < W + 48))) continue;
    for (let c = 0; c < COLS; c++) {
      const leftPts = grid[c], rightPts = grid[c + 1], uMid = (c + 0.5) / COLS;
      const grad = ctx.createLinearGradient((leftPts[0].x + rightPts[0].x) * 0.5, 0, (leftPts[ROWS].x + rightPts[ROWS].x) * 0.5, H);
      for (const sv of sampleStops) {
        const rIdx = Math.round(sv * ROWS);
        grad.addColorStop(sv, shadeVelvet(uMid, sv, (leftPts[rIdx].z + rightPts[rIdx].z) * 0.5, (leftPts[rIdx].dzdu + rightPts[rIdx].dzdu) * 0.5));
      }
      const pad = side === -1 ? 0.9 : -0.9;
      ctx.beginPath(); ctx.moveTo(leftPts[0].x - pad * 0.5, leftPts[0].y);
      for (let r = 1; r <= ROWS; r++) ctx.lineTo(leftPts[r].x - pad * 0.5, leftPts[r].y);
      for (let r = ROWS; r >= 0; r--) ctx.lineTo(rightPts[r].x + pad * 0.5, rightPts[r].y);
      ctx.closePath(); ctx.fillStyle = grad; ctx.fill();
    }
    if (grainPattern) {
      ctx.save(); ctx.beginPath();
      for (let r = 0; r <= ROWS; r++) ctx.lineTo(innerCol[r].x, innerCol[r].y);
      for (let r = ROWS; r >= 0; r--) ctx.lineTo(grid[0][r].x, grid[0][r].y);
      ctx.closePath(); ctx.clip(); ctx.globalAlpha = 0.055; ctx.globalCompositeOperation = 'overlay';
      ctx.fillStyle = grainPattern; ctx.fillRect(0, 0, W, H); ctx.restore();
    }
    ctx.save(); ctx.beginPath(); ctx.moveTo(innerCol[0].x, innerCol[0].y);
    for (let r = 1; r <= ROWS; r++) ctx.lineTo(innerCol[r].x, innerCol[r].y);
    ctx.strokeStyle = `rgba(255, 216, 77, ${(0.22 + 0.34 * Math.sin(rawP * Math.PI)).toFixed(3)})`;
    ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
  }
  return true;
}
function CinematicIntro() {
  const [visible, setVisible] = useState(shouldPlayIntro);
  const canvasRef = useRef(null);
  useLayoutEffect(() => {
    if (!visible) return undefined;
    const introEl = document.getElementById('baseera-intro'), introLogo = document.getElementById('intro-logo');
    const targetLogo = document.querySelector('.navbar-logo-target'), canvas = canvasRef.current;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timers = [], rafId = 0, cancelled = false, finished = false, resizeHandler = null;
    const cleanupClasses = () => { targetLogo?.classList.remove('intro-hidden'); document.body.classList.remove('intro-active'); document.documentElement.classList.remove('intro-boot'); };
    const finish = () => {
      if (finished || cancelled) return; finished = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (resizeHandler) window.removeEventListener('resize', resizeHandler);
      try { sessionStorage.setItem('baseera_intro_seen', 'true'); } catch {}
      cleanupClasses(); setVisible(false);
    };
    if (!introEl || !introLogo || !targetLogo || !canvas || reducedMotion) { finish(); return undefined; }
    const start = async () => {
      if (document.fonts?.ready) await Promise.race([document.fonts.ready, new Promise((r) => window.setTimeout(r, 500))]);
      if (cancelled || finished) return;
      try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); } catch { window.scrollTo(0, 0); }
      document.body.classList.add('intro-active'); targetLogo.classList.add('intro-hidden'); document.documentElement.classList.remove('intro-boot');
      const ctx = canvas.getContext('2d'); let viewW = window.innerWidth, viewH = window.innerHeight;
      const setupCanvasSize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2); viewW = window.innerWidth; viewH = window.innerHeight;
        canvas.width = Math.round(viewW * dpr); canvas.height = Math.round(viewH * dpr);
        canvas.style.width = `${viewW}px`; canvas.style.height = `${viewH}px`;
        if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      setupCanvasSize(); resizeHandler = setupCanvasSize; window.addEventListener('resize', resizeHandler);
      const grainPattern = ctx ? createVelvetGrainPattern(ctx) : null;
      if (ctx) renderVelvetCurtains(ctx, viewW, viewH, 0, grainPattern);
      const targetRect = targetLogo.getBoundingClientRect();
      const desiredScale = window.innerWidth < 768 ? 1.45 : 2.25;
      const startScale = Math.min(desiredScale, (window.innerWidth < 768 ? window.innerWidth * 0.72 : Math.min(window.innerWidth * 0.44, 520)) / Math.max(targetRect.width, 1));
      introLogo.style.transform = `translate3d(${(window.innerWidth - targetRect.width * startScale) / 2}px, ${(window.innerHeight - targetRect.height * startScale) / 2}px, 0) scale(${startScale})`;
      void introEl.offsetWidth;
      timers.push(window.setTimeout(finish, 5200));
      const startTime = performance.now();
      const tickCurtain = (now) => {
        if (cancelled || finished) return;
        if (ctx && renderVelvetCurtains(ctx, viewW, viewH, (now - startTime) / 1000, grainPattern)) rafId = requestAnimationFrame(tickCurtain);
      };
      rafId = requestAnimationFrame(tickCurtain);
      timers.push(window.setTimeout(() => introEl.classList.add('is-opening'), 300));
      timers.push(window.setTimeout(() => introLogo.classList.add('is-visible'), 720));
      timers.push(window.setTimeout(() => {
        const freshTarget = targetLogo.getBoundingClientRect();
        introEl.classList.add('is-gliding'); introLogo.classList.add('is-gliding');
        introLogo.style.transform = `translate3d(${freshTarget.left}px, ${freshTarget.top}px, 0) scale(1)`;
      }, 1820));
      timers.push(window.setTimeout(() => introEl.classList.add('is-fading'), 2080));
      timers.push(window.setTimeout(finish, 2900));
    };
    start();
    return () => {
      cancelled = true; if (rafId) cancelAnimationFrame(rafId);
      if (resizeHandler) window.removeEventListener('resize', resizeHandler);
      timers.forEach(window.clearTimeout);
      if (finished) cleanupClasses();
      else { introEl.classList.remove('is-opening', 'is-gliding', 'is-fading'); introLogo.classList.remove('is-visible', 'is-gliding'); }
    };
  }, [visible]);
  if (!visible) return null;
  return createPortal(<div id="baseera-intro" aria-hidden="true"><div className="intro-backdrop" /><div className="intro-seam-glow" /><canvas ref={canvasRef} className="intro-curtain-canvas" /><Wordmark id="intro-logo" className="intro-logo" tabIndex={-1} /></div>, document.body);
}

function App() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const targets = [
            ['.hero-copy', 20],
      ['.hero-art', 48],
      ['.about-stamp', 30],
      ['.logo-stage', 36],
      ['.motion-card:nth-child(1)', 20],
      ['.motion-card:nth-child(2)', 30],
      ['.deco-1', 90],
      ['.deco-2', -50],
      ['.deco-3', 130]
    ];
    let frame = 0;
    const updateParallax = () => {
      if (reduceMotion.matches || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const mobile = window.innerWidth <= 720;
        targets.forEach(([selector, strength]) => {
          const element = document.querySelector(selector);
          if (!element) return;
          const rect = element.getBoundingClientRect();
          if (rect.bottom < -240 || rect.top > window.innerHeight + 240) return;
          const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
          const scale = mobile ? 0.28 : 1;
          const y = Math.max(-1, Math.min(1, offset)) * -strength * scale;
          element.style.setProperty('--parallax-y', y.toFixed(2) + 'px');
        });
      });
    };
    updateParallax();
    window.addEventListener('scroll', updateParallax, { passive: true });
    window.addEventListener('resize', updateParallax);
    reduceMotion.addEventListener?.('change', updateParallax);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateParallax);
      window.removeEventListener('resize', updateParallax);
      reduceMotion.removeEventListener?.('change', updateParallax);
      targets.forEach(([selector]) => document.querySelector(selector)?.style.removeProperty('--parallax-y'));
    };
  }, []);
  useEffect(() => {
    const headings = document.querySelectorAll('.hero h1, .section-intro h2');
    const showHeading = (heading) => {
      heading.classList.add('mask-animate');
    };
    if (!('IntersectionObserver' in window)) {
      headings.forEach(showHeading);
      return;
    }
    const headingObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          showHeading(entry.target);
          headingObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '0px 0px 0px 0px' });
    headings.forEach((heading) => headingObserver.observe(heading));
    return () => headingObserver.disconnect();
  }, []);
  useEffect(() => {
    const selector = '.section-intro, .about-stamp, .about-details article, .meaning-item, .motion-card, .principle-grid article, .goals > div, .bsr-org-node, .bsr-org-coord-badge, .footer-main > div';
    const targets = document.querySelectorAll(selector);
    if (!('IntersectionObserver' in window)) return undefined;
    const timers = [];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add('is-visible');
        observer.unobserve(el);
        const delay = Number(el.style.getPropertyValue('--stagger')) || 0;
        timers.push(window.setTimeout(() => {
          el.classList.remove('reveal-ready', 'is-visible');
          el.style.removeProperty('--stagger');
        }, 1300 + delay));
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    targets.forEach((target) => {
      const scope = target.matches('.bsr-org-node') ? target.parentElement : target;
      const siblings = Array.from(scope.parentElement.children).filter((c) => c === scope || c.matches(selector) || scope === target.parentElement);
      const index = Math.max(0, siblings.indexOf(scope));
      target.style.setProperty('--stagger', String(Math.min(index, 5) * 90));
      target.classList.add('reveal-ready');
      observer.observe(target);
    });
    return () => { observer.disconnect(); timers.forEach(window.clearTimeout); };
  }, []);
  return <><a className="skip-link" href="#main-content">Lewati ke konten utama</a><CinematicIntro/><Navbar/><main id="main-content" tabIndex="-1"><Hero/><About/><VisionMission/><Philosophy/><Direction/><Leadership/><ProgramTeaser/><Collaboration/></main><Footer/><a className="back-to-top" href="#beranda" aria-label="Kembali ke atas">↑</a></>;
}
const isProgramPage = window.location.pathname.endsWith('/program.html');
createRoot(document.getElementById('root')).render(<React.StrictMode>{isProgramPage ? <ProgramPage/> : <App/>}</React.StrictMode>);

import React, { useState, useEffect, useRef } from 'react';

// ═══════════════════════════════════════════════════════════════
//  EDYTOWALNE DANE — zmień tu treści i linki do zdjęć
// ═══════════════════════════════════════════════════════════════

const SITE = {
  name: 'GaRAGE Studio',
  badge: '✦ Dostępni od zaraz!',
  heroHeadline: ['Wyjątkowe generacje,', 'błyskawicznie.'],
  heroSub:
    'Pomagamy markom i startupom tworzyć tożsamość wizualną, zdjęcia produktowe i portretowe, które przyciągają klientów i inwestorów.',
  heroCta: 'Zarezerwuj termin',
  heroCtaSecondary: 'Zobacz prace',
  email: 'radoslawmazur3313@gmail.com',
  phone: '+48 123 456 789',
  location: 'Rzeszów, Polska',
  instagram: 'https://instagram.com',
  linkedin: 'https://linkedin.com',
};

const NAV_LINKS = [
  { label: 'Usługi', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Proces', href: '#process' },
  { label: 'Cennik', href: '#pricing' },
  { label: 'Kontakt', href: '#contact' },
];

// Zastąp teksty własnymi nazwami klientów / marek
const CLIENTS = [
  'Marka 1', 'Marka 2', 'Marka 3', 'Marka 4', 'Marka 5',
  'Marka 6', 'Marka 7', 'Marka 8', 'Marka 9', 'Marka 10',
];

// Zastąp `img` własnymi URL-ami zdjęć
const PROJECTS = [
  {
    img: '/photo1.png',
    title: 'Produkt - IBRA',
    tag: 'Sesja produktowa',
    desc: 'Minimalistyczna sesja studyjna podkreślająca charakter klientki.',
    year: '2025',
  },
  {
    img: '/photo2.jpg',
    title: 'Produkt - Grail Point',
    tag: 'Sesja wizerunkowa',
    desc: 'Seria zdjęć do kampanii launch dla marki kosmetycznej.',
    year: '2025',
  },
  {
    img: '/photo3.jpg',
    title: 'Produkt - Miody',
    tag: 'Sesja produktowa',
    desc: 'Reportaż ślubny w romantycznym, naturalnym stylu.',
    year: '2024',
  },
  {
    img: '/photo4.jpg',
    title: 'Produkt - Militaria',
    tag: 'Sesja produktowa',
    desc: 'Sesja edytorska dla polskiej edycji magazynu modowego.',
    year: '2024',
  },
  {
    img: '/photo5.jpg',
    title: 'Produkt - xyz',
    tag: 'Sesja wizerunkowa',
    desc: 'Zdjęcia zespołu i przestrzeni biurowej dla startupu technologicznego.',
    year: '2024',
  },
  {
    img: '/photo6.png',
    title: 'Produkt - xyz',
    tag: 'Sesja produktowa',
    desc: 'Seria fotografii krajobrazowych z zimowej wyprawy w Tatry.',
    year: '2024',
  },
];

const SERVICES = [
  {
    num: '01',
    title: 'Sesje produktowe',
    desc:
      'Przenosimy Twój produkt w dowolny wymiar. Zapomnij o wynajmowaniu studia, transporcie i skomplikowanej scenografii. Generujemy fotorealistyczne ujęcia Twoich produktów w środowiskach, które ogranicza jedynie wyobraźnia – od klasycznych packshotów premium po abstrakcyjne kompozycje 3D.',
    items: ['nieograniczone lokacje', 'perfekcyjne detale i światło', 'szybka skalowalność', 'cięcie kosztów logistycznych'],
  },
  {
    num: '02',
    title: 'Sesje editorial',
    desc:
      'Tworzymy kampanie o jakości z okładek najlepszych magazynów, nie wychodząc zza biurka. Nasza technologia pozwala na wykreowanie hiperrealistycznych modelek i modeli, unikalnych stylizacji oraz zapierających dech w piersiach scen, które w świecie rzeczywistym wymagałyby wielotysięcznych budżetów produkcyjnych.',
    items: ['wirtualny casting', 'awangardowe stylizacje', 'artystyczna wolność', 'wyłączność i pełne prawa'],
  },
  {
    num: '03',
    title: 'Sesje wizerunkowe i lifestyle',
    desc:
      'Budujemy wizualny świat Twojej marki od podstaw. Zamiast szukać idealnego zdjęcia na stockach, generujemy kadry, które idealnie rezonują z Twoimi wartościami, estetyką i klimatem (vibe\'em) Twojej firmy. Opowiadamy historie, w które uwierzą Twoi klienci.',
    items: ['spójność wizualna', 'autentyczne emocje', 'zawsze aktualny content', 'precyzyjny storytelling'],
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Wstępna rozmowa',
    desc: 'Wypełniasz brief lub piszesz do nas. Rozmawiamy o projekcie, celach i Twoich oczekiwaniach.',
  },
  {
    num: '02',
    title: 'Propozycja i wycena',
    desc: 'W ciągu 48h przesyłamy spersonalizowaną ofertę z zakresem, terminem i ceną.',
  },
  {
    num: '03',
    title: 'Generacje',
    desc: 'Przygotowywujemy koncepcję i wykonujemy wszystkie potrzebne generacje.',
  },
  {
    num: '04',
    title: 'Edycja i dostawa',
    desc: 'Nanosimy ewentualne poprawki. Gotowe zdjęcia w galerii online w ciągu 48h.',
  },
];

const PACKAGES = [
  {
    name: 'Pakiet testowy',
    price: '2 400 PLN',
    desc: '30 gotowych zdjęć na stronę',
    items: [
      'wsparcie kreatywne w realizacji projektu',
      'klient otrzymuje zdjęcia w 48h od zamówienia',
      'jakość materiałów 4K',
      'możliwa praca na produktach od klienta',
    ],
    cta: 'Zarezerwuj',
    featured: false,
  },
  {
    name: 'Abonament',
    price: '2 100 / 4 875 / 6 000 PLN',
    desc: 'Za odpowiednio 30 / 75 / 100 generacji.',
    items: [
      'wsparcie kreatywne w realizacji projektu',
      'klient otrzymuje zdjęcia w 48h od zamówienia',
      'jakość materiałów 4K',
      'możliwa praca na produktach od klienta',
      'dożywotnia licencja na wykorzystanie zdjęć — bez ograniczeń czasowych ani terytorialnych',
      'dedykowany opiekun klienta',
    ],
    cta: 'Zarezerwuj',
    featured: true,
  },
  {
    name: 'Studio',
    price: 'INDYWIDUALNIE',
    desc: 'Projekty wymagające pełnego zaangażowania i wielodniowej pracy.',
    items: [
      'nieograniczony czas',
      'pełna edycja',
      'Wyślij nam zdjęcia 3 produktów, a przygotujemy Ci wersje demo.',
    ],
    cta: 'Porozmawiajmy',
    featured: false,
  },
];

// ═══════════════════════════════════════════════════════════════
//  KOMPONENT GŁÓWNY
// ═══════════════════════════════════════════════════════════════

export default function MdbStudio() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', project: '', desc: '', services: [], budget: '' });
  const [submitted, setSubmitted] = useState(false);
  const [visibleSections, setVisibleSections] = useState(new Set());
  const observerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, e.target.dataset.reveal]));
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('[data-reveal]').forEach((el) => observerRef.current.observe(el));
    return () => observerRef.current?.disconnect();
  }, []);

  const handleNav = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const toggleService = (val) => {
    setForm((f) => ({
      ...f,
      services: f.services.includes(val) ? f.services.filter((s) => s !== val) : [...f.services, val],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const isVisible = (key) => visibleSections.has(key);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,300;1,9..40,400&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --black:  #0a0a0a;
          --gray-9: #1a1a1a;
          --gray-7: #4a4a4a;
          --gray-5: #888;
          --gray-3: #c8c8c8;
          --gray-1: #f0f0ee;
          --white:  #ffffff;
          --off:    #fafaf8;
          --accent: #0a0a0a;
          --font:   'DM Sans', system-ui, sans-serif;
          --radius: 4px;
          --ease:   cubic-bezier(.16,1,.3,1);
        }

        html { scroll-behavior: smooth; }

        body {
          font-family: var(--font);
          background: var(--white);
          color: var(--black);
          -webkit-font-smoothing: antialiased;
          overflow-x: hidden;
        }

        /* ── Reveal animations ── */
        .reveal {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity .7s var(--ease), transform .7s var(--ease);
        }
        .reveal.visible { opacity: 1; transform: none; }
        .reveal-delay-1 { transition-delay: .1s; }
        .reveal-delay-2 { transition-delay: .2s; }
        .reveal-delay-3 { transition-delay: .3s; }
        .reveal-delay-4 { transition-delay: .4s; }

        /* ── Nav ── */
        .nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 40px; height: 64px;
          transition: background .3s, border-color .3s;
        }
        .nav.scrolled {
          background: rgba(255,255,255,.92);
          border-bottom: 1px solid var(--gray-1);
          backdrop-filter: blur(12px);
        }
        .nav-logo {
          text-decoration: none;
          display: flex; align-items: center;
        }
        .nav-logo img {
          height: 100px; width: auto; display: block;
        }
        .nav-logo-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: var(--black);
          display: inline-block;
        }
        .nav-links { display: flex; gap: 32px; align-items: center; }
        .nav-links a {
          font-size: 14px; font-weight: 400; color: var(--gray-7);
          text-decoration: none; transition: color .2s;
        }
        .nav-links a:hover { color: var(--black); }
        .btn-nav {
          font-size: 13px; font-weight: 500; color: #ffffff !important;
          background: var(--black); border: none; border-radius: 100px;
          padding: 9px 20px; cursor: pointer;
          text-decoration: none; transition: opacity .2s;
        }
        .btn-nav:hover { opacity: .8; }
        .hamburger {
          display: none; flex-direction: column; gap: 5px;
          background: none; border: none; cursor: pointer; padding: 4px;
        }
        .hamburger span {
          display: block; width: 22px; height: 1.5px;
          background: var(--black); transition: .3s;
        }
        .mobile-menu {
          display: none; position: fixed; inset: 64px 0 0;
          background: var(--white); z-index: 99;
          flex-direction: column; padding: 32px 40px; gap: 24px;
          border-top: 1px solid var(--gray-1);
        }
        .mobile-menu.open { display: flex; }
        .mobile-menu a {
          font-size: 22px; font-weight: 400; color: var(--black);
          text-decoration: none; border-bottom: 1px solid var(--gray-1);
          padding-bottom: 24px;
        }

        /* ── Shared layout ── */
        .section { padding: 120px 40px; }
        .section-sm { padding: 80px 40px; }
        .container { max-width: 1200px; margin: 0 auto; }
        .label {
          display: inline-flex; align-items: center; gap: 8px;
          font-size: 12px; font-weight: 500; letter-spacing: .08em;
          text-transform: uppercase; color: var(--gray-5);
          margin-bottom: 24px;
        }
        .label::before, .label::after {
          content: ''; display: block; width: 16px; height: 1px;
          background: var(--gray-3);
        }
        h2.heading {
          font-size: clamp(32px, 5vw, 52px); font-weight: 500;
          letter-spacing: -.03em; line-height: 1.1;
          color: var(--black);
        }

        /* ── Hero ── */
        .hero {
          min-height: 100vh; display: flex; align-items: center;
          padding: 120px 40px 80px; position: relative;
        }
        .hero-badge {
          display: inline-flex; align-items: center; gap: 8px;
          font-size: 13px; font-weight: 400; color: var(--gray-7);
          border: 1px solid var(--gray-3); border-radius: 100px;
          padding: 6px 14px; margin-bottom: 40px;
        }
        .hero-badge-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #22c55e; flex-shrink: 0;
        }
        .hero h1 {
          font-size: clamp(48px, 8vw, 96px); font-weight: 500;
          letter-spacing: -.04em; line-height: 1.0;
          color: var(--black); margin-bottom: 56px;
        }
        .hero h1 em { font-style: italic; font-weight: 300; color: var(--gray-5); }
        .hero-sub {
          font-size: clamp(16px, 2vw, 18px); font-weight: 400;
          color: var(--gray-7); max-width: 480px;
          line-height: 1.6; margin-bottom: 64px;
          margin-left: auto; margin-right: auto; text-align: center;
        }
        .hero-ctas { display: flex; align-items: center; justify-content: center; gap: 24px; flex-wrap: wrap; }
        .btn-primary {
          display: inline-flex; align-items: center; gap: 8px;
          font-size: 15px; font-weight: 500; color: var(--white);
          background: var(--black); border: none; border-radius: 100px;
          padding: 14px 28px; cursor: pointer; text-decoration: none;
          transition: opacity .2s;
        }
        .btn-primary:hover { opacity: .8; }
        .btn-ghost {
          display: inline-flex; align-items: center; gap: 8px;
          font-size: 15px; font-weight: 400; color: var(--black);
          background: none; border: 1px solid var(--gray-3);
          border-radius: 100px; padding: 13px 28px;
          cursor: pointer; text-decoration: none;
          transition: border-color .2s;
        }
        .btn-ghost:hover { border-color: var(--black); }
        .hero-arrow {
          position: absolute; bottom: 48px; left: 50%;
          transform: translateX(-50%);
          display: flex; flex-direction: column; align-items: center;
          gap: 8px; color: var(--gray-5); font-size: 12px;
          letter-spacing: .08em; text-transform: uppercase;
          animation: bounce 2s infinite;
        }
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(6px); }
        }

        /* ── Marquee (clients) ── */
        .marquee-wrap {
          overflow: hidden;
          border-top: 1px solid var(--gray-1);
          border-bottom: 1px solid var(--gray-1);
          padding: 20px 0;
        }
        .marquee-track {
          display: flex; gap: 64px; align-items: center;
          white-space: nowrap;
          animation: marquee 28s linear infinite;
        }
        .marquee-track:hover { animation-play-state: paused; }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-item {
          font-size: 14px; font-weight: 500; color: var(--gray-3);
          letter-spacing: .04em; text-transform: uppercase; flex-shrink: 0;
          transition: color .2s;
        }
        .marquee-item:hover { color: var(--black); }

        /* ── Portfolio grid ── */
        .portfolio-grid {
          display: grid;
          grid-template-columns: repeat(12, 1fr);
          gap: 16px;
        }
        .project-card {
          position: relative; overflow: hidden; border-radius: 8px;
          cursor: pointer; background: var(--gray-1);
        }
        .project-card:nth-child(1) { grid-column: span 7; }
        .project-card:nth-child(2) { grid-column: span 5; }
        .project-card:nth-child(3) { grid-column: span 5; }
        .project-card:nth-child(4) { grid-column: span 7; }
        .project-card:nth-child(5) { grid-column: span 6; }
        .project-card:nth-child(6) { grid-column: span 6; }
        .project-card img {
          width: 100%; height: 100%; object-fit: cover;
          min-height: 340px;
          display: block;
          transition: transform .6s var(--ease);
        }
        .project-card:hover img { transform: scale(1.04); }
        .project-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,.7) 0%, transparent 50%);
          display: flex; flex-direction: column; justify-content: flex-end;
          padding: 28px;
          opacity: 0; transition: opacity .35s;
        }
        .project-card:hover .project-overlay { opacity: 1; }
        .project-tag {
          font-size: 11px; font-weight: 500; letter-spacing: .08em;
          text-transform: uppercase; color: rgba(255,255,255,.7);
          margin-bottom: 6px;
        }
        .project-title {
          font-size: 20px; font-weight: 500; color: var(--white);
          letter-spacing: -.02em;
        }
        .project-year {
          position: absolute; top: 20px; right: 20px;
          font-size: 12px; color: rgba(255,255,255,.6);
        }

        /* ── Services ── */
        .services-grid {
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 1px; background: var(--gray-1);
          border: 1px solid var(--gray-1); border-radius: 8px;
          overflow: hidden; margin-top: 64px;
        }
        .service-col {
          background: var(--white); padding: 48px 40px;
        }
        .service-num {
          font-size: 12px; font-weight: 400; color: var(--gray-5);
          letter-spacing: .08em; margin-bottom: 32px;
        }
        .service-title {
          font-size: 22px; font-weight: 500; letter-spacing: -.02em;
          margin-bottom: 16px;
        }
        .service-desc {
          font-size: 15px; font-weight: 400; color: var(--gray-7);
          line-height: 1.6; margin-bottom: 32px; text-align: left;
        }
        .service-items { list-style: none; display: flex; flex-direction: column; gap: 10px; }
        .service-items li {
          font-size: 14px; color: var(--gray-7);
          display: flex; align-items: center; gap: 10px;
        }
        .service-items li::before {
          content: ''; display: block; width: 4px; height: 4px;
          border-radius: 50%; background: var(--gray-3); flex-shrink: 0;
        }

        /* ── Process ── */
        .process-bg { background: var(--off); }
        .process-grid {
          display: grid; grid-template-columns: repeat(4, 1fr);
          gap: 48px; margin-top: 64px;
        }
        .step-num {
          font-size: 12px; font-weight: 400; color: var(--gray-5);
          letter-spacing: .08em; margin-bottom: 24px;
        }
        .step-title {
          font-size: 18px; font-weight: 500; letter-spacing: -.02em;
          margin-bottom: 12px;
        }
        .step-desc {
          font-size: 14px; color: var(--gray-7); line-height: 1.6;
        }

        /* ── Pricing ── */
        .pricing-grid {
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 16px; margin-top: 64px;
        }
        .pricing-card {
          border: 1px solid var(--gray-1); border-radius: 8px;
          padding: 40px 36px; position: relative;
          transition: border-color .2s;
          display: flex; flex-direction: column;
        }
        .pricing-card .pricing-items { flex: 1; }
        .pricing-card:hover { border-color: var(--gray-3); }
        .pricing-card.featured {
          background: var(--black); color: var(--white);
          border-color: var(--black);
        }
        .pricing-badge {
          position: absolute; top: -12px; left: 50%; transform: translateX(-50%);
          font-size: 11px; font-weight: 500; letter-spacing: .06em;
          text-transform: uppercase; background: var(--black);
          color: var(--white); padding: 4px 12px; border-radius: 100px;
          white-space: nowrap;
        }
        .pricing-name {
          font-size: 13px; font-weight: 500; letter-spacing: .06em;
          text-transform: uppercase; color: var(--gray-5);
          margin-bottom: 16px;
        }
        .pricing-card.featured .pricing-name { color: rgba(255,255,255,.5); }
        .pricing-price {
          font-size: 36px; font-weight: 500; letter-spacing: -.03em;
          margin-bottom: 12px; line-height: 1.2; min-height: 108px;
          display: flex; align-items: flex-end;
        }
        .pricing-desc {
          font-size: 14px; color: var(--gray-7); margin-bottom: 32px;
          line-height: 1.5; min-height: 44px;
        }
        .pricing-card.featured .pricing-desc { color: rgba(255,255,255,.6); }
        .pricing-items {
          list-style: none; display: flex; flex-direction: column;
          gap: 12px; margin-bottom: 36px;
        }
        .pricing-items li {
          font-size: 14px; display: flex; align-items: flex-start; gap: 10px;
          color: var(--gray-7); text-align: left;
        }
        .pricing-card.featured .pricing-items li { color: rgba(255,255,255,.8); }
        .pricing-items li::before {
          content: '✓'; font-size: 12px; color: var(--black);
          width: 18px; height: 18px; border-radius: 50%;
          background: var(--gray-1); display: flex; align-items: center;
          justify-content: center; flex-shrink: 0; margin-top: 1px;
        }
        .pricing-card.featured .pricing-items li::before {
          background: rgba(255,255,255,.15); color: var(--white);
        }
        .btn-pricing-dark {
          display: block; text-align: center;
          font-size: 14px; font-weight: 500; color: var(--white);
          background: var(--black); border: 1px solid var(--black);
          border-radius: 100px; padding: 12px 24px;
          cursor: pointer; text-decoration: none;
          transition: opacity .2s;
          width: 100%;
        }
        .btn-pricing-dark:hover { opacity: .8; }
        .btn-pricing-light {
          display: block; text-align: center;
          font-size: 14px; font-weight: 500; color: var(--white);
          background: var(--black); border: 1px solid transparent;
          border-radius: 100px; padding: 12px 24px;
          cursor: pointer; text-decoration: none;
          width: 100%;
        }
        .btn-pricing-white {
          display: block; text-align: center;
          font-size: 14px; font-weight: 500; color: var(--black);
          background: var(--white); border: 1px solid rgba(255,255,255,.2);
          border-radius: 100px; padding: 12px 24px;
          cursor: pointer; text-decoration: none;
          transition: opacity .2s; width: 100%;
        }
        .btn-pricing-white:hover { opacity: .85; }

        /* ── Contact ── */
        .contact-bg { background: var(--off); }
        .contact-grid {
          display: grid; grid-template-columns: 1fr 1fr; gap: 80px;
          align-items: start; margin-top: 64px;
        }
        .contact-info { padding-top: 8px; }
        .contact-info h3 {
          font-size: 28px; font-weight: 500; letter-spacing: -.02em;
          margin-bottom: 20px;
        }
        .contact-info p {
          font-size: 16px; color: var(--gray-7); line-height: 1.9;
          margin-bottom: 40px;
        }
        .contact-detail {
          display: flex; flex-direction: column; gap: 16px; margin-bottom: 40px;
        }
        .contact-detail a {
          font-size: 15px; color: var(--gray-7); text-decoration: none;
          display: flex; align-items: center; gap: 12px;
          transition: color .2s;
        }
        .contact-detail a:hover { color: var(--black); }
        .contact-detail-icon {
          width: 36px; height: 36px; border-radius: 50%;
          border: 1px solid var(--gray-1);
          display: flex; align-items: center; justify-content: center;
          font-size: 14px; flex-shrink: 0;
        }
        .socials { display: flex; gap: 12px; }
        .social-btn {
          width: 40px; height: 40px; border-radius: 50%;
          border: 1px solid var(--gray-1); background: none;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; text-decoration: none; color: var(--gray-7);
          font-size: 14px; transition: border-color .2s, color .2s;
        }
        .social-btn:hover { border-color: var(--black); color: var(--black); }
        .contact-form { display: flex; flex-direction: column; gap: 16px; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .form-group { display: flex; flex-direction: column; gap: 6px; }
        .form-group label { font-size: 13px; font-weight: 500; color: var(--gray-7); }
        .form-group input, .form-group textarea, .form-group select {
          font-family: var(--font); font-size: 14px;
          color: var(--black); background: var(--white);
          border: 1px solid var(--gray-1); border-radius: var(--radius);
          padding: 12px 14px; outline: none;
          transition: border-color .2s;
          resize: none;
        }
        .form-group input:focus, .form-group textarea:focus, .form-group select:focus {
          border-color: var(--black);
        }
        .form-group textarea { min-height: 100px; }
        .checkboxes { display: flex; flex-wrap: wrap; gap: 8px; }
        .checkbox-btn {
          font-size: 13px; font-weight: 400; color: var(--gray-7);
          background: var(--white); border: 1px solid var(--gray-1);
          border-radius: 100px; padding: 7px 16px; cursor: pointer;
          transition: all .2s; user-select: none;
        }
        .checkbox-btn:hover { border-color: var(--gray-3); }
        .checkbox-btn.active {
          background: var(--black); color: var(--white);
          border-color: var(--black);
        }
        .btn-submit {
          font-family: var(--font); font-size: 15px; font-weight: 500;
          color: var(--white); background: var(--black);
          border: none; border-radius: 100px; padding: 14px 32px;
          cursor: pointer; align-self: flex-start;
          transition: opacity .2s;
        }
        .btn-submit:hover { opacity: .8; }
        .success-box {
          border: 1px solid var(--gray-1); border-radius: 8px;
          padding: 48px; text-align: center;
          background: var(--white);
        }
        .success-icon {
          width: 48px; height: 48px; border-radius: 50%;
          background: #dcfce7; display: flex; align-items: center;
          justify-content: center; margin: 0 auto 20px; font-size: 20px;
        }
        .success-box h3 { font-size: 20px; font-weight: 500; margin-bottom: 8px; }
        .success-box p { font-size: 15px; color: var(--gray-7); }

        /* ── Footer ── */
        .footer {
          border-top: 1px solid var(--gray-1);
          padding: 40px 40px;
          display: flex; align-items: center; justify-content: space-between;
          flex-wrap: wrap; gap: 20px;
        }
        .footer-logo {
          font-size: 15px; font-weight: 600; color: var(--black);
          text-decoration: none; display: flex; align-items: center; gap: 8px;
        }
        .footer-links { display: flex; gap: 24px; }
        .footer-links a {
          font-size: 13px; color: var(--gray-5); text-decoration: none;
          transition: color .2s;
        }
        .footer-links a:hover { color: var(--black); }
        .footer-copy { font-size: 13px; color: var(--gray-5); }

        /* ── Divider ── */
        .divider { height: 1px; background: var(--gray-1); }

        /* ── Responsive ── */
        @media (max-width: 1024px) {
          .services-grid { grid-template-columns: 1fr; }
          .process-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .nav { padding: 0 20px; }
          .nav-links { display: none; }
          .hamburger { display: flex; }
          .mobile-menu { padding: 32px 20px; }
          .section { padding: 80px 20px; }
          .section-sm { padding: 48px 20px; }
          .hero { padding: 100px 20px 60px; }
          .portfolio-grid { grid-template-columns: 1fr; }
          .project-card:nth-child(n) { grid-column: span 1; }
          .process-grid { grid-template-columns: 1fr 1fr; gap: 32px; }
          .pricing-grid { grid-template-columns: 1fr; }
          .contact-grid { grid-template-columns: 1fr; gap: 48px; }
          .form-row { grid-template-columns: 1fr; }
          .footer { flex-direction: column; align-items: flex-start; padding: 32px 20px; }
        }
        @media (max-width: 480px) {
          .process-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* ── Navigation ── */}
      <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
        <a href="/" className="nav-logo">
          <img src="/logo.svg" alt={SITE.name} />
        </a>

        <div className="nav-links">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => handleNav(e, l.href)}>
              {l.label}
            </a>
          ))}
          <a href="#contact" className="btn-nav" onClick={(e) => handleNav(e, '#contact')}>
            Zarezerwuj termin
          </a>
        </div>

        <button className="hamburger" onClick={() => setMenuOpen((o) => !o)} aria-label="Menu">
          <span style={menuOpen ? { transform: 'rotate(45deg) translate(4px, 4px)' } : {}} />
          <span style={menuOpen ? { opacity: 0 } : {}} />
          <span style={menuOpen ? { transform: 'rotate(-45deg) translate(4px, -4px)' } : {}} />
        </button>
      </nav>

      {/* Mobile menu */}
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        {NAV_LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={(e) => handleNav(e, l.href)}>
            {l.label}
          </a>
        ))}
        <a
          href="#contact"
          className="btn-primary"
          onClick={(e) => handleNav(e, '#contact')}
          style={{ alignSelf: 'flex-start', marginTop: 8 }}
        >
          Zarezerwuj termin
        </a>
      </div>

      {/* ── Hero ── */}
      <section className="hero">
        <div className="container" style={{ width: '100%' }}>
          <div
            data-reveal="hero"
            className={`reveal${isVisible('hero') ? ' visible' : ''}`}
          >
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              {SITE.badge}
            </div>

            <h1>
              {SITE.heroHeadline[0]}
              <br />
              <em>{SITE.heroHeadline[1]}</em>
            </h1>

            <p className="hero-sub">{SITE.heroSub}</p>

            <div className="hero-ctas">
              <a href="#contact" className="btn-primary" onClick={(e) => handleNav(e, '#contact')}>
                {SITE.heroCta}
                <span>→</span>
              </a>
              <a href="#portfolio" className="btn-ghost" onClick={(e) => handleNav(e, '#portfolio')}>
                {SITE.heroCtaSecondary}
              </a>
            </div>
          </div>
        </div>

        <div className="hero-arrow">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 3v10M3 8l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </section>

      {/* ── Clients marquee ── */}
      <div style={{ textAlign: 'center', padding: '40px 40px 16px', borderTop: '1px solid var(--gray-1)' }}>
        <span style={{ fontSize: 36, fontWeight: 600, color: 'var(--black)', letterSpacing: '-.03em' }}>Zaufali nam</span>
      </div>
      <div className="marquee-wrap" style={{ borderTop: 'none' }}>
        <div className="marquee-track">
          {[...CLIENTS, ...CLIENTS].map((c, i) => (
            <span key={i} className="marquee-item">{c}</span>
          ))}
        </div>
      </div>

      {/* ── Portfolio ── */}
      <section className="section" id="portfolio">
        <div className="container">
          <div
            data-reveal="portfolio-head"
            className={`reveal${isVisible('portfolio-head') ? ' visible' : ''}`}
          >
            <span className="label">Wybrane prace</span>
            <h2 className="heading" style={{ marginBottom: 48 }}>
              Projekty, z których<br />jesteśmy dumni.
            </h2>
          </div>

          <div
            data-reveal="portfolio-grid"
            className={`reveal${isVisible('portfolio-grid') ? ' visible' : ''}`}
          >
            <div className="portfolio-grid">
              {PROJECTS.map((p, i) => (
                <div
                  key={i}
                  className="project-card"
                  onClick={() => setActiveProject(p)}
                >
                  <img src={p.img} alt={p.title} loading="lazy" />
                  <div className="project-overlay">
                    <p className="project-tag">{p.tag}</p>
                    <p className="project-title">{p.title}</p>
                  </div>
                  <span className="project-year">{p.year}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="section" id="services" style={{ background: 'var(--off)' }}>
        <div className="container">
          <div
            data-reveal="services-head"
            className={`reveal${isVisible('services-head') ? ' visible' : ''}`}
          >
            <span className="label">Usługi</span>
            <h2 className="heading">
              Co oferujemy?
            </h2>
          </div>

          <div
            data-reveal="services-grid"
            className={`reveal${isVisible('services-grid') ? ' visible' : ''}`}
          >
            <div className="services-grid">
              {SERVICES.map((s, i) => (
                <div key={i} className="service-col">
                  <p className="service-num">{s.num}</p>
                  <h3 className="service-title">{s.title}</h3>
                  <p className="service-desc">{s.desc}</p>
                  <ul className="service-items">
                    {s.items.map((item, j) => (
                      <li key={j}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Process ── */}
      <section className="section" id="process">
        <div className="container">
          <div
            data-reveal="process-head"
            className={`reveal${isVisible('process-head') ? ' visible' : ''}`}
          >
            <span className="label">Jak pracujemy</span>
            <h2 className="heading">
              Prosty proces,<br />pewny efekt.
            </h2>
          </div>

          <div
            data-reveal="process-grid"
            className={`reveal${isVisible('process-grid') ? ' visible' : ''}`}
          >
            <div className="process-grid">
              {STEPS.map((s, i) => (
                <div key={i}>
                  <p className="step-num">{s.num}</p>
                  <div
                    style={{
                      height: 1,
                      background: 'var(--gray-1)',
                      marginBottom: 28,
                    }}
                  />
                  <h4 className="step-title">{s.title}</h4>
                  <p className="step-desc">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section className="section" id="pricing" style={{ background: 'var(--off)' }}>
        <div className="container">
          <div
            data-reveal="pricing-head"
            className={`reveal${isVisible('pricing-head') ? ' visible' : ''}`}
          >
            <span className="label">Cennik</span>
            <h2 className="heading">
              Transparentne ceny,<br />bez niespodzianek.
            </h2>
          </div>

          <div
            data-reveal="pricing-grid"
            className={`reveal${isVisible('pricing-grid') ? ' visible' : ''}`}
          >
            <div className="pricing-grid">
              {PACKAGES.map((pkg, i) => (
                <div key={i} className={`pricing-card${pkg.featured ? ' featured' : ''}`}>
                  {pkg.featured && <span className="pricing-badge">Najpopularniejszy</span>}
                  <p className="pricing-name">{pkg.name}</p>
                  <p className="pricing-price">
                    {pkg.featured
                      ? <>2 100 / 4 875 /<br />6 000 PLN</>
                      : pkg.price}
                  </p>
                  <p className="pricing-desc">{pkg.desc}</p>
                  <ul className="pricing-items">
                    {pkg.items.map((item, j) => (
                      <li key={j}>{item}</li>
                    ))}
                  </ul>
                  {pkg.featured ? (
                    <a href="#contact" className="btn-pricing-white" onClick={(e) => handleNav(e, '#contact')}>
                      {pkg.cta}
                    </a>
                  ) : (
                    <a href="#contact" className="btn-pricing-dark" onClick={(e) => handleNav(e, '#contact')}>
                      {pkg.cta}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section className="section" id="contact">
        <div className="container">
          <div
            data-reveal="contact-head"
            className={`reveal${isVisible('contact-head') ? ' visible' : ''}`}
          >
            <span className="label">Kontakt</span>
            <h2 className="heading">
              Zarezerwuj swój termin.
            </h2>
          </div>

          <div
            data-reveal="contact-body"
            className={`reveal${isVisible('contact-body') ? ' visible' : ''}`}
          >
            <div className="contact-grid">
              {/* Info */}
              <div className="contact-info">
                <h3>Porozmawiajmy<br />o Twoim projekcie.</h3>
                <p>
                  Wypełnij formularz, a odezwiemy się w ciągu 24 godzin. Możemy też umówić się na krótką rozmowę telefoniczną.
                </p>
                <div className="contact-detail">
                  <a href={`mailto:${SITE.email}`}>
                    <span className="contact-detail-icon">✉</span>
                    {SITE.email}
                  </a>
                  <a href={`tel:${SITE.phone}`}>
                    <span className="contact-detail-icon">✆</span>
                    {SITE.phone}
                  </a>
                  <a href="#">
                    <span className="contact-detail-icon">⌖</span>
                    {SITE.location}
                  </a>
                </div>
                <div className="socials">
                  <a href={SITE.instagram} className="social-btn" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <circle cx="12" cy="12" r="5" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </svg>
                  </a>
                  <a href={SITE.linkedin} className="social-btn" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Form */}
              {submitted ? (
                <div className="success-box">
                  <div className="success-icon">✓</div>
                  <h3>Wiadomość wysłana!</h3>
                  <p>Dziękuję za kontakt. Odezwę się w ciągu 24 godzin.</p>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Imię i nazwisko *</label>
                      <input
                        required
                        type="text"
                        placeholder="Jan Kowalski"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>Email *</label>
                      <input
                        required
                        type="email"
                        placeholder="jan@firma.pl"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Nazwa firmy / projektu</label>
                    <input
                      type="text"
                      placeholder="Twoja marka"
                      value={form.project}
                      onChange={(e) => setForm({ ...form, project: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label>Czego potrzebujesz?</label>
                    <div className="checkboxes">
                      {['Sesje produktowe', 'Sesje editorial', 'Sesje lifestyle', 'Inne'].map((s) => (
                        <button
                          type="button"
                          key={s}
                          className={`checkbox-btn${form.services.includes(s) ? ' active' : ''}`}
                          onClick={() => toggleService(s)}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Opowiedz mi o swoim projekcie</label>
                    <textarea
                      placeholder="Kilka słów o tym, czego szukasz..."
                      value={form.desc}
                      onChange={(e) => setForm({ ...form, desc: e.target.value })}
                    />
                  </div>

                  <button type="submit" className="btn-submit">
                    Wyślij zapytanie →
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="footer">
        <a href="/" className="footer-logo">
          <img src="/logo.svg" alt={SITE.name} style={{ height: 80, width: 'auto' }} />
        </a>
        <div className="footer-links">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => handleNav(e, l.href)}>
              {l.label}
            </a>
          ))}
        </div>
        <p className="footer-copy">© {new Date().getFullYear()} {SITE.name}. Wszelkie prawa zastrzeżone.</p>
      </footer>

      {/* ── Project modal ── */}
      {activeProject && (
        <div
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,.85)',
            zIndex: 200, display: 'flex', alignItems: 'center',
            justifyContent: 'center', padding: 24, backdropFilter: 'blur(8px)',
          }}
          onClick={() => setActiveProject(null)}
        >
          <div
            style={{
              background: 'var(--white)', borderRadius: 12,
              overflow: 'hidden', maxWidth: 800, width: '100%',
              maxHeight: '90vh', display: 'flex', flexDirection: 'column',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeProject.img}
              alt={activeProject.title}
              style={{ width: '100%', maxHeight: 440, objectFit: 'cover' }}
            />
            <div style={{ padding: '28px 32px 32px' }}>
              <p style={{ fontSize: 12, fontWeight: 500, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--gray-5)', marginBottom: 8 }}>
                {activeProject.tag} · {activeProject.year}
              </p>
              <h3 style={{ fontSize: 24, fontWeight: 500, letterSpacing: '-.02em', marginBottom: 12 }}>
                {activeProject.title}
              </h3>
              <p style={{ fontSize: 15, color: 'var(--gray-7)', lineHeight: 1.6, marginBottom: 24 }}>
                {activeProject.desc}
              </p>
              <button
                style={{ fontFamily: 'var(--font)', fontSize: 14, color: 'var(--gray-5)', background: 'none', border: '1px solid var(--gray-1)', borderRadius: 100, padding: '8px 18px', cursor: 'pointer' }}
                onClick={() => setActiveProject(null)}
              >
                Zamknij ✕
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

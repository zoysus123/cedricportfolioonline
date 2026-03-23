'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const i18n = {
  en: {
    greeting: "Hey, I'm", heroName: 'Cedric Mangen.',
    statLine1: 'YOUR BUSINESS DESERVES',
    statLine2: 'BETTER THAN A ',
    statAccent: '', statBoring: 'BORING', statEnd: ' WEBSITE.',
    tagline: 'UX/UI designer · Front-end developer',
    seeProjects: 'See my projects', seeReviews: 'Client reviews', getInTouch: 'Get in touch',
  },
  fr: {
    greeting: 'Hey, je suis', heroName: 'Cédric Mangen.',
    statLine1: 'VOTRE ENTREPRISE MÉRITE',
    statLine2: "MIEUX QU'UN ",
    statAccent: 'SITE ', statBoring: 'ENNUYEUX', statEnd: '.',
    tagline: 'UX/UI designer · Développeur front-end',
    seeProjects: 'Voir mes projets', seeReviews: 'Avis clients', getInTouch: 'Me contacter',
  },
  de: {
    greeting: 'Hey, ich bin', heroName: 'Cédric Mangen.',
    statLine1: 'IHR UNTERNEHMEN VERDIENT',
    statLine2: 'MEHR ALS EINE ',
    statAccent: '', statBoring: 'LANGWEILIGE', statEnd: ' WEBSITE.',
    tagline: 'UX/UI-Designer · Frontend-Entwickler',
    seeProjects: 'Meine Projekte', seeReviews: 'Kundenbewertungen', getInTouch: 'Kontakt',
  },
};

type Lang = keyof typeof i18n;

export function HeroSection() {
  const [lang] = useState<Lang>('en');
  const greetRef = useRef<HTMLSpanElement>(null);
  const nameRef = useRef<HTMLAnchorElement>(null);
  const stmtRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const ctasRef = useRef<HTMLDivElement>(null);
  const boringRef = useRef<HTMLSpanElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = i18n[lang];
    let twTimer: ReturnType<typeof setTimeout>;

    const typeElement = (el: HTMLElement, text: string, speed: number, onDone?: () => void) => {
      el.textContent = '';
      let i = 0;
      const tick = () => {
        el.textContent = text.slice(0, ++i);
        if (i < text.length) twTimer = setTimeout(tick, speed);
        else if (onDone) onDone();
      };
      tick();
    };

    const triggerReveal = () => {
      stmtRef.current?.classList.add('animate-in');
      setTimeout(() => taglineRef.current?.classList.add('animate-in'), 180);
      setTimeout(() => ctasRef.current?.classList.add('animate-in'), 320);
      setTimeout(() => boringRef.current?.classList.add('strike'), 520);
    };

    if (greetRef.current && nameRef.current) {
      typeElement(greetRef.current, t.greeting, 42, () => {
        twTimer = setTimeout(() => {
          typeElement(nameRef.current!, t.heroName, 44, triggerReveal);
        }, 80);
      });
    }

    // Parallax on hero
    const onMouseMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth;
      const ny = e.clientY / window.innerHeight;
      if (heroRef.current) {
        heroRef.current.style.transform = `translate(${(nx - 0.5) * 14}px,${(ny - 0.5) * 10}px)`;
      }
    };
    document.addEventListener('mousemove', onMouseMove);

    return () => {
      clearTimeout(twTimer);
      document.removeEventListener('mousemove', onMouseMove);
    };
  }, [lang]);

  const t = i18n[lang];

  return (
    <section style={{
      position: 'relative', width: '100%', height: '100vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 2, overflow: 'hidden',
    }}>
      <div ref={heroRef} style={{
        textAlign: 'center', position: 'relative', zIndex: 2,
        willChange: 'transform', userSelect: 'none',
        width: '100%', maxWidth: '1380px', padding: '0 56px',
      }}>
        {/* Greeting */}
        <div className="hero-intro" style={{
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          gap: '0.4em', fontFamily: "'DM Sans', sans-serif",
          fontSize: 'clamp(1rem, 1.6vw, 1.3rem)', fontWeight: 300, fontStyle: 'italic',
          color: 'var(--text-muted)', letterSpacing: '0.01em', marginBottom: '32px',
        }}>
          <span ref={greetRef}></span>&nbsp;
          <Link href="/about" ref={nameRef} style={{
            fontStyle: 'normal', fontWeight: 500, color: 'var(--text)',
            textDecoration: 'none', borderBottom: '1px solid transparent',
            transition: 'color 0.28s, border-color 0.28s', display: 'inline-block',
          }}></Link>
          <span className="blink-caret" aria-hidden="true" style={{
            display: 'inline-block', width: '2px', height: '0.95em',
            background: 'var(--text-accent)', borderRadius: '1px',
            marginLeft: '2px', verticalAlign: 'middle',
            animation: 'caretBlink 1.1s step-end infinite',
          }}></span>
        </div>

        {/* Statement */}
        <h1 ref={stmtRef} style={{
          fontFamily: "'Syne', sans-serif", fontWeight: 800,
          fontSize: 'clamp(1.6rem, 3vw, 4rem)', lineHeight: 1.05,
          letterSpacing: '-0.02em', textTransform: 'uppercase',
          marginBottom: '42px', opacity: 0,
        }} className="hero-statement">
          <span style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.07em' }}>
            <span style={{ display: 'inline-block' }}>
              <span className="text-outline">{t.statLine1}</span>
            </span>
          </span>
          <span style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.07em' }}>
            <span style={{ display: 'inline-block' }}>
              <span className="text-outline">{t.statLine2}</span>
              <span className="text-fill">{t.statAccent}</span>
              <span ref={boringRef} className="word-boring text-outline">{t.statBoring}</span>
              <span className="text-fill">{t.statEnd}</span>
            </span>
          </span>
        </h1>

        <p ref={taglineRef} className="hero-tagline" style={{
          fontSize: 'clamp(0.65rem, 0.9vw, 0.8rem)', fontWeight: 400,
          color: 'var(--text-muted)', letterSpacing: '0.18em',
          textTransform: 'uppercase', marginBottom: '52px', opacity: 0,
        }}>{t.tagline}</p>

        <div ref={ctasRef} className="hero-ctas" style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: '52px', opacity: 0,
        }}>
          <Link href="/projects" className="cta-link" style={{
            display: 'inline-flex', alignItems: 'center', gap: '7px',
            textDecoration: 'none', fontFamily: "'DM Sans', sans-serif",
            fontSize: 'clamp(0.78rem, 1vw, 0.9rem)', fontWeight: 300,
            letterSpacing: '0.02em', color: 'var(--text-muted)',
            position: 'relative', transition: 'color 0.25s, gap 0.28s',
          }}>
            <span className="cta-arrow" style={{ display: 'inline-block', transition: 'transform 0.26s cubic-bezier(0.22,1,0.36,1)' }}>→</span>
            <span>{t.seeProjects}</span>
          </Link>
          <Link href="/reviews" className="cta-link" style={{
            display: 'inline-flex', alignItems: 'center', gap: '7px',
            textDecoration: 'none', fontFamily: "'DM Sans', sans-serif",
            fontSize: 'clamp(0.78rem, 1vw, 0.9rem)', fontWeight: 300,
            letterSpacing: '0.02em', color: 'var(--text-muted)',
            position: 'relative', transition: 'color 0.25s, gap 0.28s',
          }}>
            <span className="cta-arrow" style={{ display: 'inline-block', transition: 'transform 0.26s cubic-bezier(0.22,1,0.36,1)' }}>→</span>
            <span>{t.seeReviews}</span>
          </Link>
          <Link href="/contact" className="cta-link" style={{
            display: 'inline-flex', alignItems: 'center', gap: '7px',
            textDecoration: 'none', fontFamily: "'DM Sans', sans-serif",
            fontSize: 'clamp(0.78rem, 1vw, 0.9rem)', fontWeight: 300,
            letterSpacing: '0.02em', color: 'var(--text-muted)',
            position: 'relative', transition: 'color 0.25s, gap 0.28s',
          }}>
            <span className="cta-arrow" style={{ display: 'inline-block', transition: 'transform 0.26s cubic-bezier(0.22,1,0.36,1)' }}>→</span>
            <span>{t.getInTouch}</span>
          </Link>
        </div>
      </div>

      <style jsx>{`
        .hero-statement.animate-in { animation: fadeUp 0.45s cubic-bezier(0.22,1,0.36,1) forwards; }
        .hero-tagline.animate-in { animation: fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) forwards; }
        .hero-ctas.animate-in { animation: fadeUp 0.7s 0.15s cubic-bezier(0.22,1,0.36,1) both; }
        .word-boring { position: relative; display: inline-block; }
        .word-boring::after {
          content: ''; position: absolute;
          left: 0; top: 46%;
          width: 0; height: 3px;
          background: var(--text); border-radius: 2px;
        }
        .word-boring.strike::after {
          animation: strikeThru 0.5s cubic-bezier(0.22,1,0.36,1) forwards;
        }
        .cta-link::after {
          content: ''; position: absolute;
          bottom: -4px; left: 0;
          width: 0; height: 1px;
          background: var(--text-accent);
          transition: width 0.32s cubic-bezier(0.22,1,0.36,1);
        }
        .cta-link:hover { color: var(--text); gap: 12px; }
        .cta-link:hover::after { width: 100%; }
        .cta-link:hover .cta-arrow { transform: translateX(5px); }
        a:hover { color: var(--text-accent); border-color: var(--text-accent); }
        @media (max-width: 640px) {
          .hero-ctas { gap: 28px !important; }
        }
      `}</style>
    </section>
  );
}

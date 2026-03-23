'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const defaultAbout = {
  subtitle: "UX/UI Designer · Front-end Developer",
  intro: "I believe great design is the silent language of great business.",
  description: "With years of experience working across industries, I bring both the aesthetic sensitivity of a designer and the technical precision of a developer to every project.\n\nI believe great digital work lives at the intersection of purpose and beauty — where every pixel serves a reason and every interaction feels inevitable.",
  skills: ["UX/UI Design", "Front-end Development", "Brand Identity", "Web Performance", "Interaction Design", "Design Systems", "Prototyping", "CSS Animation"],
  ctaHeading: "Let's build something remarkable.",
  ctaText: "Whether you have a project in mind or just want to say hello — I'd love to hear from you.",
  ctaButtonText: "Get in touch",
  ctaButtonLink: "/contact",
  profileImage: "",
};

export default function AboutPage() {
  const [data, setData] = useState(defaultAbout);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('cm_about') || 'null');
    if (saved) setData({ ...defaultAbout, ...saved });
  }, []);

  useEffect(() => {
    // Scroll reveal
    const sections = document.querySelectorAll('.about-section, .about-cta');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in-view');

          let d = 0;
          e.target.querySelectorAll('.sr-left').forEach((el) => {
            (el as HTMLElement).style.animationDelay = d + 'ms';
            el.classList.add('sr-run');
            d += 60;
          });
          d = Math.max(d, 80);
          e.target.querySelectorAll('.sr-scale').forEach((el) => {
            (el as HTMLElement).style.animationDelay = d + 'ms';
            el.classList.add('sr-run');
            d += 120;
          });
          d = Math.max(d, 100);
          e.target.querySelectorAll('.sr-up').forEach((el) => {
            (el as HTMLElement).style.animationDelay = d + 'ms';
            el.classList.add('sr-run');
            d += 120;
          });
          e.target.querySelectorAll('.sr-item').forEach((el, i) => {
            (el as HTMLElement).style.animationDelay = (80 + i * 45) + 'ms';
            el.classList.add('sr-run');
          });

          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.07 });

    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [data]);

  const paras = (data.description || '').split(/\n\n+/).filter(Boolean);

  return (
    <main className="about-wrap" style={{ position: 'relative', zIndex: 2 }}>
      {/* Hero */}
      <section style={{
        minHeight: 'auto', padding: '90px clamp(28px,6vw,80px) 56px',
        display: 'flex', flexDirection: 'column', justifyContent: 'flex-start',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '12px',
          fontSize: '0.62rem', letterSpacing: '0.22em', textTransform: 'uppercase',
          color: 'var(--text-muted)', animation: 'fadeIn 0.9s 0.05s both', marginBottom: '18px',
        }}>
          <span style={{ display: 'inline-block', width: '32px', height: '1px', background: 'currentColor', flexShrink: 0 }} />
          About Me
        </div>

        <h1 style={{
          fontFamily: "'Syne', sans-serif", fontWeight: 800,
          fontSize: 'clamp(4.5rem, 13vw, 16rem)', lineHeight: 0.85,
          letterSpacing: '-0.03em', textTransform: 'uppercase', marginBottom: '32px',
        }}>
          <span style={{ display: 'block', overflow: 'hidden' }}>
            <span style={{ display: 'inline-block', animation: 'slideUp 1s cubic-bezier(0.22,1,0.36,1) 0.12s both', WebkitTextStroke: '1.5px var(--text)', color: 'transparent' }}>
              CÉDRIC
            </span>
          </span>
          <span style={{ display: 'block', overflow: 'hidden' }}>
            <span style={{ display: 'inline-block', animation: 'slideUp 1s cubic-bezier(0.22,1,0.36,1) 0.26s both', color: 'var(--text)' }}>
              MANGEN
            </span>
          </span>
        </h1>

        <div style={{
          display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '40px',
          borderTop: '1px solid var(--border)', paddingTop: '28px',
          animation: 'fadeIn 0.9s 0.5s both',
        }}>
          <p style={{
            fontSize: 'clamp(0.65rem, 0.95vw, 0.82rem)', letterSpacing: '0.2em',
            textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 400, whiteSpace: 'nowrap',
          }}>{data.subtitle}</p>
        </div>
      </section>

      {/* Who I Am */}
      <section className="about-section" style={{
        padding: 'clamp(72px,9vw,112px) clamp(28px,6vw,80px)',
        borderTop: '1px solid var(--border)',
        opacity: 0, transform: 'translateY(28px)',
        transition: 'opacity 0.75s cubic-bezier(0.22,1,0.36,1), transform 0.75s cubic-bezier(0.22,1,0.36,1)',
      }}>
        <div className="sr-left" style={{
          display: 'inline-flex', alignItems: 'center', gap: '10px',
          fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase',
          color: 'var(--text-muted)', marginBottom: '52px',
        }}>
          <span className="sec-marker-num" style={{ fontWeight: 600 }}>01</span>
          <span>Who I Am</span>
        </div>
        <div style={{
          display: 'grid', gridTemplateColumns: 'minmax(0,5fr) minmax(0,6fr)',
          gap: 'clamp(40px,7vw,100px)', alignItems: 'start',
        }}>
          {/* Photo column */}
          <div className="sr-scale" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {data.profileImage && (
              <div style={{ position: 'relative', padding: '10px' }}>
                <div style={{
                  position: 'relative', borderRadius: '6px', overflow: 'hidden',
                  boxShadow: '0 0 0 1px rgba(139,92,246,0.22), 0 24px 64px rgba(0,0,0,0.45)',
                }}>
                  <img src={data.profileImage} alt="Cédric Mangen" style={{
                    width: '100%', aspectRatio: '3/4', objectFit: 'cover', borderRadius: '6px',
                    filter: 'contrast(1.04) saturate(0.88)',
                  }} />
                </div>
              </div>
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', opacity: 0.4 }}>
              <span style={{ display: 'block', width: '20px', height: '1px', background: 'var(--text-muted)', flexShrink: 0 }} />
              <span style={{ fontSize: '0.58rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                Designer &amp; Developer
              </span>
            </div>
          </div>
          {/* Text column */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="sr-up" style={{ marginBottom: '8px' }}>
              <span style={{
                display: 'block', fontFamily: "'Syne', sans-serif", fontWeight: 800,
                fontSize: '5.5rem', lineHeight: 0.75, opacity: 0.45, marginBottom: '14px',
                userSelect: 'none', pointerEvents: 'none',
                background: 'linear-gradient(135deg, #8B5CF6 0%, #4DA3FF 100%)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>&ldquo;</span>
              <p style={{
                fontFamily: "'Syne', sans-serif", fontWeight: 700,
                fontSize: 'clamp(1.05rem, 1.65vw, 1.5rem)', lineHeight: 1.5, color: 'var(--text)',
              }}>{data.intro}</p>
            </div>
            <div style={{
              width: '100%', height: '1px',
              background: 'linear-gradient(to right, rgba(77,163,255,0.35) 0%, transparent 70%)',
              margin: '28px 0',
            }} />
            <div className="sr-up" style={{
              fontSize: 'clamp(0.88rem, 1vw, 1rem)', lineHeight: 1.85,
              color: 'var(--text-muted)', fontWeight: 300,
            }}>
              {paras.map((p, i) => <p key={i} style={{ marginTop: i > 0 ? '22px' : 0 }}>{p}</p>)}
            </div>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="about-section" style={{
        padding: 'clamp(72px,9vw,112px) clamp(28px,6vw,80px)',
        borderTop: '1px solid var(--border)',
        opacity: 0, transform: 'translateY(28px)',
        transition: 'opacity 0.75s cubic-bezier(0.22,1,0.36,1), transform 0.75s cubic-bezier(0.22,1,0.36,1)',
      }}>
        <div className="sr-left" style={{
          display: 'inline-flex', alignItems: 'center', gap: '10px',
          fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase',
          color: 'var(--text-muted)', marginBottom: '52px',
        }}>
          <span className="sec-marker-num" style={{ fontWeight: 600 }}>02</span>
          <span>Expertise</span>
        </div>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          borderTop: '1px solid var(--border)',
        }}>
          {data.skills.map((skill, i) => (
            <div key={i} className="sr-item" style={{
              padding: '20px 0', borderBottom: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', gap: '14px',
              transition: 'padding-left 0.35s cubic-bezier(0.22,1,0.36,1)',
            }}>
              <span style={{
                fontFamily: "'Syne', sans-serif", fontSize: '0.6rem', fontWeight: 700,
                letterSpacing: '0.14em', color: 'var(--text-accent)', minWidth: '26px', flexShrink: 0,
              }}>{String(i + 1).padStart(2, '0')}</span>
              <span style={{
                fontSize: 'clamp(0.82rem, 1vw, 0.95rem)', fontWeight: 400, color: 'var(--text)',
              }}>{skill}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="about-cta" style={{
        padding: 'clamp(80px,10vw,140px) clamp(28px,6vw,80px)',
        borderTop: '1px solid var(--border)', textAlign: 'center',
        opacity: 0, transform: 'translateY(28px)',
        transition: 'opacity 0.75s cubic-bezier(0.22,1,0.36,1), transform 0.75s cubic-bezier(0.22,1,0.36,1)',
      }}>
        <h2 className="sr-up" style={{
          fontFamily: "'Syne', sans-serif", fontWeight: 800,
          fontSize: 'clamp(2rem, 5.5vw, 6rem)', lineHeight: 1.0,
          letterSpacing: '-0.025em', textTransform: 'uppercase', marginBottom: '28px',
        }}>{data.ctaHeading.toUpperCase()}</h2>
        <p className="sr-up" style={{
          fontSize: 'clamp(0.85rem, 1.05vw, 1rem)', lineHeight: 1.75,
          color: 'var(--text-muted)', fontWeight: 300, maxWidth: '440px',
          margin: '0 auto 44px',
        }}>{data.ctaText}</p>
        <Link href={data.ctaButtonLink || '/contact'} className="cta-btn sr-up">
          <span>{data.ctaButtonText}</span>
          <span className="cta-btn-arrow">→</span>
        </Link>
      </div>

      <style jsx>{`
        .about-section.in-view, .about-cta.in-view {
          opacity: 1 !important; transform: translateY(0) !important;
        }
        @media (max-width: 820px) {
          .about-section > div:nth-child(2) { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </main>
  );
}

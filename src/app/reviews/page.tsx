'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Review {
  reviewerName: string;
  reviewerRole?: string;
  reviewText: string;
  rating?: number;
  projectTitle?: string;
  projectSlug?: string;
}

function getInitials(name: string) {
  return (name || '?').trim().split(/\s+/).map((w) => w[0]).join('').toUpperCase().slice(0, 2);
}

function StarRating({ rating }: { rating: number }) {
  const r = Math.max(1, Math.min(5, rating || 5));
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '3px', flexShrink: 0, marginTop: '2px' }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} style={{ width: '14px', height: '14px', color: i <= r ? '#f0c060' : 'var(--border-hover)' }}
          viewBox="0 0 24 24" fill={i <= r ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={i <= r ? 0 : 1.5}>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [expandedCards, setExpandedCards] = useState<Set<number>>(new Set());

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('cm_reviews') || '[]');
    setReviews(data);
  }, []);

  useEffect(() => {
    // Intersection observer for card reveal
    const cards = document.querySelectorAll('.review-card');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    cards.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, [reviews]);

  const toggleExpand = (idx: number) => {
    setExpandedCards((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  return (
    <>
      <div style={{
        position: 'relative', zIndex: 2, maxWidth: '1300px', margin: '0 auto',
        padding: '130px 40px 80px',
      }}>
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
          marginBottom: '60px', flexWrap: 'wrap', gap: '12px',
        }}>
          <h1 style={{
            fontFamily: "'Syne', sans-serif", fontWeight: 800,
            fontSize: 'clamp(2.8rem, 6vw, 5.5rem)', lineHeight: 0.95,
            letterSpacing: '-0.03em', textTransform: 'uppercase',
          }}>
            <span className="text-outline">CLIENT&nbsp;</span>
            <span className="text-fill">REVIEWS</span>
          </h1>
          <span style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: '0.78rem',
            color: 'var(--text-muted)', letterSpacing: '0.14em', marginBottom: '0.55em',
          }}>
            — {String(reviews.length).padStart(2, '0')}
          </span>
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: '20px',
        }}>
          {reviews.length === 0 ? (
            <div style={{
              gridColumn: '1 / -1', display: 'flex', flexDirection: 'column',
              alignItems: 'center', gap: '16px', padding: '80px 24px', textAlign: 'center',
            }}>
              <div style={{ opacity: 0.2 }}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '1.1rem' }}>No reviews yet</div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 300 }}>
                Client reviews will appear here once they&apos;ve been added.
              </div>
            </div>
          ) : reviews.map((r, i) => (
            <div key={i} className="review-card" style={{
              background: 'var(--card-bg)', border: '1px solid var(--card-border)',
              borderRadius: '18px', padding: '28px 30px',
              display: 'flex', flexDirection: 'column', gap: '20px',
              transition: 'border-color 0.25s, transform 0.28s, box-shadow 0.28s',
              opacity: 0, transform: 'translateY(18px)',
              animationDelay: `${i * 0.06}s`,
            }}>
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div style={{
                    width: '44px', height: '44px', borderRadius: '50%', flexShrink: 0,
                    background: 'linear-gradient(135deg, var(--text-accent), rgba(77,163,255,0.3))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '1rem',
                    color: '#111113', letterSpacing: '0.02em',
                  }}>{getInitials(r.reviewerName)}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '0.96rem', color: 'var(--text)' }}>
                      {r.reviewerName || 'Anonymous'}
                    </div>
                    {r.reviewerRole && (
                      <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 300 }}>{r.reviewerRole}</div>
                    )}
                  </div>
                </div>
                {r.rating && <StarRating rating={r.rating} />}
              </div>

              {/* Text */}
              <p style={{
                fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.72,
                fontWeight: 300, fontStyle: 'italic', position: 'relative', paddingLeft: '16px',
                display: expandedCards.has(i) ? 'block' : '-webkit-box',
                WebkitBoxOrient: 'vertical', overflow: 'hidden',
                WebkitLineClamp: expandedCards.has(i) ? undefined : 5,
              }}>
                <span style={{
                  position: 'absolute', left: 0, top: '-4px',
                  fontSize: '2rem', color: 'var(--text-accent)', opacity: 0.5,
                  fontFamily: "'Syne', sans-serif", fontWeight: 800, lineHeight: 1,
                }}>&ldquo;</span>
                {r.reviewText}
              </p>

              {/* Footer */}
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                paddingTop: '16px', borderTop: '1px solid var(--border)', gap: '12px', flexWrap: 'wrap',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{
                    width: '8px', height: '8px', borderRadius: '50%', flexShrink: 0,
                    background: 'var(--text-accent)', opacity: 0.6,
                  }} />
                  <span style={{
                    fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 400,
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '180px',
                  }}>{r.projectTitle || 'Untitled Project'}</span>
                </div>
                {r.projectSlug && (
                  <Link href={`/project?p=${encodeURIComponent(r.projectSlug)}`} style={{
                    display: 'inline-flex', alignItems: 'center', gap: '7px',
                    fontSize: '0.76rem', fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 400, letterSpacing: '0.04em',
                    color: 'var(--text-accent)', textDecoration: 'none',
                    border: '1px solid var(--border)', borderRadius: '100px',
                    padding: '6px 14px', whiteSpace: 'nowrap',
                    transition: 'border-color 0.2s, background 0.2s',
                  }}>
                    View Project
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M7 17L17 7M17 7H7M17 7v10" />
                    </svg>
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <section style={{
        position: 'relative', zIndex: 2, textAlign: 'center',
        padding: '100px 40px 80px', overflow: 'hidden',
      }}>
        <span style={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
          fontFamily: "'Syne', sans-serif", fontWeight: 800,
          fontSize: 'clamp(6rem, 18vw, 20rem)', textTransform: 'uppercase',
          letterSpacing: '-0.04em', color: 'var(--text)', opacity: 0.03,
          pointerEvents: 'none', whiteSpace: 'nowrap',
        }} aria-hidden="true">WORK.</span>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px', marginBottom: '22px' }}>
          <span style={{ display: 'block', width: '32px', height: '1px', background: 'var(--text-accent)' }} />
          <span className="cta-eyebrow-text" style={{ fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--text-accent)' }}>Start a collaboration</span>
          <span style={{ display: 'block', width: '32px', height: '1px', background: 'var(--text-accent)' }} />
        </div>
        <h2 style={{
          fontFamily: "'Syne', sans-serif", fontWeight: 800,
          fontSize: 'clamp(2rem, 4.5vw, 4rem)', lineHeight: 1,
          letterSpacing: '-0.025em', textTransform: 'uppercase', marginBottom: '18px',
        }}>
          <span className="text-outline">Let&apos;s build</span>&nbsp;<span className="text-fill">something.</span>
        </h2>
        <p style={{
          fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 300,
          maxWidth: '440px', margin: '0 auto 36px', lineHeight: 1.7,
        }}>Every great project starts with a conversation. If you have an idea, I&apos;d love to hear it.</p>
        <Link href="/contact" style={{
          display: 'inline-flex', alignItems: 'center', gap: '9px',
          background: 'var(--text-accent)', color: '#111113',
          fontFamily: "'DM Sans', sans-serif", fontSize: '0.86rem', fontWeight: 500,
          letterSpacing: '0.04em', textDecoration: 'none',
          border: 'none', borderRadius: '100px', padding: '14px 30px',
          transition: 'opacity 0.2s, transform 0.2s',
        }}>
          <span>Get in Touch</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M17 7H7M17 7v10" /></svg>
        </Link>
      </section>

      <footer style={{ textAlign: 'center', padding: '28px 40px' }}>
        <span className="footer-copy">© 2025 Cédric Mangen</span>
      </footer>
    </>
  );
}

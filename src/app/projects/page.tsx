'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Project {
  slug: string;
  title: string;
  description: string;
  thumbnail: string;
  tags: string[];
  url?: string;
  date?: string;
  images?: string[];
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('cm_projects') || '[]');
    setProjects(data);
  }, []);

  useEffect(() => {
    const cards = document.querySelectorAll('.project-card');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).style.opacity = '1';
          (entry.target as HTMLElement).style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    cards.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, [projects]);

  return (
    <>
      <div style={{
        position: 'relative', zIndex: 2, maxWidth: '1400px', margin: '0 auto',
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
            <span className="text-outline">MY&nbsp;</span>
            <span className="text-fill">PROJECTS</span>
          </h1>
          <span style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: '0.78rem',
            color: 'var(--text-muted)', letterSpacing: '0.14em', marginBottom: '0.55em',
          }}>
            — {String(projects.length).padStart(2, '0')}
          </span>
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
          gap: '24px',
        }}>
          {projects.length === 0 ? (
            <div style={{
              gridColumn: '1 / -1', display: 'flex', flexDirection: 'column',
              alignItems: 'center', gap: '16px', padding: '80px 24px', textAlign: 'center',
            }}>
              <div style={{ opacity: 0.2 }}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M3 9h18M9 21V9" />
                </svg>
              </div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '1.1rem' }}>No projects yet</div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 300 }}>
                Projects will appear here once they&apos;ve been added via the admin panel.
              </div>
            </div>
          ) : projects.map((project, i) => (
            <Link
              key={project.slug || i}
              href={`/project?p=${encodeURIComponent(project.slug)}`}
              className="project-card"
              style={{
                textDecoration: 'none', color: 'inherit',
                background: 'var(--card-bg)', border: '1px solid var(--card-border)',
                borderRadius: '18px', overflow: 'hidden',
                transition: 'border-color 0.25s, transform 0.28s, box-shadow 0.28s',
                opacity: 0, transform: 'translateY(18px)',
                transitionDelay: `${i * 0.06}s`,
              }}
            >
              {/* Thumbnail */}
              {project.thumbnail && (
                <div style={{
                  width: '100%', aspectRatio: '16/10', overflow: 'hidden',
                  background: 'rgba(255,255,255,0.03)',
                }}>
                  <img src={project.thumbnail} alt={project.title} style={{
                    width: '100%', height: '100%', objectFit: 'cover',
                    transition: 'transform 0.4s ease',
                  }} />
                </div>
              )}
              {/* Content */}
              <div style={{ padding: '24px 28px 28px' }}>
                <h3 style={{
                  fontFamily: "'Syne', sans-serif", fontWeight: 700,
                  fontSize: '1.15rem', marginBottom: '10px', color: 'var(--text)',
                }}>{project.title}</h3>
                <p style={{
                  fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 300,
                  lineHeight: 1.65, marginBottom: '18px',
                  display: '-webkit-box', WebkitBoxOrient: 'vertical',
                  overflow: 'hidden', WebkitLineClamp: 3,
                }}>{project.description}</p>
                {project.tags && project.tags.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {project.tags.map((tag, ti) => (
                      <span key={ti} style={{
                        fontSize: '0.68rem', letterSpacing: '0.08em',
                        color: 'var(--text-accent)', border: '1px solid var(--border)',
                        borderRadius: '100px', padding: '4px 12px',
                        textTransform: 'uppercase',
                      }}>{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* CTA */}
      <section style={{
        position: 'relative', zIndex: 2, textAlign: 'center',
        padding: '100px 40px 80px', overflow: 'hidden',
      }}>
        <h2 style={{
          fontFamily: "'Syne', sans-serif", fontWeight: 800,
          fontSize: 'clamp(2rem, 4.5vw, 4rem)', lineHeight: 1,
          letterSpacing: '-0.025em', textTransform: 'uppercase', marginBottom: '18px',
        }}>
          <span className="text-outline">Have an idea?</span>&nbsp;<span className="text-fill">Let&apos;s talk.</span>
        </h2>
        <p style={{
          fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 300,
          maxWidth: '440px', margin: '0 auto 36px', lineHeight: 1.7,
        }}>I&apos;m always open to new projects and collaborations.</p>
        <Link href="/contact" className="cta-btn">
          <span>Get in Touch</span>
          <span className="cta-btn-arrow">→</span>
        </Link>
      </section>

      <footer style={{ textAlign: 'center', padding: '28px 40px' }}>
        <span className="footer-copy">© 2025 Cédric Mangen</span>
      </footer>
    </>
  );
}

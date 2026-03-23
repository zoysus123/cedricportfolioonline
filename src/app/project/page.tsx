'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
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
  longDescription?: string;
}

function ProjectContent() {
  const searchParams = useSearchParams();
  const slug = searchParams.get('p') || '';
  const [project, setProject] = useState<Project | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const projects: Project[] = JSON.parse(localStorage.getItem('cm_projects') || '[]');
    const found = projects.find((p) => p.slug === slug);
    if (found) setProject(found);
    else setNotFound(true);
  }, [slug]);

  if (notFound) {
    return (
      <div style={{
        position: 'relative', zIndex: 2, minHeight: '100vh',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        padding: '120px 40px',
      }}>
        <h1 style={{
          fontFamily: "'Syne', sans-serif", fontWeight: 800,
          fontSize: 'clamp(2rem, 4vw, 3.5rem)', marginBottom: '16px',
        }}>Project not found</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>
          The project you&apos;re looking for doesn&apos;t exist or has been removed.
        </p>
        <Link href="/projects" className="cta-btn">
          <span>← Back to projects</span>
        </Link>
      </div>
    );
  }

  if (!project) {
    return (
      <div style={{
        position: 'relative', zIndex: 2, minHeight: '100vh',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <span style={{ color: 'var(--text-muted)' }}>Loading...</span>
      </div>
    );
  }

  return (
    <>
      <div style={{
        position: 'relative', zIndex: 2, maxWidth: '1100px', margin: '0 auto',
        padding: '130px 40px 80px',
      }}>
        {/* Back link */}
        <Link href="/projects" style={{
          display: 'inline-flex', alignItems: 'center', gap: '6px',
          fontSize: '0.78rem', color: 'var(--text-muted)', textDecoration: 'none',
          letterSpacing: '0.08em', marginBottom: '40px',
          transition: 'color 0.25s',
        }}>← Back to projects</Link>

        {/* Title */}
        <h1 style={{
          fontFamily: "'Syne', sans-serif", fontWeight: 800,
          fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', lineHeight: 0.95,
          letterSpacing: '-0.03em', textTransform: 'uppercase', marginBottom: '24px',
        }}>{project.title}</h1>

        {/* Tags */}
        {project.tags && project.tags.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '40px' }}>
            {project.tags.map((tag, i) => (
              <span key={i} style={{
                fontSize: '0.72rem', letterSpacing: '0.1em',
                color: 'var(--text-accent)', border: '1px solid var(--border)',
                borderRadius: '100px', padding: '6px 16px', textTransform: 'uppercase',
              }}>{tag}</span>
            ))}
          </div>
        )}

        {/* Hero image */}
        {project.thumbnail && (
          <div style={{
            width: '100%', borderRadius: '16px', overflow: 'hidden',
            marginBottom: '48px', border: '1px solid var(--card-border)',
          }}>
            <img src={project.thumbnail} alt={project.title} style={{
              width: '100%', height: 'auto', display: 'block',
            }} />
          </div>
        )}

        {/* Description */}
        <div style={{
          fontSize: 'clamp(0.92rem, 1.05vw, 1.05rem)', lineHeight: 1.85,
          color: 'var(--text-muted)', fontWeight: 300, maxWidth: '800px',
        }}>
          {(project.longDescription || project.description || '').split(/\n\n+/).map((p, i) => (
            <p key={i} style={{ marginTop: i > 0 ? '22px' : 0 }}>{p}</p>
          ))}
        </div>

        {/* Gallery */}
        {project.images && project.images.length > 0 && (
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '16px', marginTop: '48px',
          }}>
            {project.images.map((img, i) => (
              <div key={i} style={{
                borderRadius: '12px', overflow: 'hidden',
                border: '1px solid var(--card-border)',
              }}>
                <img src={img} alt={`${project.title} ${i + 1}`} style={{
                  width: '100%', height: 'auto', display: 'block',
                }} />
              </div>
            ))}
          </div>
        )}

        {/* External link */}
        {project.url && (
          <div style={{ marginTop: '48px' }}>
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="cta-btn">
              <span>Visit project</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </a>
          </div>
        )}
      </div>

      <footer style={{ textAlign: 'center', padding: '28px 40px' }}>
        <span className="footer-copy">© 2025 Cédric Mangen</span>
      </footer>
    </>
  );
}

export default function ProjectPage() {
  return (
    <Suspense fallback={<div style={{ position: 'relative', zIndex: 2, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ color: 'var(--text-muted)' }}>Loading...</span></div>}>
      <ProjectContent />
    </Suspense>
  );
}

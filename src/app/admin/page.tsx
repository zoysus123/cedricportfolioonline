'use client';

import { useEffect, useState } from 'react';

// ── Types ──
interface Project {
  slug: string; title: string; description: string; longDescription?: string;
  thumbnail: string; tags: string[]; url?: string; date?: string; images?: string[];
}
interface Review {
  reviewerName: string; reviewerRole?: string; reviewText: string;
  rating?: number; projectTitle?: string; projectSlug?: string;
}
interface AboutData {
  subtitle: string; intro: string; description: string; skills: string[];
  ctaHeading: string; ctaText: string; ctaButtonText: string;
  ctaButtonLink: string; profileImage: string;
}
interface Message {
  id: number; name: string; email: string; subject: string;
  message: string; date: string; read: boolean;
}

const TABS = ['Projects', 'Reviews', 'About', 'Messages'] as const;
type Tab = typeof TABS[number];

const defaultAbout: AboutData = {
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

// ── Styles ──
const styles = {
  wrap: { position: 'relative' as const, zIndex: 2, maxWidth: '1100px', margin: '0 auto', padding: '120px 40px 80px' },
  title: { fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 'clamp(2rem, 4vw, 3.5rem)', marginBottom: '40px', textTransform: 'uppercase' as const },
  tabs: { display: 'flex', gap: '4px', marginBottom: '40px', borderBottom: '1px solid var(--border)', paddingBottom: '0' },
  tab: (active: boolean) => ({
    background: 'none', border: 'none', borderBottom: active ? '2px solid var(--text-accent)' : '2px solid transparent',
    color: active ? 'var(--text)' : 'var(--text-muted)', fontFamily: "'DM Sans', sans-serif",
    fontSize: '0.85rem', padding: '12px 20px', cursor: 'pointer', letterSpacing: '0.06em',
    transition: 'color 0.2s, border-color 0.2s',
  }),
  card: { background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '14px', padding: '24px', marginBottom: '16px' },
  label: { display: 'block', fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase' as const, color: 'var(--text-muted)', marginBottom: '6px', marginTop: '14px' },
  input: { width: '100%', background: 'var(--input-bg)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--text)', fontFamily: "'DM Sans', sans-serif", fontSize: '0.88rem', padding: '10px 14px', outline: 'none' },
  textarea: { width: '100%', background: 'var(--input-bg)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--text)', fontFamily: "'DM Sans', sans-serif", fontSize: '0.88rem', padding: '10px 14px', outline: 'none', resize: 'vertical' as const, minHeight: '80px' },
  btnPrimary: { background: 'var(--text-accent)', color: '#111113', border: 'none', borderRadius: '100px', fontFamily: "'DM Sans', sans-serif", fontSize: '0.82rem', fontWeight: 500, padding: '10px 24px', cursor: 'pointer', transition: 'opacity 0.2s' },
  btnDanger: { background: '#e05545', color: '#fff', border: 'none', borderRadius: '100px', fontFamily: "'DM Sans', sans-serif", fontSize: '0.78rem', fontWeight: 500, padding: '8px 18px', cursor: 'pointer' },
  btnGhost: { background: 'none', color: 'var(--text-muted)', border: '1px solid var(--border)', borderRadius: '100px', fontFamily: "'DM Sans', sans-serif", fontSize: '0.78rem', padding: '8px 18px', cursor: 'pointer', transition: 'color 0.2s, border-color 0.2s' },
  row: { display: 'flex', gap: '12px', alignItems: 'center', marginTop: '16px' },
};

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState('');
  const [tab, setTab] = useState<Tab>('Projects');

  // Data
  const [projects, setProjects] = useState<Project[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [about, setAbout] = useState<AboutData>(defaultAbout);
  const [messages, setMessages] = useState<Message[]>([]);

  // Editing
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [editingReview, setEditingReview] = useState<Review | null>(null);
  const [editIdx, setEditIdx] = useState<number>(-1);

  useEffect(() => {
    if (localStorage.getItem('cm_admin_auth') === 'true') setAuthed(true);
  }, []);

  useEffect(() => {
    if (authed) {
      setProjects(JSON.parse(localStorage.getItem('cm_projects') || '[]'));
      setReviews(JSON.parse(localStorage.getItem('cm_reviews') || '[]'));
      setAbout({ ...defaultAbout, ...JSON.parse(localStorage.getItem('cm_about') || 'null') });
      setMessages(JSON.parse(localStorage.getItem('cm_messages') || '[]'));
    }
  }, [authed]);

  const login = () => {
    // Simple password check - in production use env var via API
    if (password === 'admin123' || password === (typeof window !== 'undefined' ? (window as any).__ADMIN_PW : '')) {
      localStorage.setItem('cm_admin_auth', 'true');
      setAuthed(true);
    } else {
      alert('Wrong password');
    }
  };

  const saveProjects = (p: Project[]) => { setProjects(p); localStorage.setItem('cm_projects', JSON.stringify(p)); };
  const saveReviews = (r: Review[]) => { setReviews(r); localStorage.setItem('cm_reviews', JSON.stringify(r)); };
  const saveAbout = (a: AboutData) => { setAbout(a); localStorage.setItem('cm_about', JSON.stringify(a)); };

  // ── Login Screen ──
  if (!authed) {
    return (
      <div style={{ ...styles.wrap, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <div style={{ ...styles.card, maxWidth: '400px', width: '100%', textAlign: 'center' }}>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '1.5rem', marginBottom: '24px' }}>Admin Login</h2>
          <input
            type="password" placeholder="Password" value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && login()}
            style={{ ...styles.input, marginBottom: '16px', textAlign: 'center' }}
          />
          <button onClick={login} style={styles.btnPrimary}>Enter</button>
        </div>
      </div>
    );
  }

  // ── Project Form ──
  const ProjectForm = () => {
    const [p, setP] = useState<Project>(editingProject || { slug: '', title: '', description: '', thumbnail: '', tags: [] });
    const [tagsStr, setTagsStr] = useState((editingProject?.tags || []).join(', '));
    const [imagesStr, setImagesStr] = useState((editingProject?.images || []).join('\n'));

    const save = () => {
      const proj = { ...p, tags: tagsStr.split(',').map(s => s.trim()).filter(Boolean), images: imagesStr.split('\n').map(s => s.trim()).filter(Boolean) };
      if (!proj.slug) proj.slug = proj.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
      const list = [...projects];
      if (editIdx >= 0) list[editIdx] = proj;
      else list.push(proj);
      saveProjects(list);
      setEditingProject(null);
      setEditIdx(-1);
    };

    return (
      <div style={styles.card}>
        <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, marginBottom: '8px' }}>
          {editIdx >= 0 ? 'Edit Project' : 'New Project'}
        </h3>
        <label style={styles.label}>Title</label>
        <input style={styles.input} value={p.title} onChange={e => setP({ ...p, title: e.target.value })} />
        <label style={styles.label}>Slug</label>
        <input style={styles.input} value={p.slug} onChange={e => setP({ ...p, slug: e.target.value })} placeholder="auto-generated if empty" />
        <label style={styles.label}>Short Description</label>
        <textarea style={styles.textarea} value={p.description} onChange={e => setP({ ...p, description: e.target.value })} />
        <label style={styles.label}>Long Description</label>
        <textarea style={{ ...styles.textarea, minHeight: '120px' }} value={p.longDescription || ''} onChange={e => setP({ ...p, longDescription: e.target.value })} />
        <label style={styles.label}>Thumbnail URL</label>
        <input style={styles.input} value={p.thumbnail} onChange={e => setP({ ...p, thumbnail: e.target.value })} />
        <label style={styles.label}>Tags (comma separated)</label>
        <input style={styles.input} value={tagsStr} onChange={e => setTagsStr(e.target.value)} />
        <label style={styles.label}>External URL</label>
        <input style={styles.input} value={p.url || ''} onChange={e => setP({ ...p, url: e.target.value })} />
        <label style={styles.label}>Gallery Images (one URL per line)</label>
        <textarea style={styles.textarea} value={imagesStr} onChange={e => setImagesStr(e.target.value)} />
        <div style={styles.row}>
          <button onClick={save} style={styles.btnPrimary}>Save</button>
          <button onClick={() => { setEditingProject(null); setEditIdx(-1); }} style={styles.btnGhost}>Cancel</button>
        </div>
      </div>
    );
  };

  // ── Review Form ──
  const ReviewForm = () => {
    const [r, setR] = useState<Review>(editingReview || { reviewerName: '', reviewText: '', rating: 5, projectTitle: '', projectSlug: '' });

    const save = () => {
      const list = [...reviews];
      if (editIdx >= 0) list[editIdx] = r;
      else list.push(r);
      saveReviews(list);
      setEditingReview(null);
      setEditIdx(-1);
    };

    return (
      <div style={styles.card}>
        <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, marginBottom: '8px' }}>
          {editIdx >= 0 ? 'Edit Review' : 'New Review'}
        </h3>
        <label style={styles.label}>Reviewer Name</label>
        <input style={styles.input} value={r.reviewerName} onChange={e => setR({ ...r, reviewerName: e.target.value })} />
        <label style={styles.label}>Reviewer Role</label>
        <input style={styles.input} value={r.reviewerRole || ''} onChange={e => setR({ ...r, reviewerRole: e.target.value })} />
        <label style={styles.label}>Review Text</label>
        <textarea style={{ ...styles.textarea, minHeight: '100px' }} value={r.reviewText} onChange={e => setR({ ...r, reviewText: e.target.value })} />
        <label style={styles.label}>Rating (1-5)</label>
        <input style={styles.input} type="number" min={1} max={5} value={r.rating || 5} onChange={e => setR({ ...r, rating: parseInt(e.target.value) })} />
        <label style={styles.label}>Project Title</label>
        <input style={styles.input} value={r.projectTitle || ''} onChange={e => setR({ ...r, projectTitle: e.target.value })} />
        <label style={styles.label}>Project Slug</label>
        <input style={styles.input} value={r.projectSlug || ''} onChange={e => setR({ ...r, projectSlug: e.target.value })} />
        <div style={styles.row}>
          <button onClick={save} style={styles.btnPrimary}>Save</button>
          <button onClick={() => { setEditingReview(null); setEditIdx(-1); }} style={styles.btnGhost}>Cancel</button>
        </div>
      </div>
    );
  };

  return (
    <div style={styles.wrap}>
      <h1 style={styles.title}>Admin Panel</h1>

      {/* Tabs */}
      <div style={styles.tabs}>
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)} style={styles.tab(tab === t)}>{t}</button>
        ))}
      </div>

      {/* Projects Tab */}
      {tab === 'Projects' && (
        <div>
          {editingProject !== null ? <ProjectForm /> : (
            <>
              <button onClick={() => { setEditingProject({ slug: '', title: '', description: '', thumbnail: '', tags: [] }); setEditIdx(-1); }} style={{ ...styles.btnPrimary, marginBottom: '24px' }}>
                + Add Project
              </button>
              {projects.map((p, i) => (
                <div key={i} style={{ ...styles.card, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong style={{ fontFamily: "'Syne', sans-serif" }}>{p.title}</strong>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '4px' }}>{p.slug}</div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button onClick={() => { setEditingProject(p); setEditIdx(i); }} style={styles.btnGhost}>Edit</button>
                    <button onClick={() => { const list = projects.filter((_, idx) => idx !== i); saveProjects(list); }} style={styles.btnDanger}>Delete</button>
                  </div>
                </div>
              ))}
              {projects.length === 0 && <p style={{ color: 'var(--text-muted)' }}>No projects yet.</p>}
            </>
          )}
        </div>
      )}

      {/* Reviews Tab */}
      {tab === 'Reviews' && (
        <div>
          {editingReview !== null ? <ReviewForm /> : (
            <>
              <button onClick={() => { setEditingReview({ reviewerName: '', reviewText: '', rating: 5 }); setEditIdx(-1); }} style={{ ...styles.btnPrimary, marginBottom: '24px' }}>
                + Add Review
              </button>
              {reviews.map((r, i) => (
                <div key={i} style={{ ...styles.card, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong style={{ fontFamily: "'Syne', sans-serif" }}>{r.reviewerName || 'Anonymous'}</strong>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                      {(r.reviewText || '').slice(0, 80)}...
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button onClick={() => { setEditingReview(r); setEditIdx(i); }} style={styles.btnGhost}>Edit</button>
                    <button onClick={() => { const list = reviews.filter((_, idx) => idx !== i); saveReviews(list); }} style={styles.btnDanger}>Delete</button>
                  </div>
                </div>
              ))}
              {reviews.length === 0 && <p style={{ color: 'var(--text-muted)' }}>No reviews yet.</p>}
            </>
          )}
        </div>
      )}

      {/* About Tab */}
      {tab === 'About' && (
        <div style={styles.card}>
          <label style={styles.label}>Subtitle / Role</label>
          <input style={styles.input} value={about.subtitle} onChange={e => setAbout({ ...about, subtitle: e.target.value })} />
          <label style={styles.label}>Intro / Pull Quote</label>
          <textarea style={styles.textarea} value={about.intro} onChange={e => setAbout({ ...about, intro: e.target.value })} />
          <label style={styles.label}>Description</label>
          <textarea style={{ ...styles.textarea, minHeight: '120px' }} value={about.description} onChange={e => setAbout({ ...about, description: e.target.value })} />
          <label style={styles.label}>Skills (comma separated)</label>
          <input style={styles.input} value={about.skills.join(', ')} onChange={e => setAbout({ ...about, skills: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })} />
          <label style={styles.label}>Profile Image URL</label>
          <input style={styles.input} value={about.profileImage} onChange={e => setAbout({ ...about, profileImage: e.target.value })} />
          <label style={styles.label}>CTA Heading</label>
          <input style={styles.input} value={about.ctaHeading} onChange={e => setAbout({ ...about, ctaHeading: e.target.value })} />
          <label style={styles.label}>CTA Text</label>
          <textarea style={styles.textarea} value={about.ctaText} onChange={e => setAbout({ ...about, ctaText: e.target.value })} />
          <label style={styles.label}>CTA Button Text</label>
          <input style={styles.input} value={about.ctaButtonText} onChange={e => setAbout({ ...about, ctaButtonText: e.target.value })} />
          <div style={{ ...styles.row, marginTop: '20px' }}>
            <button onClick={() => saveAbout(about)} style={styles.btnPrimary}>Save About</button>
          </div>
        </div>
      )}

      {/* Messages Tab */}
      {tab === 'Messages' && (
        <div>
          {messages.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>No messages yet.</p>
          ) : messages.map((m) => (
            <div key={m.id} style={{ ...styles.card, opacity: m.read ? 0.6 : 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <strong style={{ fontFamily: "'Syne', sans-serif" }}>{m.name}</strong>
                <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                  {new Date(m.date).toLocaleDateString()}
                </span>
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-accent)', marginBottom: '4px' }}>{m.email}</div>
              {m.subject && <div style={{ fontSize: '0.84rem', fontWeight: 500, marginBottom: '8px' }}>{m.subject}</div>}
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.65, fontWeight: 300 }}>{m.message}</p>
              {!m.read && (
                <button onClick={() => {
                  const updated = messages.map(msg => msg.id === m.id ? { ...msg, read: true } : msg);
                  setMessages(updated);
                  localStorage.setItem('cm_messages', JSON.stringify(updated));
                }} style={{ ...styles.btnGhost, marginTop: '12px', fontSize: '0.74rem' }}>
                  Mark as read
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Logout */}
      <div style={{ marginTop: '60px', textAlign: 'center' }}>
        <button onClick={() => { localStorage.removeItem('cm_admin_auth'); setAuthed(false); }} style={styles.btnGhost}>
          Logout
        </button>
      </div>
    </div>
  );
}

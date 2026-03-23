'use client';

import { useState } from 'react';
import Link from 'next/link';
import { submitContactMessage } from '@/app/actions';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [emailError, setEmailError] = useState(false);

  const isValidEmail = (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const email = (formData.get('email') as string || '').trim();

    if (!isValidEmail(email)) {
      setEmailError(true);
      return;
    }

    // Save to localStorage (fallback)
    const name = (formData.get('name') as string || '').trim();
    const subject = (formData.get('subject') as string || '').trim();
    const message = (formData.get('message') as string || '').trim();

    const messages = JSON.parse(localStorage.getItem('cm_messages') || '[]');
    messages.unshift({
      id: Date.now(),
      name, email, subject, message,
      date: new Date().toISOString(),
      read: false,
    });
    localStorage.setItem('cm_messages', JSON.stringify(messages));

    // Also save to Neon database
    try {
      await submitContactMessage(formData);
    } catch {
      // Database might not be set up yet, localStorage is the fallback
    }

    setSubmitted(true);
  };

  return (
    <>
      <div style={{
        position: 'relative', zIndex: 2, minHeight: '100vh',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '120px 40px 80px',
      }}>
        <div style={{
          width: '100%', maxWidth: '680px',
          animation: 'fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) both',
        }}>
          <h1 style={{
            fontFamily: "'Syne', sans-serif", fontWeight: 800,
            fontSize: 'clamp(3rem, 6vw, 5.5rem)', lineHeight: 0.95,
            textTransform: 'uppercase', letterSpacing: '-0.02em', marginBottom: '20px',
          }}>
            <span className="text-outline">GET&nbsp;</span><br />
            <span className="text-fill">IN TOUCH</span>
          </h1>
          <p style={{
            fontSize: '0.9rem', fontWeight: 300, color: 'var(--text-muted)',
            lineHeight: 1.65, marginBottom: '54px', letterSpacing: '0.01em',
            paddingBottom: '40px', borderBottom: '1px solid var(--border)',
          }}>
            Have a project in mind, a question, or just want to say hello?<br />
            Fill in the form below and I&apos;ll get back to you.
          </p>

          {!submitted ? (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Name</label>
                  <input name="name" type="text" placeholder="Your name" required style={{
                    background: 'var(--input-bg)', border: '1px solid var(--border)',
                    borderRadius: '10px', color: 'var(--text)',
                    fontFamily: "'DM Sans', sans-serif", fontSize: '0.9rem', fontWeight: 300,
                    padding: '14px 18px', outline: 'none',
                  }} />
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Email</label>
                  <input name="email" type="email" placeholder="your@email.com" required
                    onBlur={(e) => {
                      if (e.target.value.trim() && !isValidEmail(e.target.value.trim())) setEmailError(true);
                      else setEmailError(false);
                    }}
                    style={{
                      background: 'var(--input-bg)',
                      border: `1px solid ${emailError ? '#e05545' : 'var(--border)'}`,
                      borderRadius: '10px', color: 'var(--text)',
                      fontFamily: "'DM Sans', sans-serif", fontSize: '0.9rem', fontWeight: 300,
                      padding: '14px 18px', outline: 'none',
                    }}
                  />
                  {emailError && (
                    <span style={{ fontSize: '0.76rem', color: '#e05545', fontWeight: 300 }}>
                      Please enter a valid email address.
                    </span>
                  )}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Subject</label>
                <input name="subject" type="text" placeholder="What's this about?" style={{
                  background: 'var(--input-bg)', border: '1px solid var(--border)',
                  borderRadius: '10px', color: 'var(--text)',
                  fontFamily: "'DM Sans', sans-serif", fontSize: '0.9rem', fontWeight: 300,
                  padding: '14px 18px', outline: 'none',
                }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Message</label>
                <textarea name="message" rows={7} placeholder="Tell me about your project…" required style={{
                  background: 'var(--input-bg)', border: '1px solid var(--border)',
                  borderRadius: '10px', color: 'var(--text)',
                  fontFamily: "'DM Sans', sans-serif", fontSize: '0.9rem', fontWeight: 300,
                  padding: '14px 18px', outline: 'none', resize: 'none',
                }} />
              </div>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '24px', marginTop: '6px',
                animation: 'fadeUp 0.7s 0.15s both',
              }}>
                <button type="submit" style={{
                  background: 'var(--text)', color: 'var(--bg)', border: 'none',
                  borderRadius: '100px', fontFamily: "'DM Sans', sans-serif",
                  fontSize: '0.88rem', fontWeight: 500, letterSpacing: '0.04em',
                  padding: '15px 38px', cursor: 'none',
                  display: 'flex', alignItems: 'center', gap: '10px',
                  transition: 'background 0.25s, transform 0.25s',
                }}>
                  <span>Send message</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                  </svg>
                </button>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 300 }}>
                  or reach me at <a href="mailto:mangencedric2001@gmail.com" style={{ color: 'var(--text-accent)', textDecoration: 'none' }}>mangencedric2001@gmail.com</a>
                </span>
              </div>
            </form>
          ) : (
            <div style={{
              textAlign: 'center', padding: '70px 40px',
              border: '1px solid var(--border)', borderRadius: '20px',
              animation: 'fadeUp 0.5s both',
            }}>
              <div style={{
                width: '52px', height: '52px', border: '1.5px solid var(--text-accent)',
                borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 22px', color: 'var(--text-accent)',
              }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '1.6rem', marginBottom: '10px' }}>
                Message sent!
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 300, marginBottom: '30px' }}>
                Thank you for reaching out. I&apos;ll get back to you as soon as possible.
              </p>
              <Link href="/" style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.85rem',
                border: '1px solid var(--border)', borderRadius: '100px', padding: '11px 26px',
                transition: 'color 0.25s, border-color 0.25s, background 0.25s',
              }}>
                ← Back to home
              </Link>
            </div>
          )}
        </div>
      </div>

      <footer>
        <span className="footer-copy">© 2025 Cédric Mangen</span>
        <Link href="/projects" className="footer-link">See my work →</Link>
      </footer>
    </>
  );
}

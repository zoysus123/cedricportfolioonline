'use client';

import { useEffect, useState, useRef } from 'react';
import { createComment } from '@/app/actions';

interface Comment {
  comment: string;
}

export function CommentsSection({ initialComments }: { initialComments: Comment[] }) {
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [pending, setPending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(formData: FormData) {
    setPending(true);
    await createComment(formData);
    // Optimistic update
    const comment = formData.get('comment') as string;
    if (comment?.trim()) {
      setComments((prev) => [{ comment: comment.trim() }, ...prev]);
    }
    formRef.current?.reset();
    setPending(false);
  }

  return (
    <section style={{
      position: 'relative', zIndex: 2,
      maxWidth: '600px', margin: '0 auto',
      padding: '40px 40px 80px',
    }}>
      <h2 style={{
        fontFamily: "'Syne', sans-serif", fontWeight: 800,
        fontSize: '1.3rem', textTransform: 'uppercase',
        letterSpacing: '-0.02em', marginBottom: '24px',
        color: 'var(--text)',
      }}>Comments</h2>

      {/* Comment form */}
      <form ref={formRef} action={handleSubmit} style={{
        display: 'flex', gap: '12px', marginBottom: '32px',
      }}>
        <input
          type="text"
          name="comment"
          placeholder="Write a comment..."
          required
          style={{
            flex: 1,
            background: 'var(--input-bg)',
            border: '1px solid var(--border)',
            borderRadius: '10px',
            color: 'var(--text)',
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '0.88rem',
            fontWeight: 300,
            padding: '12px 18px',
            outline: 'none',
            transition: 'border-color 0.25s',
          }}
        />
        <button
          type="submit"
          disabled={pending}
          style={{
            background: 'var(--text-accent)',
            color: '#111113',
            border: 'none',
            borderRadius: '100px',
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '0.82rem',
            fontWeight: 500,
            padding: '12px 24px',
            cursor: 'pointer',
            opacity: pending ? 0.5 : 1,
            transition: 'opacity 0.2s, transform 0.2s',
          }}
        >
          {pending ? 'Sending...' : 'Submit'}
        </button>
      </form>

      {/* Comments list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {comments.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 300, fontStyle: 'italic' }}>
            No comments yet. Be the first!
          </p>
        ) : comments.map((c, i) => (
          <div key={i} style={{
            background: 'var(--card-bg)',
            border: '1px solid var(--card-border)',
            borderRadius: '12px',
            padding: '16px 20px',
            fontSize: '0.88rem',
            color: 'var(--text-muted)',
            fontWeight: 300,
            lineHeight: 1.65,
          }}>
            {c.comment}
          </div>
        ))}
      </div>
    </section>
  );
}

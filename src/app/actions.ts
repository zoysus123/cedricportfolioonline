'use server';

import { neon } from '@neondatabase/serverless';
import { revalidatePath } from 'next/cache';

function getDb() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not configured');
  }
  return neon(process.env.DATABASE_URL);
}

// ── Comments ─────────────────────────────────────────
export async function createComment(formData: FormData) {
  const sql = getDb();
  const comment = formData.get('comment') as string;
  if (!comment?.trim()) return;
  await sql('INSERT INTO comments (comment) VALUES ($1)', [comment.trim()]);
  revalidatePath('/');
}

export async function getComments() {
  const sql = getDb();
  const rows = await sql('SELECT * FROM comments ORDER BY rowid DESC');
  return rows;
}

// ── Contact Messages ─────────────────────────────────
export async function submitContactMessage(formData: FormData) {
  const sql = getDb();
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const subject = formData.get('subject') as string;
  const message = formData.get('message') as string;

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return { error: 'Please fill in all required fields.' };
  }

  await sql(
    'INSERT INTO messages (name, email, subject, message, created_at) VALUES ($1, $2, $3, $4, NOW())',
    [name.trim(), email.trim(), subject?.trim() || '', message.trim()]
  );

  revalidatePath('/contact');
  return { success: true };
}

export async function getMessages() {
  const sql = getDb();
  const rows = await sql('SELECT * FROM messages ORDER BY created_at DESC');
  return rows;
}

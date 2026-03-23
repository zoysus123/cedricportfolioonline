import { neon } from '@neondatabase/serverless';
import { HeroSection } from '@/components/HeroSection';
import { CommentsSection } from '@/components/CommentsSection';

async function getComments() {
  if (!process.env.DATABASE_URL) {
    return [];
  }
  try {
    const sql = neon(process.env.DATABASE_URL);
    const rows = await sql('SELECT comment FROM comments ORDER BY ctid DESC');
    return rows.map((row) => ({ comment: String(row.comment || '') }));
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const comments = await getComments();

  return (
    <>
      <HeroSection />
      <CommentsSection initialComments={comments} />
    </>
  );
}

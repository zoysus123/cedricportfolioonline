import { NextRequest, NextResponse } from 'next/server';

const FREE_HOST = 'api-free.deepl.com';
const PRO_HOST = 'api.deepl.com';
const VALID_LANGS = new Set(['FR', 'DE', 'EN']);

export async function POST(req: NextRequest) {
  const apiKey = process.env.DEEPL_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: 'DEEPL_API_KEY is not configured' }, { status: 500 });
  }

  const { texts, target_lang } = await req.json();
  const lang = (target_lang || '').toUpperCase();

  if (!Array.isArray(texts) || texts.length === 0) {
    return NextResponse.json({ error: '"texts" must be a non-empty array' }, { status: 400 });
  }
  if (!VALID_LANGS.has(lang)) {
    return NextResponse.json({ error: '"target_lang" must be FR, DE, or EN' }, { status: 400 });
  }

  const indices: number[] = [];
  const nonEmpty = texts.reduce((acc: string[], t: string, i: number) => {
    if (t && t.trim()) { acc.push(t); indices.push(i); }
    return acc;
  }, []);

  if (!nonEmpty.length) {
    return NextResponse.json({ texts: texts.map(() => '') });
  }

  const host = apiKey.endsWith(':fx') ? FREE_HOST : PRO_HOST;
  const body = nonEmpty.map((t: string) => `text=${encodeURIComponent(t)}`).join('&')
    + `&target_lang=${lang}&source_lang=EN`;

  try {
    const response = await fetch(`https://${host}/v2/translate`, {
      method: 'POST',
      headers: {
        'Authorization': `DeepL-Auth-Key ${apiKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body,
    });

    if (!response.ok) {
      throw new Error(`DeepL returned HTTP ${response.status}`);
    }

    const result = await response.json();
    const translated = result.translations.map((t: any) => t.text);

    const output = texts.map(() => '');
    indices.forEach((originalIdx: number, translatedIdx: number) => {
      output[originalIdx] = translated[translatedIdx] ?? '';
    });

    return NextResponse.json({ texts: output });
  } catch (err: any) {
    console.error('[translate] DeepL error:', err.message);
    return NextResponse.json({ error: err.message }, { status: 502 });
  }
}

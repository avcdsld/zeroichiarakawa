import sharp from 'sharp';
import { db } from './db';

// Android アプリが、人の写っていないものを選んで送ってきた写真。下書きの材料にだけ使い、撮った翌日の終わりまで置く。

export type Seen = { key: string; taken_at: Date };

const MANY = 6;

/**
 * きのうと今日に撮ったものを古い順に。多い日は、一日に散らばるように間引く。
 * それより前のものは、ここで消す。毎朝の生成が必ず通る。
 */
export async function seen(): Promise<Seen[]> {
  const sql = await db();
  if (!sql) return [];
  await sql`
    delete from seen
    where taken_at < (date_trunc('day', now() at time zone 'Asia/Tokyo')
      - interval '1 day') at time zone 'Asia/Tokyo'`;
  const all = await sql<Seen[]>`
    select key, taken_at from seen order by taken_at, key`;
  const n = Math.min(MANY, all.length);
  return Array.from(
    { length: n },
    (_, i) => all[Math.floor((i * all.length) / n)],
  );
}

export async function seenBytes(key: string): Promise<Buffer | null> {
  const sql = await db();
  if (!sql) return null;
  const [row] = await sql<{ bytes: Buffer }[]>`
    select bytes from seen where key = ${key}`;
  return row?.bytes ?? null;
}

export async function addSeen(key: string, taken: Date, bytes: Buffer) {
  const sql = await db();
  if (!sql) throw new Error('DATABASE_URL がありません');
  await sql`insert into seen (key, taken_at, bytes)
    values (${key}, ${taken}, ${bytes}) on conflict do nothing`;
}

/** モデルに見せる大きさ。元の大きさで渡すと、費用が四倍ほどになる。 */
export const small = (bytes: Buffer) =>
  sharp(bytes)
    .resize(768, 768, { fit: 'inside' })
    .jpeg({ quality: 80 })
    .toBuffer();

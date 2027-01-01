import postgres from 'postgres';
import type { Kind } from './kind';

// 下書きと公開済みは同じ行で、published_at があるかどうかだけが違う。
// 捨てた行は消さずに残す。次の生成に「何を、なぜ捨てたか」を渡すため。
// photo.shown が false のものは、案のもとになっただけの写真で、公開しない。
const SCHEMA = `
create table if not exists prompt (
  id         integer generated always as identity primary key,
  text       text not null,
  created_at timestamptz not null default now()
);
alter table prompt add column if not exists kind text not null default 'poem';
create table if not exists post (
  id           integer generated always as identity primary key,
  body         text not null default '',
  code         text not null default '',
  lang         text not null default '',
  look         text not null default '墨',
  made         jsonb,
  note         text not null default '',
  created_at   timestamptz not null default now(),
  published_at timestamptz,
  dropped_at   timestamptz,
  check (published_at is null or dropped_at is null)
);
alter table post add column if not exists gloss text;
update post set gloss = concat_ws(chr(10),
    nullif(made->'drafts'->((made->>'pick')::int)->>'rule', ''),
    nullif(made->'drafts'->((made->>'pick')::int)->>'fact', ''))
  where gloss is null;
create table if not exists photo (
  id      integer generated always as identity primary key,
  post_id integer not null references post on delete cascade,
  bytes   bytea not null
);
alter table photo add column if not exists shown boolean not null default true;
create table if not exists seen (
  key      text primary key,
  taken_at timestamptz not null,
  bytes    bytea not null
);
create table if not exists device (
  endpoint text primary key,
  device   jsonb not null
);
create table if not exists push_key (
  id      integer primary key default 1 check (id = 1),
  public  text not null,
  private text not null
);
`;

// つぶやきでは title が本文になり、lang、code、rule は空になる。
export type Draft = {
  title: string;
  lang: string;
  code: string;
  rule: string;
  fact: string;
  photo?: number; // もとにした写真（photo.id）。写真から離れた案にはない
};

// 生成された下書きの来歴。何を渡し、何が返り、どれを選んだかをすべて残す。
export type Made = {
  kind?: Kind; // つぶやきを始める前の行にはない。どれもコード詩
  model: string;
  prompt: number;
  day: string;
  auto: boolean;
  seed: string;
  langs: string[];
  shown: string[];
  photos?: number; // 見せた写真の枚数
  tokens?: { in: number; out: number }; // 費用のもと。out には考えた分も入る
  drafts: Draft[];
  pick: number;
  why: string;
};

export type Post = {
  id: number;
  body: string;
  code: string;
  lang: string;
  look: string;
  gloss: string | null; // 補足。公開ページでは折りたたんで出す
  made: Made | null;
  note: string;
  created_at: Date;
  published_at: Date | null;
  dropped_at: Date | null;
  photos: number[];
};

type Sql = postgres.Sql;
const g = globalThis as unknown as { logDb?: Promise<Sql> };

// DATABASE_URL がない環境では null。公開ページは空の一覧として表示できる。
export async function db(): Promise<Sql | null> {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  g.logDb ??= (async () => {
    const sql = postgres(url, { prepare: false, max: 3, onnotice: () => {} });
    await sql.unsafe(SCHEMA);
    return sql;
  })();
  g.logDb.catch(() => (g.logDb = undefined));
  return g.logDb;
}

const withPhotos = (sql: Sql) => sql`
  select post.*, coalesce(
    (select json_agg(photo.id order by photo.id) from photo where post_id = post.id and shown), '[]'
  ) as photos from post`;

export const PAGE = 30;

export async function published(page: number): Promise<Post[]> {
  const sql = await db();
  if (!sql) return [];
  return sql<Post[]>`${withPhotos(sql)}
    where published_at is not null
    order by published_at desc, id desc
    limit ${PAGE + 1} offset ${(page - 1) * PAGE}`;
}

export async function drafts(): Promise<Post[]> {
  const sql = await db();
  if (!sql) return [];
  return sql<Post[]>`${withPhotos(sql)}
    where published_at is null and dropped_at is null order by id desc`;
}

export async function find(id: string): Promise<Post | null> {
  const sql = await db();
  if (!sql || !/^\d{1,9}$/.test(id)) return null;
  const [post] = await sql<Post[]>`${withPhotos(sql)} where id = ${id}`;
  return post ?? null;
}

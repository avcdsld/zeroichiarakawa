import Anthropic from '@anthropic-ai/sdk';
import { db, type Draft, type Made, type Post } from '#/lib/db';
import { glossOf, KINDS, type Kind } from '#/lib/kind';
import { FIRST_NOTE_PROMPT } from '#/lib/note-prompt';
import { FIRST_PROMPT } from '#/lib/poet-prompt';
import { works, type Work } from '#/lib/poet-works';
import { seen, seenBytes, small, type Seen } from '#/lib/seen';

const MODEL = process.env.LOG_MODEL ?? 'claude-opus-5-6';

const LANGS =
  'JavaScript,TypeScript,Ruby,Python,Perl,Shell,C,C++,Go,Rust,Java,PHP,SQL,Haskell,Prolog,Lisp,Erlang,Solidity,Vyper,Cadence,Sui Move,Michelson,CSS,HTML,RegExp,Git,Makefile,Dockerfile,nginx,cron,Brainfuck,APL,Forth,Assembly,Lean,COBOL'.split(
    ',',
  );

export const today = () =>
  new Intl.DateTimeFormat('ja-JP', {
    timeZone: 'Asia/Tokyo',
    dateStyle: 'full',
  }).format(new Date());

function draw<T>(items: T[], n: number): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, n);
}

export type Prompt = { id: number; text: string; created_at: Date | null };

/** 新しい順。いちばん古いものは、いつもコードに書かれた第1版（id 0）。 */
export async function prompts(kind: Kind): Promise<Prompt[]> {
  const sql = await db();
  const saved = sql
    ? await sql<Prompt[]>`
        select * from prompt where kind = ${kind} order by id desc`
    : [];
  const text = kind === 'note' ? FIRST_NOTE_PROMPT : FIRST_PROMPT;
  return [...saved, { id: 0, text, created_at: null }];
}

/** これまでに生成されたもの。公開は「採った」、破棄は「捨てた」と読む。 */
export async function generated(
  kind: Kind,
): Promise<(Post & { made: Made })[]> {
  const sql = await db();
  if (!sql) return [];
  return sql`select * from post
    where made is not null and coalesce(made->>'kind', 'poem') = ${kind}
    order by id desc limit 400`;
}

/** けさ自動でつくられたもの。 */
export async function morning() {
  const day = today();
  const all = await Promise.all([generated('poem'), generated('note')]);
  return all.flat().filter((p) => p.made.auto && p.made.day === day);
}

const title = (s: string) => s || '（題なし）';

const verdict = (p: Post) =>
  p.published_at ? '採った' : p.dropped_at ? '捨てた' : null;

const judged = (past: (Post & { made: Made })[], withCode: boolean) =>
  past
    .filter(verdict)
    .slice(0, 40)
    .map((p) => {
      const d = p.made.drafts[p.made.pick];
      return [
        `- ${verdict(p)}：${title(d.title)}${
          d.lang && `［${d.lang}］${d.rule}`
        }`,
        p.published_at && p.body !== d.title && `  直したあと：${p.body}`,
        p.note && `  理由：${p.note}`,
        withCode && p.code,
      ]
        .filter(Boolean)
        .join('\n');
    })
    .join('\n');

const show = (p: Work) =>
  `題：${title(p.title)}\n言語：${p.lang}\n規則：${p.rule}\n事実：${p.fact}\n${
    p.code
  }`;

const clock = (d: Date) =>
  new Intl.DateTimeFormat('ja-JP', {
    timeZone: 'Asia/Tokyo',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(d);

type Given = {
  prompt: string;
  past: (Post & { made: Made })[];
  day: string;
  seed: string;
  photos: Seen[];
};

const aboutPhotos = (photos: Seen[]) =>
  `はじめに付けた${photos.length}枚は、本人がきのうから今日にかけて撮ったもの。
photo に、その案のもとにした写真の番号を入れる。写真から離れた案は 0 にする。
写っている人、書類や画面の文字、自宅や居場所が特定されるものは、どの案にも使わない。`;

export function composeNote(o: Given): string {
  const verdicts = judged(o.past, false);
  return [
    o.prompt.trim(),
    o.past.length > 0 &&
      `# すでに書いたもの（繰り返さない）\n${o.past
        .slice(0, 60)
        .map((p) => `- ${p.body}`)
        .join('\n')}`,
    verdicts && `# これまでの判断\n${verdicts}`,
    `# 今日\n${o.day}` + (o.seed ? `\n今日の材料：${o.seed}` : ''),
    o.photos.length > 0 && `# 写真\n${aboutPhotos(o.photos)}`,
    `# 出力
たがいに離れた案を三つまで書く。写真があれば、別々の写真から書く。取り上げるものがなければ drafts を空にし、why にその理由を書く。
drafts に案（text が本文、fact はもとにした事実を一文で）、pick に選んだ案の番号（0 から）、why に選んだ理由とほかを落とした理由を二文以内で入れる。`,
  ]
    .filter(Boolean)
    .join('\n\n');
}

export function compose(o: Given & { shown: Work[]; langs: string[] }): string {
  const used: { title: string; lang: string; rule: string }[] = [
    ...works,
    ...o.past.map((p) => p.made.drafts[p.made.pick]),
  ];
  const verdicts = judged(o.past, false);
  return [
    o.prompt.trim(),
    `# 荒川零一の作品から${o.shown.length}篇（規則と事実は注釈で、作品には含まれない）`,
    ...o.shown.map(show),
    `# すでに使った規則（繰り返さない）`,
    used.map((p) => `- ${title(p.title)}［${p.lang}］${p.rule}`).join('\n'),
    verdicts && `# これまでの判断\n${verdicts}`,
    `# 今日\n${o.day}\n使える言語：${o.langs.join('、')}` +
      (o.seed ? `\n今日の材料：${o.seed}` : ''),
    o.photos.length > 0 &&
      `# 写真
${aboutPhotos(o.photos)}
写真に写っているものから始める。写真の説明や再現にはしない。写っているものについて確かめられる事実と、言語の規則が一致するところを探す。一致が見つからない写真は使わず、無理に合わせるくらいなら写真から離れる。`,
    `# 出力
たがいに離れた案を四つ書く。言語も規則も事実も重ねない。${
      o.photos.length > 0
        ? '同じ写真から書く案は二つまで。今日の日付にちなむ案は一つまで。'
        : '今日の日付や材料にちなむ案は多くても二つまで。'
    }
それぞれの規則が本当に成り立つかを確かめ、怪しいものは書き直す。そのうえで一つを選ぶ。
drafts に四つの案（rule と fact はそれぞれ一文）、pick に選んだ案の番号（0 から 3）、why に選んだ理由とほかを落とした理由を二文以内で入れる。`,
  ]
    .filter(Boolean)
    .join('\n\n');
}

async function ask<T>(
  content: string | Anthropic.Beta.BetaContentBlockParam[],
  properties: Record<string, unknown>,
): Promise<{ value: T; model: string; tokens: Made['tokens'] }> {
  // 断られたときに別のモデルで続ける指定（fallbacks）があるので beta の入口を使う。
  const message = await new Anthropic().beta.messages
    .stream({
      model: MODEL,
      max_tokens: 32000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: {
        effort: 'medium',
        format: { type: 'json_schema', schema: object(properties) },
      },
      messages: [{ role: 'user', content }],
    })
    .finalMessage();
  if (message.stop_reason !== 'end_turn')
    throw new Error(`生成が途中で止まりました（${message.stop_reason}）`);
  const text = message.content
    .map((b) => (b.type === 'text' ? b.text : ''))
    .join('');
  const { input_tokens, output_tokens } = message.usage;
  return {
    value: JSON.parse(text) as T,
    model: message.model,
    tokens: { in: input_tokens, out: output_tokens },
  };
}

const object = (properties: Record<string, unknown>) => ({
  type: 'object',
  properties,
  required: Object.keys(properties),
  additionalProperties: false,
});
const string = { type: 'string' };

/** 写真に番号と時刻を付けて、文の前に置く。 */
async function withImages(
  photos: { taken_at: Date; bytes: Buffer }[],
  text: string,
) {
  const images = await Promise.all(
    photos.map(async ({ taken_at, bytes }, i) => [
      { type: 'text' as const, text: `写真${i + 1}（${clock(taken_at)}）` },
      {
        type: 'image' as const,
        source: {
          type: 'base64' as const,
          media_type: 'image/jpeg' as const,
          data: (await small(bytes)).toString('base64'),
        },
      },
    ]),
  );
  return [...images.flat(), { type: 'text' as const, text }];
}

/** 材料に取り上げるものがなかった。 */
export class Nothing extends Error {}

/** コード詩かつぶやきを一つつくり、下書きとして置く。公開はしない。 */
export async function generate(
  kind: Kind,
  seed = '',
  auto = false,
): Promise<number> {
  const sql = await db();
  if (!sql) throw new Error('DATABASE_URL がありません');

  const [[prompt], past, arrived] = await Promise.all([
    prompts(kind),
    generated(kind),
    seen(),
  ]);
  const photos: (Seen & { bytes: Buffer })[] = [];
  for (const s of arrived) {
    const bytes = await seenBytes(s.key);
    if (bytes) photos.push({ ...s, bytes });
  }
  if (kind === 'note' && !photos.length && !seed)
    throw new Error('材料がありません。写真が届くか、ひとこと渡すと書けます');

  const given = { day: today(), seed };
  const langs = kind === 'poem' ? draw(LANGS, 8) : [];
  const shown = kind === 'poem' ? draw(works, 14) : [];
  const all = { ...given, prompt: prompt.text, past, photos };
  const photo = photos.length ? { photo: { type: 'integer' } } : {};
  const choice = { pick: { type: 'integer' }, why: string };

  const { value, model, tokens } =
    kind === 'poem'
      ? await ask<Pick<Made, 'drafts' | 'pick' | 'why'>>(
          await withImages(photos, compose({ ...all, langs, shown })),
          {
            drafts: {
              type: 'array',
              items: object({
                title: string,
                lang: string,
                code: string,
                rule: string,
                fact: string,
                ...photo,
              }),
            },
            ...choice,
          },
        )
      : await ask<{
          drafts: { text: string; fact: string; photo?: number }[];
          pick: number;
          why: string;
        }>(await withImages(photos, composeNote(all)), {
          drafts: {
            type: 'array',
            items: object({ text: string, fact: string, ...photo }),
          },
          ...choice,
        }).then(({ value, ...rest }) => ({
          ...rest,
          value: {
            ...value,
            drafts: value.drafts.map(({ text, ...d }) => ({
              ...{ title: text, lang: '', code: '', rule: '' },
              ...d,
            })),
          },
        }));

  if (!value.drafts.length) throw new Nothing(value.why);
  const draft: Draft | undefined = value.drafts[value.pick];
  if (!draft) throw new Error('選ばれた案がありません');

  const id = await sql.begin(async (tx) => {
    const [post] = await tx<{ id: number }[]>`
      insert into post (body, code, lang, gloss) values (
        ${draft.title}, ${draft.code}, ${draft.lang}, ${glossOf(draft)}
      ) returning id`;
    // 届いた写真は翌日までに消えるので、案のもとになったものだけを下書きの側へ写す。
    const rows = new Map<number, number>();
    for (const n of Array.from(
      new Set(value.drafts.map((d) => d.photo ?? 0)),
    )) {
      const source = photos[n - 1];
      if (!source) continue;
      const [row] = await tx<{ id: number }[]>`
        insert into photo (post_id, bytes, shown) values (
          ${post.id},
          ${kind === 'note' ? source.bytes : await small(source.bytes)},
          ${kind === 'note' && n === draft.photo}
        ) returning id`;
      rows.set(n, row.id);
    }
    const made: Made = {
      kind,
      model,
      prompt: prompt.id,
      auto,
      ...given,
      langs,
      shown: shown.map((p) => title(p.title)),
      photos: photos.length,
      tokens,
      ...value,
      drafts: value.drafts.map(({ photo, ...d }) => ({
        ...d,
        ...(rows.has(photo ?? 0) && { photo: rows.get(photo ?? 0) }),
      })),
    };
    await tx`update post set made = ${tx.json(made)} where id = ${post.id}`;
    return post.id;
  });
  return id;
}

/** 判断の記録を読ませて、プロンプトの改稿案を書かせる。保存はしない。 */
export async function revise(
  kind: Kind,
  text: string,
): Promise<{ prompt: string; why: string }> {
  const record = judged(await generated(kind), true);
  if (!record)
    throw new Error('まだ判断がありません。公開するか、捨てると増えます');
  const { value } = await ask<{ prompt: string; why: string }>(
    `${KINDS[kind]}を生成するためのプロンプトを改稿する。

# 今のプロンプト
${text}

# 生成されたものと、作者の判断
${record}

# 改稿のしかた
- 判断に表れている好みや不満を、次の生成に効く具体的な指示にする。理由が書かれていれば、それをいちばん重く見る。
- 判断から言えないことは足さない。例が少ないときは、少ししか変えない。
- 効いていない指示や重なっている指示は削る。長くしない。
- 生成された個々のものの題や内容を、例として書き写さない。
- 平らな日本語で書く。

prompt に改稿した全文、why にどこをなぜ変えたかを三文以内で入れる。`,
    { prompt: string, why: string },
  );
  return value;
}

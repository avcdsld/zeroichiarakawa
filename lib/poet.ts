import Anthropic from '@anthropic-ai/sdk';
import { db, type Draft, type Made, type Post } from '#/lib/db';
import { FIRST_PROMPT } from '#/lib/poet-prompt';
import { works, type Work } from '#/lib/poet-works';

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
export async function prompts(): Promise<Prompt[]> {
  const sql = await db();
  const saved = sql
    ? await sql<Prompt[]>`select * from prompt order by id desc`
    : [];
  return [...saved, { id: 0, text: FIRST_PROMPT, created_at: null }];
}

/** これまでに生成されたもの。公開は「採った」、破棄は「捨てた」と読む。 */
export async function generated(): Promise<(Post & { made: Made })[]> {
  const sql = await db();
  if (!sql) return [];
  return sql`select * from post where made is not null order by id desc limit 400`;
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
        `- ${verdict(p)}：${title(d.title)}［${d.lang}］${d.rule}`,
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

export function compose(o: {
  prompt: string;
  shown: Work[];
  past: (Post & { made: Made })[];
  day: string;
  langs: string[];
  seed: string;
}): string {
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
    `# 出力
たがいに離れた案を四つ書く。言語も規則も事実も重ねない。今日の日付や材料にちなむ案は多くても二つまで。
それぞれの規則が本当に成り立つかを確かめ、怪しいものは書き直す。そのうえで一つを選ぶ。
drafts に四つの案（rule と fact はそれぞれ一文）、pick に選んだ案の番号（0 から 3）、why に選んだ理由とほかを落とした理由を二文以内で入れる。`,
  ]
    .filter(Boolean)
    .join('\n\n');
}

async function ask<T>(
  content: string,
  properties: Record<string, unknown>,
): Promise<{ value: T; model: string }> {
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
  return { value: JSON.parse(text) as T, model: message.model };
}

const object = (properties: Record<string, unknown>) => ({
  type: 'object',
  properties,
  required: Object.keys(properties),
  additionalProperties: false,
});
const string = { type: 'string' };

/** コード詩を一篇つくり、下書きとして置く。公開はしない。 */
export async function generate(seed = '', auto = false): Promise<number> {
  const sql = await db();
  if (!sql) throw new Error('DATABASE_URL がありません');

  const [prompt] = await prompts();
  const given = {
    day: today(),
    seed,
    langs: draw(LANGS, 8),
    shown: draw(works, 14),
  };
  const { value, model } = await ask<Pick<Made, 'drafts' | 'pick' | 'why'>>(
    compose({ ...given, prompt: prompt.text, past: await generated() }),
    {
      drafts: {
        type: 'array',
        items: object({
          title: string,
          lang: string,
          code: string,
          rule: string,
          fact: string,
        }),
      },
      pick: { type: 'integer' },
      why: string,
    },
  );
  const draft: Draft | undefined = value.drafts[value.pick];
  if (!draft) throw new Error('選ばれた案がありません');

  const made: Made = {
    model,
    prompt: prompt.id,
    auto,
    ...given,
    shown: given.shown.map((p) => title(p.title)),
    ...value,
  };
  const [{ id }] = await sql<{ id: number }[]>`
    insert into post (body, code, lang, made)
    values (${draft.title}, ${draft.code}, ${draft.lang}, ${sql.json(made)})
    returning id`;
  return id;
}

/** 判断の記録を読ませて、プロンプトの改稿案を書かせる。保存はしない。 */
export async function revise(
  text: string,
): Promise<{ prompt: string; why: string }> {
  const record = judged(await generated(), true);
  if (!record)
    throw new Error('まだ判断がありません。公開するか、捨てると増えます');
  const { value } = await ask<{ prompt: string; why: string }>(
    `コード詩を生成するためのプロンプトを改稿する。

# 今のプロンプト
${text}

# 生成された詩と、作者の判断
${record}

# 改稿のしかた
- 判断に表れている好みや不満を、次の生成に効く具体的な指示にする。理由が書かれていれば、それをいちばん重く見る。
- 判断から言えないことは足さない。例が少ないときは、少ししか変えない。
- 効いていない指示や重なっている指示は削る。長くしない。
- 個々の詩の題や内容を、例として書き写さない。
- 平らな日本語で書く。

prompt に改稿した全文、why にどこをなぜ変えたかを三文以内で入れる。`,
    { prompt: string, why: string },
  );
  return value;
}

'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { assertOwner, enter } from '#/lib/auth';
import { codeImage } from '#/lib/code-image';
import { db } from '#/lib/db';
import { asKind, type Kind } from '#/lib/kind';
import { asLook } from '#/lib/looks';
import * as poet from '#/lib/poet';
import { send, type Device } from '#/lib/push';

// 失敗は例外にせず値で返す。本番の Next は、例外の文面を画面に渡さない。
type Result<T> = { ok: T } | { error: string };

async function owned<T>(
  work: (sql: NonNullable<Awaited<ReturnType<typeof db>>>) => Promise<T>,
): Promise<Result<T>> {
  try {
    await assertOwner();
    const sql = await db();
    if (!sql) throw new Error('DATABASE_URL がありません');
    return { ok: await work(sql) };
  } catch (e) {
    console.error(e);
    return { error: e instanceof Error ? e.message : String(e) };
  }
}

export async function login(form: FormData) {
  const ok = await enter(String(form.get('password') ?? ''));
  redirect(ok ? '/log/write' : '/log/write?no');
}

const text = (form: FormData, name: string) =>
  String(form.get(name) ?? '').replace(/\r\n/g, '\n');

/** 新しい行か、id の行を書き換える。publish なら公開日時も入れる。 */
export async function save(form: FormData): Promise<Result<number>> {
  return owned(async (sql) => {
    const row = {
      body: text(form, 'body').trim(),
      code: text(form, 'code').replace(/\s+$/, ''),
      lang: text(form, 'lang').trim(),
      look: asLook(text(form, 'look')),
      gloss: text(form, 'gloss').trim(),
    };
    const keep = form.getAll('keep').map(Number);
    const files = form
      .getAll('photo')
      .filter((f): f is File => f instanceof File);
    if (!row.body && !row.code && !keep.length && !files.length)
      throw new Error('まだ何も書かれていません');
    const photos = await Promise.all(
      files.map(async (f) => Buffer.from(await f.arrayBuffer())),
    );

    const id = await sql.begin(async (tx) => {
      const given = Number(form.get('id')) || null;
      const [post] = given
        ? await tx<{ id: number }[]>`
            update post set ${tx(row)} where id = ${given} returning id`
        : await tx<{ id: number }[]>`
            insert into post ${tx(row)} returning id`;
      if (!post) throw new Error('この下書きは見つかりません');
      await tx`delete from photo where post_id = ${post.id}
        and shown and not (id = any(${keep}::int[]))`;
      for (const bytes of photos)
        await tx`insert into photo (post_id, bytes) values (${post.id}, ${bytes})`;
      if (form.get('publish')) {
        await tx`update post set published_at = coalesce(published_at, now()),
          dropped_at = null where id = ${post.id}`;
        await tx`delete from photo where post_id = ${post.id} and not shown`;
      }
      return post.id;
    });
    revalidatePath('/log', 'layout');
    return id;
  });
}

export async function unpublish(id: number) {
  return owned(async (sql) => {
    await sql`update post set published_at = null where id = ${id}`;
    revalidatePath('/log', 'layout');
  });
}

/** 生成された詩は理由とともに残し、自分で書いた下書きは消す。 */
export async function drop(id: number, note: string) {
  return owned(async (sql) => {
    await sql`update post set dropped_at = now(), note = ${note.trim()}
      where id = ${id} and made is not null and published_at is null`;
    await sql`delete from photo using post
      where post_id = post.id and post.id = ${id} and dropped_at is not null`;
    await sql`delete from post
      where id = ${id} and made is null and published_at is null`;
    revalidatePath('/log', 'layout');
  });
}

/** 別の案に差し替える。つぶやきなら、添える写真もその案のものに替わる。 */
export async function pick(id: number, n: number) {
  return owned(async (sql) => {
    await sql`update post set
        body = made->'drafts'->${n}::int->>'title',
        code = made->'drafts'->${n}::int->>'code',
        lang = made->'drafts'->${n}::int->>'lang',
        gloss = concat_ws(chr(10),
          nullif(made->'drafts'->${n}::int->>'rule', ''),
          nullif(made->'drafts'->${n}::int->>'fact', '')),
        made = jsonb_set(made, '{pick}', to_jsonb(${n}::int))
      where id = ${id} and published_at is null
        and made->'drafts'->${n}::int is not null`;
    await sql`update photo
      set shown = photo.id = (made->'drafts'->${n}::int->>'photo')::int
      from post where post_id = post.id and post.id = ${id}
        and published_at is null and made->>'kind' = 'note'
        and photo.id in (select (d->>'photo')::int
          from jsonb_array_elements(made->'drafts') d)`;
    revalidatePath('/log', 'layout');
  });
}

export async function preview(code: string, look: string) {
  return owned(async () => {
    const png = await (await codeImage(code, look)).arrayBuffer();
    return `data:image/png;base64,${Buffer.from(png).toString('base64')}`;
  });
}

export async function generate(kind: Kind, seed: string) {
  return owned(async () => {
    const id = await poet.generate(asKind(kind), seed.trim());
    revalidatePath('/log', 'layout');
    return id;
  });
}

/** 届いた写真のうち、材料にしたくないものを消す。 */
export async function forget(key: string) {
  return owned(async (sql) => {
    await sql`delete from seen where key = ${key}`;
    revalidatePath('/log/write');
  });
}

export async function savePrompt(kind: Kind, textOfPrompt: string) {
  return owned(async (sql) => {
    if (!textOfPrompt.trim()) throw new Error('プロンプトが空です');
    await sql`insert into prompt (kind, text)
      values (${asKind(kind)}, ${textOfPrompt.trim()})`;
    revalidatePath('/log/write', 'layout');
  });
}

export async function revisePrompt(kind: Kind, textOfPrompt: string) {
  return owned(() => poet.revise(asKind(kind), textOfPrompt));
}

/** 通知の宛先を覚える。hello なら、届くかどうかをその場で一度送って確かめる。 */
export async function addDevice(json: string, hello: boolean) {
  return owned(async (sql) => {
    const device = JSON.parse(json) as Device;
    if (!/^https:/.test(device.endpoint)) throw new Error('宛先が読めません');
    if (hello)
      await send(device, {
        title: 'log',
        body: '朝の下書きができたら、ここに知らせます。',
        url: '/log/write',
      });
    await sql`insert into device (endpoint, device)
      values (${device.endpoint}, ${sql.json(device as never)})
      on conflict (endpoint) do update set device = excluded.device`;
  });
}

export async function removeDevice(endpoint: string) {
  return owned(async (sql) => {
    await sql`delete from device where endpoint = ${endpoint}`;
  });
}

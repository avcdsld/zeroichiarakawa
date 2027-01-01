'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { Post } from '#/lib/db';
import { glossOf } from '#/lib/kind';
import { asLook, LOOKS } from '#/lib/looks';
import { Share } from '#/ui/share';
import { drop, preview, save, unpublish } from './actions';
import { Recent } from './recent';
import { button, field, Problem, useAct } from './ui';

type Photo = { key: string; src: string; id?: number; blob?: Blob };

// 長辺 1600px の JPEG に描き直す。撮影場所などの付帯情報もここで落ちる。
async function shrink(file: File): Promise<Blob> {
  const image = await createImageBitmap(file, {
    imageOrientation: 'from-image',
  });
  const k = Math.min(1, 1600 / Math.max(image.width, image.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(image.width * k);
  canvas.height = Math.round(image.height * k);
  canvas.getContext('2d')!.drawImage(image, 0, 0, canvas.width, canvas.height);
  return new Promise((done, fail) =>
    canvas.toBlob((b) => (b ? done(b) : fail(new Error())), 'image/jpeg', 0.85),
  );
}

export function Editor({ post }: { post?: Post }) {
  const router = useRouter();
  const { busy, error, act } = useAct();
  const [body, setBody] = useState(post?.body ?? '');
  const [code, setCode] = useState(post?.code ?? '');
  const [lang, setLang] = useState(post?.lang ?? '');
  const [look, setLook] = useState<string>(asLook(post?.look ?? ''));
  const [gloss, setGloss] = useState(post?.gloss ?? '');
  const [photos, setPhotos] = useState<Photo[]>(
    (post?.photos ?? []).map((id) => ({
      key: String(id),
      src: `/log/photo/${id}`,
      id,
    })),
  );
  const [image, setImage] = useState('');
  const [note, setNote] = useState(post?.note ?? '');
  const [unread, setUnread] = useState('');

  useEffect(() => {
    if (!code.trim()) return;
    let current = true;
    const timer = setTimeout(async () => {
      const result = await preview(code, look).catch(() => null);
      if (current && result && 'ok' in result) setImage(result.ok);
    }, 400);
    return () => {
      current = false;
      clearTimeout(timer);
    };
  }, [code, look]);

  async function add(files: FileList | null) {
    setUnread('');
    for (const file of Array.from(files ?? [])) {
      try {
        const blob = await shrink(file);
        const src = URL.createObjectURL(blob);
        setPhotos((all) => [...all, { key: src, src, blob }]);
      } catch {
        setUnread(`${file.name} は開けない形式でした`);
      }
    }
  }

  async function toggle(src: string) {
    setUnread('');
    if (photos.some((p) => p.key === src))
      return setPhotos((all) => all.filter((p) => p.key !== src));
    const r = await fetch(src);
    if (!r.ok) return setUnread('この写真は開けませんでした');
    const blob = await r.blob();
    setPhotos((all) => [
      ...all.filter((p) => p.key !== src),
      { key: src, src: URL.createObjectURL(blob), blob },
    ]);
  }

  async function submit(publish: boolean) {
    const form = new FormData();
    if (post) form.set('id', String(post.id));
    form.set('body', body);
    form.set('code', code);
    form.set('lang', lang);
    form.set('look', look);
    form.set('gloss', gloss);
    if (publish) form.set('publish', '1');
    for (const p of photos)
      if (p.blob) form.append('photo', p.blob, 'photo.jpg');
      else form.append('keep', String(p.id));
    const done = await act(publish ? 'publish' : 'save', () => save(form));
    if (!done) return;
    if (!post) {
      setBody('');
      setCode('');
      setLang('');
      setGloss('');
      setPhotos([]);
    }
    if (publish) router.push('/log');
    else router.refresh();
  }

  return (
    <div>
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        rows={post?.made ? 2 : 5}
        aria-label="本文"
        placeholder="いま起きたこと、思ったこと、詩の題"
        className={`${field} leading-loose`}
      />

      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        rows={Math.min(20, Math.max(3, code.split('\n').length))}
        aria-label="コード"
        placeholder="コード（画像になる）"
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        wrap="off"
        className={`${field} mt-3 font-mono`}
      />

      {code.trim() && (
        <>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            {Object.entries(LOOKS).map(([name, c]) => (
              <button
                key={name}
                type="button"
                aria-pressed={look === name}
                onClick={() => setLook(name)}
                style={{
                  background: c.card,
                  color: c.ink,
                  borderColor: c.edge,
                }}
                className={`h-11 w-11 rounded border text-sm ${
                  look === name
                    ? 'outline outline-2 outline-offset-2 outline-gray-400'
                    : ''
                }`}
              >
                {name}
              </button>
            ))}
            <input
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              aria-label="言語"
              placeholder="言語"
              className={`${field} max-w-[10rem]`}
            />
          </div>
          {image && (
            <img
              src={image}
              alt="コードの画像"
              className="mt-4 max-h-[60vh] max-w-full rounded-lg"
            />
          )}
        </>
      )}

      {photos.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-3">
          {photos.map((p) => (
            <div key={p.key} className="relative">
              <img src={p.src} alt="" className="h-32 rounded" />
              <button
                type="button"
                aria-label="写真を外す"
                onClick={() =>
                  setPhotos((all) => all.filter((x) => x.key !== p.key))
                }
                className="absolute right-1 top-1 h-8 w-8 rounded-full bg-black/70 text-sm"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      <textarea
        value={gloss}
        onChange={(e) => setGloss(e.target.value)}
        rows={post?.made ? 5 : 2}
        aria-label="補足"
        placeholder="補足（公開ページでは折りたたまれる。なくてもよい）"
        className={`${field} mt-4 leading-loose`}
      />
      {post?.made && gloss === glossOf(post.made.drafts[post.made.pick]) && (
        <p className="mt-1 text-xs leading-loose text-gray-500">
          補足はモデルの説明のまま。実行や出典では確かめていない。
        </p>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={Boolean(busy)}
          onClick={() => submit(true)}
          className={`${button} border-gray-300 bg-gray-200 text-black`}
        >
          {busy === 'publish'
            ? '送っています'
            : post?.published_at
            ? '直して公開'
            : '公開する'}
        </button>
        {post?.published_at ? (
          <button
            type="button"
            disabled={Boolean(busy)}
            onClick={async () => {
              if (await act('unpublish', () => unpublish(post.id)))
                router.refresh();
            }}
            className={button}
          >
            {busy === 'unpublish' ? '戻しています' : '下書きに戻す'}
          </button>
        ) : (
          <button
            type="button"
            disabled={Boolean(busy)}
            onClick={() => submit(false)}
            className={button}
          >
            {busy === 'save' ? '保存しています' : '下書きに保存'}
          </button>
        )}
        <label className={`${button} cursor-pointer`}>
          写真
          <input
            type="file"
            accept="image/*"
            multiple
            className="sr-only"
            onChange={(e) => {
              add(e.target.files);
              e.target.value = '';
            }}
          />
        </label>
      </div>
      <Problem text={error || unread} />
      <Share
        name={post ? `log-${post.id}` : 'log'}
        text={body.trim()}
        images={[
          ...(code.trim() && image ? [image] : []),
          ...photos.map((p) => p.src),
        ]}
      />
      <Recent chosen={photos.map((p) => p.key)} onToggle={toggle} />

      {post && !post.published_at && !post.dropped_at && (
        <div className="mt-10 flex gap-3">
          {post.made && (
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              aria-label="捨てる理由"
              placeholder="捨てる理由（次の生成に渡る）"
              className={field}
            />
          )}
          <button
            type="button"
            disabled={Boolean(busy)}
            onClick={async () => {
              if (await act('drop', () => drop(post.id, note)))
                router.push('/log/write');
            }}
            className={`${button} shrink-0`}
          >
            {post.made ? '捨てる' : 'この下書きを消す'}
          </button>
        </div>
      )}
    </div>
  );
}

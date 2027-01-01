'use client';

import { useState, useSyncExternalStore } from 'react';

// Android アプリの中では、共有もコピーも保存もアプリが引き受ける（android/…/Share.java）。
// アプリの中のページからは、ブラウザの共有やコピーが使えない。
// images は data: URL を並べた JSON。
type App = {
  share(text: string, images: string): void;
  copy(text: string): void;
  save(images: string, name: string): boolean;
};
const app = () => (window as { LogApp?: App }).LogApp;

const link =
  'text-gray-300 underline underline-offset-4 hover:opacity-50 disabled:opacity-40';

async function load(src: string, name: string): Promise<File> {
  const r = await fetch(src);
  if (!r.ok) throw new Error();
  const blob = await r.blob();
  return new File(
    [blob],
    `${name}.${blob.type === 'image/png' ? 'png' : 'jpg'}`,
    {
      type: blob.type,
    },
  );
}

const dataUrl = (file: File) =>
  new Promise<string>((done, fail) => {
    const reader = new FileReader();
    reader.onload = () => done(String(reader.result));
    reader.onerror = fail;
    reader.readAsDataURL(file);
  });

// 使えるかどうかは端末によるので、開いてから確かめる。
const never = () => () => {};
const sharable = () =>
  Boolean(
    app() ||
      navigator.canShare?.({
        files: [new File([], 'a.png', { type: 'image/png' })],
      }),
  );
// 前の版のアプリでは、どれもできない。
const usable = () => Boolean(app()) || !navigator.userAgent.includes('LogApp');

/** 文と画像を X などへ持っていくための、本人にだけ見えるボタン。 */
export function Share({
  name,
  text,
  images,
}: {
  name: string;
  text: string;
  images: string[];
}) {
  const canShare = useSyncExternalStore(never, sharable, () => false);
  const canUse = useSyncExternalStore(never, usable, () => false);
  const [busy, setBusy] = useState(false);
  const [said, setSaid] = useState('');

  async function run(
    work: (files: File[]) => Promise<string>,
    withFiles = true,
  ) {
    setBusy(true);
    setSaid('');
    try {
      const files = withFiles
        ? await Promise.all(
            images.map((src, i) =>
              load(src, images.length > 1 ? `${name}-${i + 1}` : name),
            ),
          )
        : [];
      setSaid(await work(files));
    } catch (e) {
      // 共有をやめただけのときは、何も言わない。
      if (!(e instanceof DOMException && e.name === 'AbortError'))
        setSaid('できませんでした');
    } finally {
      setBusy(false);
    }
  }
  const pack = async (files: File[]) =>
    JSON.stringify(await Promise.all(files.map(dataUrl)));

  async function share(files: File[]) {
    const native = app();
    if (native) native.share(text, await pack(files));
    else await navigator.share({ ...(text && { text }), files });
    return '';
  }

  async function save(files: File[]) {
    const native = app();
    if (native) {
      if (!native.save(await pack(files), name)) throw new Error();
    } else
      for (const file of files) {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(file);
        a.download = file.name;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 60_000);
      }
    return '保存しました';
  }

  async function copy() {
    const native = app();
    if (native) native.copy(text);
    else await navigator.clipboard.writeText(text);
    return 'コピーしました';
  }

  if (!canUse || (!text && !images.length)) return null;
  return (
    <p className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-500">
      {canShare && (
        <button
          type="button"
          disabled={busy}
          onClick={() => run(share)}
          className={link}
        >
          共有
        </button>
      )}
      {text && (
        <button
          type="button"
          disabled={busy}
          onClick={() => run(copy, false)}
          className={link}
        >
          文をコピー
        </button>
      )}
      {images.length > 0 && (
        <button
          type="button"
          disabled={busy}
          onClick={() => run(save)}
          className={link}
        >
          画像を保存
        </button>
      )}
      <span role="status">{said}</span>
    </p>
  );
}

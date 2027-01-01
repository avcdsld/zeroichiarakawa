'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { KINDS, type Kind } from '#/lib/kind';
import { FadeLink } from '#/ui/fade-link';
import { forget, generate } from './actions';
import { inApp } from './recent';
import { button, field, Problem, useAct } from './ui';

/** photos はアプリが自動で送ってきた写真。朝の生成も、ここのボタンも、これを見て書く。 */
export function Generate({ photos }: { photos: string[] }) {
  const router = useRouter();
  const { busy, error, act } = useAct();
  const [seed, setSeed] = useState('');

  // アプリが写真を送り終えると focus が来る。
  useEffect(() => {
    if (!inApp()) return;
    const refresh = () => router.refresh();
    window.addEventListener('focus', refresh);
    return () => window.removeEventListener('focus', refresh);
  }, [router]);

  return (
    <div>
      {photos.length > 0 && (
        <div className="mb-6">
          <p className="mb-2 text-xs text-gray-500">
            材料になる写真 {photos.length}
          </p>
          <div className="-mx-6 flex gap-2 overflow-x-auto px-6 py-1">
            {photos.map((key) => (
              <div key={key} className="relative shrink-0">
                <img
                  src={`/log/write/seen?key=${key}`}
                  alt=""
                  loading="lazy"
                  className="h-24 w-24 rounded object-cover"
                />
                <button
                  type="button"
                  aria-label="材料から外す"
                  disabled={Boolean(busy)}
                  onClick={async () => {
                    if (await act('forget', () => forget(key)))
                      router.refresh();
                  }}
                  className="absolute right-1 top-1 h-8 w-8 rounded-full bg-black/70 text-sm"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
      <input
        value={seed}
        onChange={(e) => setSeed(e.target.value)}
        aria-label="今日の材料"
        placeholder="今日の材料をひとこと（なくてもよい）"
        className={field}
      />
      <div className="mt-3 flex flex-wrap gap-3">
        {(Object.keys(KINDS) as Kind[]).map((kind) => (
          <button
            key={kind}
            type="button"
            disabled={Boolean(busy)}
            onClick={async () => {
              const done = await act(kind, () => generate(kind, seed));
              if (done) router.push(`/log/write/${done.ok}`);
            }}
            className={button}
          >
            {busy === kind ? '書いています' : `${KINDS[kind]}をつくる`}
          </button>
        ))}
      </div>
      <Problem text={error} />
      <FadeLink
        href="/log/write/prompt"
        className="mt-4 inline-block text-xs text-gray-400 hover:opacity-50"
      >
        プロンプトを読む、直す →
      </FadeLink>
    </div>
  );
}

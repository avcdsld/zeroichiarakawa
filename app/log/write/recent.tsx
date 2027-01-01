'use client';

import { useEffect, useState } from 'react';

export const inApp = () => navigator.userAgent.includes('KirokuApp/');

/**
 * きのうと今日に撮った写真を並べる。Android アプリの中でだけ出る。
 * /log/phone/ はアプリが端末の中で答えるアドレスで、サーバーには届かない。
 */
export function Recent({
  chosen,
  onToggle,
}: {
  chosen: string[];
  onToggle: (src: string) => void;
}) {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    if (!inApp()) return;
    const read = () =>
      fetch('/log/phone/photos')
        .then((r) => r.json())
        .then(setIds, () => {});
    read();
    window.addEventListener('focus', read);
    return () => window.removeEventListener('focus', read);
  }, []);

  if (!ids.length) return null;
  return (
    <div className="mt-8">
      <p className="mb-2 text-xs text-gray-500">きのうと今日の写真</p>
      <div className="-mx-6 flex gap-2 overflow-x-auto px-6 py-1">
        {ids.map((id) => {
          const src = `/log/phone/photo/${id}`;
          const on = chosen.includes(src);
          return (
            <button
              key={id}
              type="button"
              aria-pressed={on}
              aria-label="この写真を添える"
              onClick={() => onToggle(src)}
              className={`shrink-0 rounded ${
                on ? 'outline outline-2 outline-offset-2 outline-gray-300' : ''
              }`}
            >
              <img
                src={`/log/phone/thumb/${id}`}
                alt=""
                // 開けない写真は並べない。
                onError={() => setIds((all) => all.filter((x) => x !== id))}
                className="h-24 w-24 rounded object-cover"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

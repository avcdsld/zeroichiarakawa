'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { FadeLink } from '#/ui/fade-link';
import { generate } from './actions';
import { button, field, Problem, useAct } from './ui';

export function Generate() {
  const router = useRouter();
  const { busy, error, act } = useAct();
  const [seed, setSeed] = useState('');
  return (
    <div>
      <div className="flex gap-3">
        <input
          value={seed}
          onChange={(e) => setSeed(e.target.value)}
          aria-label="今日の材料"
          placeholder="今日の材料（なくてもよい）"
          className={field}
        />
        <button
          type="button"
          disabled={Boolean(busy)}
          onClick={async () => {
            const done = await act('generate', () => generate(seed));
            if (done) router.push(`/log/write/${done.ok}`);
          }}
          className={`${button} shrink-0`}
        >
          {busy ? '生成しています' : '生成する'}
        </button>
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

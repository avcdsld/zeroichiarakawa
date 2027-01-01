'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import type { Kind } from '#/lib/kind';
import { revisePrompt, savePrompt } from '../actions';
import { button, field, Problem, useAct } from '../ui';

export function PromptEditor({
  kind,
  text: saved,
}: {
  kind: Kind;
  text: string;
}) {
  const router = useRouter();
  const { busy, error, act } = useAct();
  const [text, setText] = useState(saved);
  const [why, setWhy] = useState('');
  return (
    <div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={24}
        aria-label="プロンプト"
        className={`${field} leading-loose`}
      />
      {why && <p className="mt-3 text-sm leading-loose text-gray-400">{why}</p>}
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          disabled={Boolean(busy) || text.trim() === saved.trim()}
          onClick={async () => {
            if (await act('save', () => savePrompt(kind, text)))
              router.refresh();
          }}
          className={button}
        >
          新しい版として保存
        </button>
        <button
          type="button"
          disabled={Boolean(busy)}
          onClick={async () => {
            const done = await act('revise', () => revisePrompt(kind, text));
            if (!done) return;
            setText(done.ok.prompt);
            setWhy(done.ok.why);
          }}
          className={button}
        >
          {busy === 'revise' ? '書き直しています' : '判断から改稿案をつくる'}
        </button>
        {text !== saved && (
          <button
            type="button"
            onClick={() => {
              setText(saved);
              setWhy('');
            }}
            className={button}
          >
            元に戻す
          </button>
        )}
      </div>
      <Problem text={error} />
    </div>
  );
}

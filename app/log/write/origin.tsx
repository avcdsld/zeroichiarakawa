'use client';

import { useRouter } from 'next/navigation';
import type { Made } from '#/lib/db';
import { pick } from './actions';
import { button, Problem, useAct } from './ui';

/** 生成された詩の来歴。渡したもの、返ってきた四つの案、選んだ理由。 */
export function Origin({
  id,
  made,
  open,
}: {
  id: number;
  made: Made;
  open: boolean;
}) {
  const router = useRouter();
  const { busy, error, act } = useAct();
  return (
    <section className="mt-20 text-sm leading-loose">
      <h2 className="mb-6 text-gray-400">四つの案</h2>
      <ol className="space-y-12">
        {made.drafts.map((d, i) => (
          <li key={i}>
            <p>
              {d.title || '（題なし）'}
              <span className="ml-3 text-xs text-gray-500">{d.lang}</span>
            </p>
            <pre className="my-3 overflow-x-auto font-mono leading-relaxed">
              {d.code}
            </pre>
            <p className="text-gray-400">規則：{d.rule}</p>
            <p className="text-gray-400">事実：{d.fact}</p>
            {i === made.pick ? (
              <p className="mt-2 text-xs text-gray-500">いま選ばれている案</p>
            ) : (
              open && (
                <button
                  type="button"
                  disabled={Boolean(busy)}
                  onClick={async () => {
                    if (await act('pick', () => pick(id, i))) router.refresh();
                  }}
                  className={`${button} mt-3`}
                >
                  この案にする
                </button>
              )
            )}
          </li>
        ))}
      </ol>
      <Problem text={error} />
      <div className="mt-12 space-y-2 text-xs leading-loose text-gray-500">
        <p>{made.why}</p>
        <p>規則と事実はモデルの説明で、実行や出典では確かめていない。</p>
        <p>
          {made.day}　{made.model}　プロンプト{' '}
          {made.prompt ? `保存 ${made.prompt}` : '第1版'}
          {made.seed && `　材料：${made.seed}`}
        </p>
        <p>渡した言語：{made.langs.join('、')}</p>
        <p>見せた作品：{made.shown.join('、')}</p>
      </div>
    </section>
  );
}

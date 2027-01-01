'use client';

import { useRouter } from 'next/navigation';
import type { Made } from '#/lib/db';
import { asKind, KINDS } from '#/lib/kind';
import { pick } from './actions';
import { button, Problem, useAct } from './ui';

// 百万トークンあたりのドル（2026年12月の定価）。ほかのモデルでは費用を出さない。
const PRICE: Record<string, { in: number; out: number }> = {
  'claude-opus-5-6': { in: 4, out: 20 },
};
function cost({ model, tokens }: Made) {
  if (!tokens) return '';
  const price = PRICE[model];
  const n = (t: number) => t.toLocaleString('ja-JP');
  const used = `入力 ${n(tokens.in)}、出力 ${n(tokens.out)} トークン`;
  if (!price) return used;
  const dollars = (tokens.in * price.in + tokens.out * price.out) / 1e6;
  return `${used}（約 ${dollars.toFixed(2)} ドル）`;
}

/** 生成されたものの来歴。渡したもの、返ってきた案、選んだ理由。 */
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
      <h2 className="mb-6 text-gray-400">{made.drafts.length}つの案</h2>
      <ol className="space-y-12">
        {made.drafts.map((d, i) => (
          <li key={i}>
            <p>
              {d.title || '（題なし）'}
              <span className="ml-3 text-xs text-gray-500">{d.lang}</span>
            </p>
            {d.code && (
              <pre className="my-3 overflow-x-auto font-mono leading-relaxed">
                {d.code}
              </pre>
            )}
            {open && d.photo && (
              <img
                src={`/log/photo/${d.photo}`}
                alt="もとにした写真"
                loading="lazy"
                onError={(e) => (e.currentTarget.hidden = true)}
                className="my-3 h-24 rounded"
              />
            )}
            {d.rule && <p className="text-gray-400">規則：{d.rule}</p>}
            <p className="text-gray-400">事実：{d.fact}</p>
            <p className="text-xs text-gray-500">
              {d.photo ? '写真をもとにした案' : '写真は使っていない案'}
            </p>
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
        <p>
          規則や事実は、渡した材料と、モデルがもともと持っている知識から書いたもの。ネットの検索も、実行や出典での確認もしていない。
        </p>
        <p>
          {made.day}　{made.model}　{KINDS[asKind(made.kind)]}のプロンプト{' '}
          {made.prompt ? `保存 ${made.prompt}` : '第1版'}
          {made.seed && `　材料：${made.seed}`}
        </p>
        {made.photos !== undefined && <p>見せた写真：{made.photos} 枚</p>}
        {made.langs.length > 0 && <p>渡した言語：{made.langs.join('、')}</p>}
        {made.shown.length > 0 && <p>見せた作品：{made.shown.join('、')}</p>}
        {made.tokens && <p>使った量：{cost(made)}</p>}
      </div>
    </section>
  );
}

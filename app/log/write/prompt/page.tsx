import { isOwner } from '#/lib/auth';
import { asKind, KINDS, type Kind } from '#/lib/kind';
import { generated, prompts } from '#/lib/poet';
import { FadeLink } from '#/ui/fade-link';
import { formatDay } from '#/ui/log-post';
import { PromptEditor } from './prompt-editor';

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ kind?: string }>;
}) {
  if (!(await isOwner())) return null;
  const kind = asKind((await searchParams).kind);
  const [versions, past] = await Promise.all([prompts(kind), generated(kind)]);
  return (
    <>
      <nav className="mb-6 flex gap-6 text-sm">
        {(Object.keys(KINDS) as Kind[]).map((k) => (
          <FadeLink
            key={k}
            href={`/log/write/prompt?kind=${k}`}
            className={k === kind ? 'text-white' : 'text-gray-500'}
          >
            {KINDS[k]}
          </FadeLink>
        ))}
      </nav>
      <PromptEditor
        key={`${kind}-${versions[0].id}`}
        kind={kind}
        text={versions[0].text}
      />
      <h2 className="mb-6 mt-24 text-sm text-gray-400">これまでの版</h2>
      <ul className="space-y-4 text-sm">
        {versions.map((v, i) => {
          const made = past.filter((p) => p.made.prompt === v.id);
          const kept = made.filter((p) => p.published_at).length;
          const dropped = made.filter((p) => p.dropped_at).length;
          return (
            <li key={v.id}>
              <details>
                <summary className="cursor-pointer">
                  第{versions.length - i}版
                  <span className="ml-3 text-xs text-gray-500">
                    {v.created_at && `${formatDay(v.created_at)}　`}生成{' '}
                    {made.length}　採った {kept}　捨てた {dropped}
                  </span>
                </summary>
                <pre className="mt-3 whitespace-pre-wrap font-sans leading-loose text-gray-400">
                  {v.text}
                </pre>
              </details>
            </li>
          );
        })}
      </ul>
    </>
  );
}

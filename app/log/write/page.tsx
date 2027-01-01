import { isOwner } from '#/lib/auth';
import { drafts } from '#/lib/db';
import { publicKey } from '#/lib/push';
import { seen } from '#/lib/seen';
import { FadeLink } from '#/ui/fade-link';
import { codeSrc, formatDay } from '#/ui/log-post';
import { Editor } from './editor';
import { Generate } from './generate';
import { Phone } from './phone';

export default async function Page() {
  // layout の確認は表示のためのもの。中身を読む側でも必ず確かめる。
  if (!(await isOwner())) return null;
  const [posts, arrived] = await Promise.all([drafts(), seen()]);
  return (
    <>
      <p className="mb-4 text-right text-xs">
        <FadeLink href="/log" className="text-gray-400 hover:opacity-50">
          公開したもの →
        </FadeLink>
      </p>
      <Editor />

      <section className="mt-24">
        <h2 className="mb-6 text-sm text-gray-400">下書きをつくる</h2>
        <Generate photos={arrived.map((s) => s.key)} />
      </section>

      <section id="drafts" className="mt-24 scroll-mt-8">
        <h2 className="mb-6 text-sm text-gray-400">下書き {posts.length}</h2>
        <ul className="space-y-10">
          {posts.map((p) => (
            <li key={p.id}>
              <FadeLink
                href={`/log/write/${p.id}`}
                className="block hover:opacity-70"
              >
                {p.body && (
                  <p className="mb-3 line-clamp-3 whitespace-pre-wrap">
                    {p.body}
                  </p>
                )}
                {(p.code || p.photos.length > 0) && (
                  <img
                    src={p.code ? codeSrc(p) : `/log/photo/${p.photos[0]}`}
                    alt={p.code}
                    loading="lazy"
                    className="mb-3 max-h-80 max-w-full rounded-lg"
                  />
                )}
                <p className="text-xs text-gray-500">
                  {[
                    formatDay(p.created_at),
                    p.lang,
                    p.made && '生成',
                    p.photos.length && `写真 ${p.photos.length}`,
                  ]
                    .filter(Boolean)
                    .join('　')}
                </p>
              </FadeLink>
            </li>
          ))}
        </ul>
      </section>

      <Phone publicKey={await publicKey()} />
    </>
  );
}

import type { Metadata } from 'next';
import { isOwner } from '#/lib/auth';
import { PAGE, published } from '#/lib/db';
import { t } from '#/lib/i18n';
import { BackLink } from '#/ui/back-link';
import { FadeLink } from '#/ui/fade-link';
import { LogPost } from '#/ui/log-post';

export const metadata: Metadata = { title: 'log' };
export const dynamic = 'force-dynamic';

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ p?: string }>;
}) {
  const page = Math.max(1, Math.trunc(Number((await searchParams).p)) || 1);
  const [posts, owner] = await Promise.all([published(page), isOwner()]);

  return (
    <div className="min-h-[100svh]">
      <BackLink />
      <div className="mx-auto max-w-2xl px-6 py-24 md:px-12">
        <header className="mb-16 flex items-baseline justify-between">
          <h1 className="text-xl text-white">log</h1>
          {owner && (
            <FadeLink
              href="/log/write"
              className="text-sm text-gray-400 hover:opacity-50"
            >
              書く
            </FadeLink>
          )}
        </header>
        {posts.length === 0 && (
          <p className="text-sm text-gray-400">
            {t('Nothing yet.', 'まだ何もありません。')}
          </p>
        )}
        <div className="space-y-20">
          {posts.slice(0, PAGE).map((post) => (
            <LogPost
              key={post.id}
              post={post}
              href={`/log/${post.id}`}
              owner={owner}
            />
          ))}
        </div>
        <nav className="mt-24 flex justify-between text-xs text-gray-400">
          <span>
            {page > 1 && (
              <a href={`/log?p=${page - 1}`} className="hover:opacity-50">
                {t('← newer', '← 新しい')}
              </a>
            )}
          </span>
          {posts.length > PAGE && (
            <a href={`/log?p=${page + 1}`} className="hover:opacity-50">
              {t('older →', '古い →')}
            </a>
          )}
        </nav>
      </div>
    </div>
  );
}

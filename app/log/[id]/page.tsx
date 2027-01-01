import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { isOwner } from '#/lib/auth';
import { find } from '#/lib/db';
import { t } from '#/lib/i18n';
import { BackLink } from '#/ui/back-link';
import { FadeLink } from '#/ui/fade-link';
import { codeSrc, formatDay, LogPost } from '#/ui/log-post';

type Props = { params: Promise<{ id: string }> };

const get = cache(async (id: string) => {
  const post = await find(id);
  if (!post?.published_at) notFound();
  return { ...post, published_at: post.published_at };
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await get((await params).id);
  const title =
    post.body.split('\n')[0].slice(0, 60) || formatDay(post.published_at);
  const image = post.code
    ? `${codeSrc(post)}&card`
    : post.photos.length
    ? `/log/photo/${post.photos[0]}`
    : '/images/og.jpg';
  const description = post.body.slice(0, 160) || post.code.slice(0, 160);
  return {
    title,
    description,
    openGraph: { title, description, images: [image] },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

export default async function Page({ params }: Props) {
  const post = await get((await params).id);
  return (
    <div className="min-h-[100svh]">
      <BackLink href="/log" />
      <div className="mx-auto max-w-2xl px-6 py-24 md:px-12">
        <LogPost post={post} />
        {post.code && (
          <details className="mt-12">
            <summary className="cursor-pointer text-xs text-gray-400 hover:opacity-50">
              {t('Code as text', 'コードを文字で読む')}
            </summary>
            <pre className="mt-4 overflow-x-auto font-mono text-sm leading-relaxed text-gray-300">
              {post.code}
            </pre>
          </details>
        )}
        {(await isOwner()) && (
          <FadeLink
            href={`/log/write/${post.id}`}
            className="mt-12 inline-block text-xs text-gray-400 hover:opacity-50"
          >
            直す
          </FadeLink>
        )}
      </div>
    </div>
  );
}

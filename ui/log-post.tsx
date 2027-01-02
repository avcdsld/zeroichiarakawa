import { Fragment } from 'react';
import type { Post } from '#/lib/db';
import { t } from '#/lib/i18n';
import { CodeCard } from '#/ui/code-card';
import { FadeLink } from '#/ui/fade-link';
import { Share } from '#/ui/share';

export const codeSrc = (p: Post) => {
  // 直したあとに古い画像が残らないよう、中身から作った番号を付ける。
  let v = 0;
  for (const c of p.look + p.code) v = (v * 31 + c.charCodeAt(0)) >>> 0;
  return `/log/${p.id}/code.png?v=${v.toString(36)}`;
};

export const formatDay = (d: Date) =>
  new Intl.DateTimeFormat('ja-JP', {
    timeZone: 'Asia/Tokyo',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  })
    .format(d)
    .replace(/\//g, '.');

function Linked({ text }: { text: string }) {
  return (
    <>
      {text.split(/(https?:\/\/[^\s<>"'）」]+)/).map((part, i) =>
        i % 2 ? (
          <a
            key={i}
            href={part}
            target="_blank"
            rel="noreferrer"
            className="break-all underline decoration-gray-600 underline-offset-4 hover:opacity-70"
          >
            {part.replace(/^https?:\/\//, '')}
          </a>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

// 写真の大きさは前もってはわからないので <img> のまま置く。
export function LogPost({
  post,
  href,
  owner,
}: {
  post: Post;
  href?: string;
  owner: boolean;
}) {
  const photos = post.photos.map((id) => `/log/photo/${id}`);
  const day = post.published_at && formatDay(post.published_at);
  return (
    <article>
      {post.body && (
        <p className="mb-4 whitespace-pre-wrap text-base leading-loose text-gray-300">
          <Linked text={post.body} />
        </p>
      )}
      <div className="mb-4 space-y-4 empty:hidden">
        {post.code && <CodeCard code={post.code} look={post.look} />}
        {photos.map((src) => (
          <img
            key={src}
            src={src}
            alt=""
            loading="lazy"
            className="max-h-[80vh] max-w-full rounded-lg"
          />
        ))}
      </div>
      {post.gloss && (
        <details className="mb-4">
          <summary className="w-fit cursor-pointer text-xs text-gray-400 hover:opacity-50">
            {t('Notes', '補足')}
          </summary>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-loose text-gray-400">
            <Linked text={post.gloss} />
          </p>
        </details>
      )}
      <p className="flex flex-wrap gap-x-4 text-xs text-gray-500">
        {href ? (
          <FadeLink href={href} className="hover:opacity-50">
            {day}
          </FadeLink>
        ) : (
          <span>{day}</span>
        )}
        {post.lang && <span>{post.lang}</span>}
        {post.made && <span>生成：{post.made.model}</span>}
        {/* 本人には、下の「画像を保存」がある。 */}
        {post.code && !owner && (
          <a
            href={codeSrc(post)}
            download={`log-${post.id}.png`}
            className="hover:opacity-50"
          >
            {t('Save as image', '画像で保存')}
          </a>
        )}
        {owner && (
          <FadeLink
            href={`/log/write/${post.id}`}
            className="text-gray-300 underline underline-offset-4 hover:opacity-50"
          >
            直す
          </FadeLink>
        )}
      </p>
      {owner && (
        <Share
          name={`log-${post.id}`}
          text={post.body}
          images={[...(post.code ? [codeSrc(post)] : []), ...photos]}
        />
      )}
    </article>
  );
}

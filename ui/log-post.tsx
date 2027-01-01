import { Fragment } from 'react';
import type { Post } from '#/lib/db';
import { FadeLink } from '#/ui/fade-link';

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

// 画像の大きさは中身で決まり、前もってはわからないので <img> のまま置く。
export function LogPost({
  post,
  href,
  owner,
}: {
  post: Post;
  href?: string;
  owner: boolean;
}) {
  const images = [
    ...(post.code ? [{ src: codeSrc(post), alt: post.code }] : []),
    ...post.photos.map((id) => ({ src: `/log/photo/${id}`, alt: '' })),
  ];
  const day = post.published_at && formatDay(post.published_at);
  return (
    <article>
      {post.body && (
        <p className="mb-4 whitespace-pre-wrap text-base leading-loose text-gray-300">
          <Linked text={post.body} />
        </p>
      )}
      {images.length > 0 && (
        <div className="mb-4 space-y-4">
          {images.map(({ src, alt }) => (
            <img
              key={src}
              src={src}
              alt={alt}
              loading="lazy"
              className="max-h-[80vh] max-w-full rounded-lg"
            />
          ))}
        </div>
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
        {owner && (
          <FadeLink
            href={`/log/write/${post.id}`}
            className="text-gray-300 underline underline-offset-4 hover:opacity-50"
          >
            直す
          </FadeLink>
        )}
      </p>
    </article>
  );
}

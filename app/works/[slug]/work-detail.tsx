'use client';

import type { CSSProperties } from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { menuData, type Photo } from '#/lib/menu-data';
import { t, TBlock } from '#/lib/i18n';
import { workDetailWidth } from '#/lib/work-image';
import { BackLink } from '#/ui/back-link';
import { FadeLink } from '#/ui/fade-link';

// Where a link leads, shown small beside its name. Pages and files of this site
// need no such notice.
function linkHost(url: string) {
  if (url.startsWith('/')) return null;
  const host = new URL(url).hostname.replace(/^www\./, '');
  return host === 'zeroichiarakawa.com' ? null : host;
}

// Centred on the text column and, from md up, wider than it. From xl the corner
// links stay on screen, so the image leaves them their margin.
function WorkFigure({
  photo,
  alt,
  priority,
}: {
  photo: Photo;
  alt: string;
  priority?: boolean;
}) {
  const width = workDetailWidth(photo.width, photo.height);
  return (
    <figure
      className="relative left-1/2 mb-16 w-full -translate-x-1/2 md:w-[min(var(--photo-width),100vw-6rem)] xl:w-[min(var(--photo-width),100vw-17rem)]"
      style={{ '--photo-width': `${width}px` } as CSSProperties}
    >
      <div className="bg-gray-1000">
        <Image
          src={photo.src}
          alt={alt}
          width={photo.width}
          height={photo.height}
          sizes={`(min-width: 768px) ${width}px, 100vw`}
          priority={priority}
          className="w-full"
          style={{ height: 'auto' }}
        />
      </div>
      {photo.caption && (
        <figcaption className="mt-3 text-xs text-gray-400">
          {t(photo.caption, photo.captionJa ?? photo.caption)}
        </figcaption>
      )}
    </figure>
  );
}

// Text between ``` fences is rendered as a code block, the rest as prose.
function Description({ text }: { text: string }) {
  const parts = text.split('```');
  return (
    <div className="mb-16">
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <pre
            key={i}
            className="my-8 overflow-x-auto border-l border-gray-800 pl-6 font-mono text-xs leading-loose text-gray-300"
          >
            {part.replace(/^\n/, '').replace(/\n$/, '')}
          </pre>
        ) : (
          <p
            key={i}
            className="whitespace-pre-wrap text-base leading-loose text-gray-300"
          >
            {part.replace(/^\n/, '').replace(/\n$/, '')}
          </p>
        ),
      )}
    </div>
  );
}

// Only works with their own page take part in the prev/next walk; the external
// ones would drop the reader out of the site.
const works = (menuData.find((s) => s.name === 'Works')?.items ?? []).filter(
  (item) => item.slug,
);

export function WorkDetail({
  slug,
  image,
}: {
  slug: string;
  image: Photo | null;
}) {
  const index = works.findIndex((item) => item.slug === 'works/' + slug);
  const menuItem = works[index];
  if (!menuItem) {
    notFound();
  }

  const previous = works[index - 1];
  const next = works[index + 1];
  const title = menuItem.nameJa
    ? t(menuItem.name, menuItem.nameJa)
    : menuItem.name;

  return (
    <div className="min-h-[100svh]">
      <BackLink />

      {/* Content */}
      <div className="mx-auto max-w-3xl px-6 py-24 md:px-12">
        <header className="mb-16">
          <h1 className="text-2xl text-white md:text-[28px]">{title}</h1>
          {menuItem.year && (
            <p className="mt-2 text-sm text-gray-400">{menuItem.year}</p>
          )}
        </header>

        {image && <WorkFigure photo={image} alt={menuItem.name} priority />}

        {menuItem.photos?.map((photo) => (
          <WorkFigure key={photo.src} photo={photo} alt={menuItem.name} />
        ))}

        {menuItem.description && (
          <TBlock
            en={<Description text={menuItem.description} />}
            ja={
              <Description
                text={menuItem.descriptionJa ?? menuItem.description}
              />
            }
          />
        )}

        {menuItem.links && (
          <ul className="space-y-3 border-t border-gray-800 pt-8">
            {menuItem.links.map(({ url, label, labelJa }) => (
              <li key={url}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-wrap items-baseline gap-x-3 text-sm text-gray-300 transition-opacity hover:opacity-50"
                >
                  <span>{t(label, labelJa)} ↗</span>
                  {linkHost(url) && (
                    <span className="text-xs text-gray-500">
                      {linkHost(url)}
                    </span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        )}

        {(previous || next) && (
          <nav className="mt-24 flex justify-between gap-6 border-t border-gray-800 pt-8 text-sm">
            {previous ? (
              <FadeLink
                href={`/${previous.slug}`}
                className="text-gray-400 transition-opacity hover:opacity-50"
              >
                ←{' '}
                {previous.nameJa
                  ? t(previous.name, previous.nameJa)
                  : previous.name}
              </FadeLink>
            ) : (
              <span />
            )}
            {next && (
              <FadeLink
                href={`/${next.slug}`}
                className="text-right text-gray-400 transition-opacity hover:opacity-50"
              >
                {next.nameJa ? t(next.name, next.nameJa) : next.name} →
              </FadeLink>
            )}
          </nav>
        )}
      </div>
    </div>
  );
}

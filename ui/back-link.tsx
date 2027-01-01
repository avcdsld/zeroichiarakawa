'use client';

import { t } from '#/lib/i18n';
import { FadeLink } from '#/ui/fade-link';

// Top-left "back" affordance shared by every page that stands on its own (work
// detail, diary, CV). It follows the reader only where the margin is wide enough
// to hold it (xl); on narrower screens it would sit on top of the text. The
// padding is there to be tapped, and is subtracted from the offset.
export function BackLink({ href = '/' }: { href?: string }) {
  return (
    <FadeLink
      href={href}
      back
      className="absolute left-3 top-3 z-50 p-3 text-sm text-gray-400 transition-opacity hover:opacity-50 md:left-9 md:top-9 xl:fixed"
    >
      {t('← back', '← 戻る')}
    </FadeLink>
  );
}

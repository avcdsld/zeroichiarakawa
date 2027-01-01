import type { Item } from '#/lib/menu-data';

// Convention: /images/<slug>.jpg is the full-size image for the detail page.
// An item may also name its own file (e.g. a short animated GIF), which is
// meant as the card teaser.
export function workCardImage(item: Item): string | null {
  if (item.image) {
    return item.image;
  }
  const slug = item.slug.replace('works/', '');
  return slug ? `/images/${slug}.jpg` : null;
}

// Cards sit in a 1/2/3-column grid inside max-w-5xl.
export const WORK_CARD_SIZES =
  '(min-width: 1024px) 320px, (min-width: 640px) 45vw, 90vw';

// The first work takes the whole row.
export const WORK_LEAD_SIZES = '(min-width: 1024px) 976px, 95vw';

// Images on a detail page reach past the text, as far as three limits allow:
// the page (1104px), the height of a laptop screen (720px), so that a whole
// image can be seen at once, and the file's own pixels. They never get narrower
// than the text column (672px).
export function workDetailWidth(width: number, height: number): number {
  return Math.round(
    Math.max(672, Math.min(1104, width, (720 * width) / height)),
  );
}

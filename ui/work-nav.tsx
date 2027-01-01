import { menuData, type Item } from '#/lib/menu-data';
import { t } from '#/lib/i18n';
import { FadeLink } from '#/ui/fade-link';

// Only works with their own page take part in the prev/next walk; the external
// ones would drop the reader out of the site.
const works = (menuData.find((s) => s.name === 'Works')?.items ?? []).filter(
  (item) => item.slug,
);

const linkClass = 'text-gray-400 transition-opacity hover:opacity-50';

function title(item: Item) {
  return item.nameJa ? t(item.name, item.nameJa) : item.name;
}

// The foot of every work's page: the neighbouring works, and the list they are
// part of.
export function WorkNav({ slug }: { slug: string }) {
  const index = works.findIndex((item) => item.slug === 'works/' + slug);
  const previous = works[index - 1];
  const next = works[index + 1];

  return (
    <nav className="mt-24 grid grid-cols-[auto_auto] justify-between gap-x-6 gap-y-8 border-t border-gray-800 pt-8 text-sm sm:grid-cols-[1fr_auto_1fr]">
      <div>
        {previous && (
          <FadeLink href={`/${previous.slug}`} sibling className={linkClass}>
            ←&nbsp;{title(previous)}
          </FadeLink>
        )}
      </div>
      <div className="order-last col-span-2 text-center sm:order-none sm:col-span-1">
        <FadeLink href="/#works" className={linkClass}>
          {t('All works', '作品一覧')}
        </FadeLink>
      </div>
      <div className="text-right">
        {next && (
          <FadeLink href={`/${next.slug}`} sibling className={linkClass}>
            {title(next)}&nbsp;→
          </FadeLink>
        )}
      </div>
    </nav>
  );
}

import type { Metadata, Viewport } from 'next';
import { isOwner } from '#/lib/auth';
import { BackLink } from '#/ui/back-link';
import { login } from './actions';

export const metadata: Metadata = {
  title: '書く',
  robots: { index: false, follow: false },
  // ホーム画面に置くと、ここから先が一つのアプリとして開く。
  manifest: '/log.webmanifest',
  appleWebApp: { title: 'log', statusBarStyle: 'black' },
  icons: { icon: '/icon.png', apple: '/images/log-180.png' },
};
export const viewport: Viewport = { themeColor: '#0a0a0b' };
export const dynamic = 'force-dynamic';
// 生成は一分前後かかる。
export const maxDuration = 300;

const missing = ['DATABASE_URL', 'LOG_PASSWORD'].filter((k) => !process.env[k]);

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-[100svh]" lang="ja">
      <BackLink href="/log" />
      <div className="mx-auto max-w-2xl px-6 py-24 text-gray-300 md:px-12">
        {missing.length > 0 ? (
          <p className="text-sm leading-loose">
            環境変数 {missing.join(' と ')} を設定すると使えます。
          </p>
        ) : (await isOwner()) ? (
          children
        ) : (
          <form action={login} className="flex gap-3">
            <input
              type="password"
              name="password"
              aria-label="合言葉"
              placeholder="合言葉"
              autoComplete="current-password"
              required
              className="min-w-0 flex-1 rounded border border-gray-700 bg-transparent px-3 py-2"
            />
            <button className="rounded border border-gray-500 px-4 py-2 text-sm hover:opacity-70">
              入る
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

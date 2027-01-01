import { isOwner } from '#/lib/auth';
import { codeImage } from '#/lib/code-image';
import { find } from '#/lib/db';

// 画像は保存しない。コードから毎回組み、公開済みのものだけ CDN に一日置く。
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const post = await find((await params).id);
  if (!post?.code || !(post.published_at || (await isOwner())))
    return new Response(null, { status: 404 });
  const card = new URL(request.url).searchParams.has('card');
  const image = await codeImage(
    post.code,
    post.look,
    card ? { width: 1200, height: 630 } : undefined,
  );
  image.headers.set(
    'Cache-Control',
    post.published_at
      ? 'public, max-age=86400, s-maxage=86400'
      : 'private, no-store',
  );
  return image;
}

import { isOwner } from '#/lib/auth';
import { db } from '#/lib/db';

export async function GET(
  _: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const sql = await db();
  const [photo] =
    sql && /^\d{1,9}$/.test(id)
      ? await sql<{ bytes: Buffer; open: boolean }[]>`
          select bytes, shown and published_at is not null as open
          from photo join post on post.id = post_id where photo.id = ${id}`
      : [];
  if (!photo || !(photo.open || (await isOwner())))
    return new Response(null, { status: 404 });
  return new Response(new Uint8Array(photo.bytes), {
    headers: {
      'Content-Type': 'image/jpeg',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': photo.open
        ? 'public, max-age=86400, s-maxage=86400'
        : 'private, no-store',
    },
  });
}

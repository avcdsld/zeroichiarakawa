import sharp from 'sharp';
import { isOwner } from '#/lib/auth';
import { addSeen, seenBytes, small } from '#/lib/seen';

/** Android アプリが、撮った写真を一枚ずつ送ってくる。 */
export async function POST(request: Request) {
  if (!(await isOwner())) return new Response(null, { status: 401 });
  const query = new URL(request.url).searchParams;
  const id = query.get('id') ?? '';
  const taken = Number(query.get('taken'));
  const bytes = Buffer.from(await request.arrayBuffer());
  const format = await sharp(bytes)
    .metadata()
    .then((m) => m.format)
    .catch(() => null);
  if (!/^\d{1,19}$/.test(id) || !(taken > 0) || format !== 'jpeg')
    return new Response(null, { status: 400 });
  await addSeen(`${taken}-${id}`, new Date(taken), bytes);
  return new Response(null, { status: 204 });
}

/** 何が届いているかを、本人にだけ見せる。 */
export async function GET(request: Request) {
  if (!(await isOwner())) return new Response(null, { status: 401 });
  const bytes = await seenBytes(
    new URL(request.url).searchParams.get('key') ?? '',
  );
  if (!bytes) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(await small(bytes)), {
    headers: {
      'Content-Type': 'image/jpeg',
      'Cache-Control': 'private, max-age=172800, immutable',
    },
  });
}

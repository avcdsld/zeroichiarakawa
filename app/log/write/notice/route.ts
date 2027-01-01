import { isOwner } from '#/lib/auth';
import { generated, today } from '#/lib/poet';
import { announce } from '#/lib/push';

const hour = () =>
  Number(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Tokyo',
      hour: '2-digit',
    }).format(new Date()),
  );

// Android アプリが一時間おきに尋ねる。key が前と違っていて title があれば、通知が出る。
export async function GET() {
  if (!(await isOwner())) return new Response(null, { status: 401 });
  const day = today();
  const post = (await generated()).find((p) => p.made.auto);
  const answer =
    post?.made.day === day
      ? post.published_at || post.dropped_at
        ? { key: '' }
        : { key: String(post.id), ...announce(post) }
      : // 朝の生成は六時台に動く。八時になってもなければ、動かなかったということ。
      hour() >= 8
      ? {
          key: day,
          title: '今日の下書きはありません',
          body: '朝の生成が動かなかったようです。',
          url: '/log/write',
        }
      : { key: '' };
  return Response.json(answer, { headers: { 'Cache-Control': 'no-store' } });
}

import { isOwner } from '#/lib/auth';
import { morning, today } from '#/lib/poet';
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
  const posts = await morning();
  const open = posts.filter((p) => !p.published_at && !p.dropped_at);
  const answer = posts.length
    ? { key: posts.map((p) => p.id).join(), ...(open.length && announce(open)) }
    : // 朝の生成は六時台に動く。八時になってもなければ、動かなかったということ。
    hour() >= 8
    ? {
        key: today(),
        title: '今日の下書きはありません',
        body: '朝の生成が動かなかったようです。',
        url: '/log/write',
      }
    : { key: '' };
  return Response.json(answer, { headers: { 'Cache-Control': 'no-store' } });
}

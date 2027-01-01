import { isCron } from '#/lib/auth';
import { find } from '#/lib/db';
import { generated, generate, today } from '#/lib/poet';
import { notify } from '#/lib/push';

export const maxDuration = 300;

// 毎朝 vercel.json の cron から呼ばれ、下書きを一篇だけ置いて知らせる。公開はしない。
export async function GET(request: Request) {
  if (!isCron(request)) return new Response(null, { status: 401 });
  const day = today();
  if ((await generated()).some((p) => p.made.auto && p.made.day === day))
    return Response.json({ skipped: day });
  try {
    const id = await generate('', true);
    const post = await find(String(id));
    await notify({
      title: post?.body || '今日の下書き',
      body: post?.code ?? '',
      url: `/log/write/${id}`,
    });
    return Response.json({ id });
  } catch (e) {
    await notify({
      title: '今日の下書きはできませんでした',
      body: e instanceof Error ? e.message : String(e),
      url: '/log/write',
    });
    throw e;
  }
}

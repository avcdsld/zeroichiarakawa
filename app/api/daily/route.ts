import { isCron } from '#/lib/auth';
import { generated, generate, today } from '#/lib/poet';

export const maxDuration = 300;

// 毎朝 vercel.json の cron から呼ばれ、下書きを一篇だけ置く。公開はしない。
export async function GET(request: Request) {
  if (!isCron(request)) return new Response(null, { status: 401 });
  const day = today();
  if ((await generated()).some((p) => p.made.auto && p.made.day === day))
    return Response.json({ skipped: day });
  return Response.json({ id: await generate('', true) });
}

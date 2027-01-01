import { isCron } from '#/lib/auth';
import { KINDS, type Kind } from '#/lib/kind';
import { generate, morning, Nothing } from '#/lib/poet';
import { announce, notify } from '#/lib/push';
import { seen } from '#/lib/seen';

export const maxDuration = 300;

// 毎朝 vercel.json の cron から呼ばれ、下書きを置いて知らせる。公開はしない。
// つぶやきは写真から書くので、写真が届いていない朝と、
// 取り上げるもののない朝は、コード詩だけになる。
export async function GET(request: Request) {
  if (!isCron(request)) return new Response(null, { status: 401 });
  if ((await morning()).length) return Response.json({ skipped: true });
  const kinds: Kind[] = (await seen()).length ? ['poem', 'note'] : ['poem'];
  const failed: string[] = [];
  await Promise.all(
    kinds.map((kind) =>
      generate(kind, '', true).catch(async (e) => {
        if (e instanceof Nothing) return console.log(e.message);
        console.error(e);
        failed.push(kind);
        await notify({
          title: `今日の${KINDS[kind]}はできませんでした`,
          body: e instanceof Error ? e.message : String(e),
          url: '/log/write',
        });
      }),
    ),
  );
  const posts = await morning();
  if (posts.length) await notify(announce(posts));
  return Response.json(
    { ids: posts.map((p) => p.id), failed },
    { status: failed.length ? 500 : 200 },
  );
}

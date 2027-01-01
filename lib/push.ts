import { generateVAPIDKeys, sendNotification } from 'web-push';
import type { PushSubscription } from 'web-push';
import { db, type Post } from './db';

export type Device = PushSubscription;
export type Notice = { title: string; body: string; url: string };

// 送り主であることを示す鍵。最初に使うときに作り、以後はずっと同じものを使う。
// 途中で変えると、登録済みの端末には届かなくなる。
async function keys() {
  const sql = await db();
  if (!sql) throw new Error('DATABASE_URL がありません');
  const read = () =>
    sql<
      { public: string; private: string }[]
    >`select public, private from push_key`;
  const [key] = await read();
  if (key) return key;
  const made = generateVAPIDKeys();
  await sql`insert into push_key (public, private)
    values (${made.publicKey}, ${made.privateKey}) on conflict do nothing`;
  return (await read())[0];
}

/** 朝の下書きを知らせる文面。 */
export const announce = (post: Post): Notice => ({
  title: post.body || '今日の下書き',
  body: post.code,
  url: `/log/write/${post.id}`,
});

export const publicKey = async () => (await keys()).public;

export async function send(device: Device, notice: Notice) {
  const key = await keys();
  await sendNotification(device, JSON.stringify(notice), {
    vapidDetails: {
      subject: 'https://zeroichiarakawa.com',
      publicKey: key.public,
      privateKey: key.private,
    },
    TTL: 60 * 60 * 12,
    timeout: 10_000,
  });
}

/** 登録された端末すべてに知らせる。届かなくても、呼んだ側の処理は止めない。 */
export async function notify(notice: Notice) {
  try {
    const sql = await db();
    if (!sql) return;
    const devices = await sql<{ device: Device }[]>`select device from device`;
    await Promise.all(
      devices.map(({ device }) =>
        send(device, notice).catch(async (e) => {
          // 404 と 410 は、アプリが消されるなどして宛先がもうないという返事。
          if (e.statusCode === 404 || e.statusCode === 410)
            await sql`delete from device where endpoint = ${device.endpoint}`;
          else console.error(e);
        }),
      ),
    );
  } catch (e) {
    console.error(e);
  }
}

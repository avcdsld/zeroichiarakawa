import { createHmac, timingSafeEqual } from 'crypto';
import { cookies } from 'next/headers';

const COOKIE = 'log';

const sign = (key: string, text: string) =>
  createHmac('sha256', key).update(text).digest();

const same = (a: string, b: string) =>
  timingSafeEqual(sign('compare', a), sign('compare', b));

// 合言葉を変えると、それまでのログインはすべて無効になる。
const token = (password: string) => sign(password, 'owner').toString('hex');

export async function isOwner(): Promise<boolean> {
  const password = process.env.LOG_PASSWORD;
  const given = (await cookies()).get(COOKIE)?.value;
  return Boolean(password && given && same(given, token(password)));
}

// Server Action は誰でも呼べる入口なので、書き込む処理は必ずこれを通す。
export async function assertOwner() {
  if (!(await isOwner())) throw new Error('ログインが必要です');
}

export async function enter(given: string): Promise<boolean> {
  const password = process.env.LOG_PASSWORD;
  if (!password || !same(given, password)) {
    await new Promise((r) => setTimeout(r, 1000));
    return false;
  }
  (await cookies()).set(COOKIE, token(password), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
  });
  return true;
}

export function isCron(request: Request): boolean {
  const secret = process.env.CRON_SECRET;
  const given = request.headers.get('authorization') ?? '';
  return Boolean(secret && same(given, `Bearer ${secret}`));
}

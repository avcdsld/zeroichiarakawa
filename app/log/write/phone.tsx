'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { addDevice, removeDevice } from './actions';
import { inApp } from './recent';
import { button, Problem, useAct } from './ui';

const bytes = (base64url: string) =>
  Uint8Array.from(atob(base64url.replace(/-/g, '+').replace(/_/g, '/')), (c) =>
    c.charCodeAt(0),
  );

/** ホーム画面から開いて使うための部分。朝の下書きの通知を入れ切りする。 */
export function Phone({ publicKey }: { publicKey: string }) {
  const router = useRouter();
  const { busy, error, act } = useAct();
  const worker = useRef<ServiceWorkerRegistration>();
  const [state, setState] = useState<'' | 'none' | 'off' | 'on' | 'denied'>('');

  useEffect(() => {
    // Android アプリの中では、アプリが自分で通知を出す。
    if (inApp()) return;
    (async () => {
      if (!('serviceWorker' in navigator)) return setState('none');
      const reg = await navigator.serviceWorker.register('/log-sw.js', {
        scope: '/log',
      });
      worker.current = reg;
      // iPhone では、ホーム画面のアイコンから開いたときだけ pushManager がある。
      if (!reg.pushManager) return setState('none');
      if (Notification.permission === 'denied') return setState('denied');
      const device = await reg.pushManager.getSubscription();
      // 端末だけが登録を覚えていることがあるので、開くたびに書き直しておく。
      if (device) await addDevice(JSON.stringify(device), false);
      setState(device ? 'on' : 'off');
    })().catch(() => setState('none'));
  }, []);

  // アプリとして開くと再読み込みのボタンがない。戻ってきたときに一覧を新しくする。
  useEffect(() => {
    const wake = () => {
      if (document.visibilityState === 'visible') router.refresh();
    };
    document.addEventListener('visibilitychange', wake);
    return () => document.removeEventListener('visibilitychange', wake);
  }, [router]);

  async function turnOn() {
    const done = await act('on', async () => {
      try {
        const device = await worker.current!.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: bytes(publicKey),
        });
        return await addDevice(JSON.stringify(device), true);
      } catch {
        return { error: '通知を許可できませんでした' };
      }
    });
    if (done) setState('on');
    else if (Notification.permission === 'denied') setState('denied');
  }

  async function turnOff() {
    const device = await worker.current!.pushManager.getSubscription();
    if (device) {
      if (!(await act('off', () => removeDevice(device.endpoint)))) return;
      await device.unsubscribe();
    }
    setState('off');
  }

  if (!state) return null;
  return (
    <section className="mt-24">
      <h2 className="mb-6 text-sm text-gray-400">通知</h2>
      {state === 'none' && (
        <p className="text-sm leading-loose text-gray-400">
          このページをホーム画面に追加して、そのアイコンから開くと、朝の下書きを通知で受け取れます。iPhone
          では共有ボタンの「ホーム画面に追加」です。
        </p>
      )}
      {state === 'denied' && (
        <p className="text-sm leading-loose text-gray-400">
          通知が止められています。端末の設定で、このアプリの通知を許可してください。
        </p>
      )}
      {state === 'off' && (
        <button
          type="button"
          disabled={Boolean(busy)}
          onClick={turnOn}
          className={button}
        >
          朝の下書きをこの端末に知らせる
        </button>
      )}
      {state === 'on' && (
        <p className="text-sm text-gray-400">
          朝の下書きをこの端末に知らせます。
          <button
            type="button"
            disabled={Boolean(busy)}
            onClick={turnOff}
            className="ml-3 underline underline-offset-4 hover:opacity-50"
          >
            やめる
          </button>
        </p>
      )}
      <Problem text={error} />
    </section>
  );
}

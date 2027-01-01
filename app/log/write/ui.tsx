'use client';

import { useState } from 'react';

export const field =
  'w-full rounded border border-gray-700 bg-transparent px-3 py-2 text-base placeholder:text-gray-600 focus:border-gray-400 focus:outline-none';

export const button =
  'rounded border border-gray-600 px-4 py-2 text-sm hover:opacity-70 disabled:opacity-40';

/** 一度に一つだけ実行し、失敗したら文面を出す。 */
export function useAct() {
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  async function act<T>(
    name: string,
    work: () => Promise<{ ok: T } | { error: string }>,
  ): Promise<{ ok: T } | null> {
    setBusy(name);
    setError('');
    try {
      const result = await work();
      // ok の値が undefined だと、サーバーから届くまでに鍵ごと消える。
      if (!('error' in result)) return result;
      setError(result.error);
    } catch {
      setError('通信に失敗しました。書いたものは画面に残っています');
    } finally {
      setBusy('');
    }
    return null;
  }
  return { busy, error, act };
}

export function Problem({ text }: { text: string }) {
  return text ? (
    <p role="alert" className="mt-3 text-sm text-red-400">
      {text}
    </p>
  ) : null;
}

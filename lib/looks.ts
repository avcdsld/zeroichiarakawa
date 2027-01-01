// これまで X に載せてきた画像にある四つの札。色分けはしない。
export const LOOKS = {
  墨: { card: '#2b2b2b', ink: '#f2f2f2', edge: '#2b2b2b' },
  白: { card: '#fafafa', ink: '#333333', edge: '#fafafa' },
  紺: { card: '#0c1020', ink: '#ffffff', edge: '#ffffff' },
  苔: { card: '#272822', ink: '#f8f8f2', edge: '#272822' },
} as const;

export type Look = keyof typeof LOOKS;

export const asLook = (name: string): Look =>
  name in LOOKS ? (name as Look) : '墨';

export type Kind = 'poem' | 'note';
export const KINDS: Record<Kind, string> = {
  poem: 'コード詩',
  note: 'つぶやき',
};
export const asKind = (s: unknown): Kind => (s === 'note' ? 'note' : 'poem');

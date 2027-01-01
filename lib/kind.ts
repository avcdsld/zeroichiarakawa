export type Kind = 'poem' | 'note';
export const KINDS: Record<Kind, string> = {
  poem: 'コード詩',
  note: 'つぶやき',
};
/** 案に付いてきた説明を、補足の下書きにする。 */
export const glossOf = (d: { rule: string; fact: string }) =>
  [d.rule, d.fact].filter(Boolean).join('\n');

export const asKind = (s: unknown): Kind => (s === 'note' ? 'note' : 'poem');

import { codeFont } from '#/font/code';
import { edgeWidth, LINE, MARGIN, PAD, shape } from '#/lib/code-shape';
import { asLook, LOOKS } from '#/lib/looks';

/**
 * コードを、画像と同じ見た目の文字で組む。画像と同じく、幅に合わせて全体が縮む。
 * ただし字は 12px より小さくせず、入りきらない行は横に送って読む。
 */
export function CodeCard({ code, look }: { code: string; look: string }) {
  const { w, size } = shape(code);
  const { card, ink, edge } = LOOKS[asLook(look)];
  const outer = w + MARGIN * 2;
  return (
    <div
      className="overflow-hidden rounded-lg bg-black"
      style={{ containerType: 'inline-size', maxWidth: outer * size }}
    >
      <div
        className="overflow-x-auto"
        style={{ fontSize: `max(12px, min(${size}px, ${100 / outer}cqw))` }}
      >
        <div
          className="w-max"
          style={{ padding: `${MARGIN}em max(1em, (100cqw - ${w}em) / 2)` }}
        >
          <pre
            style={{
              width: `${w}em`,
              padding: `${PAD}em`,
              background: card,
              color: ink,
              border: `${edgeWidth(size) / size}em solid ${edge}`,
              borderRadius: '0.35em',
              fontFamily: codeFont,
              fontSize: 'inherit',
              lineHeight: LINE,
              tabSize: 4,
            }}
          >
            <code style={{ font: 'inherit' }}>{code}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}

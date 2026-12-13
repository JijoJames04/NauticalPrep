/** Shared KaTeX macros. Used by the browser renderer and by the content validator so both agree. */
export const KATEX_MACROS: Record<string, string> = {
  '\\abs': '\\left|#1\\right|',
  '\\dd': '\\mathrm{d}',
  '\\degree': '^{\\circ}',
  '\\vect': '\\vec{#1}',
};

/** Split a string into text and math segments. `$$..$$` is display math, `$..$` is inline. */
export type Segment = { type: 'text'; value: string } | { type: 'math'; value: string; display: boolean };

export function splitMath(input: string): Segment[] {
  const out: Segment[] = [];
  let i = 0;
  let text = '';
  const flush = () => {
    if (text) out.push({ type: 'text', value: text });
    text = '';
  };
  while (i < input.length) {
    const ch = input[i]!;
    if (ch === '\\' && input[i + 1] === '$') {
      text += '$';
      i += 2;
      continue;
    }
    if (ch === '$') {
      const display = input[i + 1] === '$';
      const open = display ? 2 : 1;
      const close = input.indexOf(display ? '$$' : '$', i + open);
      if (close === -1) {
        text += input.slice(i);
        break;
      }
      flush();
      out.push({ type: 'math', value: input.slice(i + open, close).trim(), display });
      i = close + open;
      continue;
    }
    text += ch;
    i += 1;
  }
  flush();
  return out;
}

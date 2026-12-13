import { ref } from 'vue';
import { KATEX_MACROS } from './macros';

/** KaTeX is loaded on first use so pages without math ship none of it. Rendered HTML is cached per string. */
type KatexModule = { renderToString: (tex: string, opts: Record<string, unknown>) => string };
let katex: KatexModule | null = null;
let loading: Promise<void> | null = null;
export const mathReady = ref(false);
const cache = new Map<string, string>();

export function loadKatex(): Promise<void> {
  if (!loading) {
    loading = Promise.all([import('katex/dist/katex.min.css'), import('katex'), import('katex/contrib/mhchem')])
      .then(([, k]) => {
        katex = (k.default ?? k) as unknown as KatexModule;
        mathReady.value = true;
      })
      .catch((e) => {
        console.error('KaTeX failed to load', e);
        loading = null;
      });
  }
  return loading ?? Promise.resolve();
}

export function renderMath(src: string, display: boolean): string {
  if (!katex) return '';
  const key = `${display ? 'D' : 'I'}:${src}`;
  const hit = cache.get(key);
  if (hit !== undefined) return hit;
  let html: string;
  try {
    html = katex.renderToString(src, { displayMode: display, throwOnError: false, output: 'htmlAndMathml', macros: { ...KATEX_MACROS }, trust: false });
  } catch {
    html = '';
  }
  cache.set(key, html);
  return html;
}

const COMPANY_ACRONYMS: Record<string, string> = {
  bsm: 'BSM',
  imi: 'IMI',
  msc: 'MSC',
  sims: 'SIMS',
  tmi: 'TMI',
};

/** Format marks without trailing decimal zeros (e.g. 1, 0.5, 0.25, 0.33). */
export function formatMarks(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/0$/, '');
}

/** Format a company slug for display while preserving known maritime acronyms. */
export function formatCompany(slug: string): string {
  return slug
    .split('-')
    .map((w) => COMPANY_ACRONYMS[w] ?? (w ? w[0]!.toUpperCase() + w.slice(1) : ''))
    .join(' ');
}

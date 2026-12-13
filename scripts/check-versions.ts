import pkg from '../package.json';
import astro from 'astro/package.json';
import cf from '@astrojs/cloudflare/package.json';
import wrangler from 'wrangler/package.json';

const major = (v: string) => Number(v.split('.')[0]);
const problems: string[] = [];
if (major(astro.version) !== 7) problems.push(`astro major is ${astro.version}, expected 7`);
if (major(cf.version) !== 14) problems.push(`@astrojs/cloudflare major is ${cf.version}, expected 14`);
if (major(wrangler.version) !== 4) problems.push(`wrangler major is ${wrangler.version}, expected 4`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`ok: astro ${astro.version}, @astrojs/cloudflare ${cf.version}, wrangler ${wrangler.version} (${pkg.name})`);

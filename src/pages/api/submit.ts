import type { APIRoute } from 'astro';
import { SubmitRequestSchema } from '@shared/types/schemas';
import { serverContent } from '@generated/server-content';
import { scoreAttempt } from '@features/scoring/scoring';

/**
 * Scores an attempt and releases answers + solutions. Runs in the Worker.
 * Keep this cheap: the free plan allows 10 ms of CPU per request, so it only validates, scores (O(n)) and returns.
 * Answer keys are compiled into the Worker bundle and are never served as static files.
 */
export const prerender = false;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

export const POST: APIRoute = async ({ request }) => {
  // CSRF: only accept same-origin posts.
  const origin = request.headers.get('origin');
  if (origin && new URL(origin).host !== new URL(request.url).host) return json({ error: 'forbidden' }, 403);

  const text = await request.text();
  if (text.length > 200_000) return json({ error: 'payload too large' }, 413);
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return json({ error: 'invalid json' }, 400);
  }
  const body = SubmitRequestSchema.safeParse(parsed);
  if (!body.success) return json({ error: 'invalid request' }, 400);

  const set = serverContent[body.data.setId];
  if (!set) return json({ error: 'unknown set' }, 404);
  if (set.contentHash !== body.data.contentHash) return json({ error: 'content changed' }, 409);

  const score = scoreAttempt({ questions: set.questions, key: set.key, responses: body.data.responses, marking: set.marking, sectionOrder: set.sectionOrder });
  return json({ score, solutions: set.solutions, marking: set.marking });
};

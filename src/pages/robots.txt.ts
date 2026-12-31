import type { APIRoute } from 'astro';

// Generated so paths always match the deployed origin/base
// (preview vs real domain) from SITE_URL/BASE_PATH env vars.
// Preview deploys set SITE_NOINDEX=1: disallow everything so the
// github.io preview is never indexed as the real site.
export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const origin = site?.origin ?? 'https://parinightspa.online';
  // AI search crawlers named explicitly (a named group replaces the
  // * group for that bot, so /admin/ is repeated): OAI-SearchBot =
  // ChatGPT search, Claude-SearchBot = Claude search, PerplexityBot =
  // Perplexity search. Training crawlers (GPTBot, ClaudeBot) are left
  // under the * group for now — owner decision, see SEO report.
  const body =
    process.env.SITE_NOINDEX === '1'
      ? 'User-agent: *\nDisallow: /\n'
      : `User-agent: *\nAllow: /\nDisallow: ${base}/admin/\n\nUser-agent: OAI-SearchBot\nUser-agent: Claude-SearchBot\nUser-agent: PerplexityBot\nAllow: /\nDisallow: ${base}/admin/\n\nSitemap: ${origin}${base}/sitemap-index.xml\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
};

// Posts new SEC 8-K layoff filings (Item 2.05) for a watchlist to Slack.
// Run on a schedule (cron, GitHub Actions). Node 18+, no dependencies.
//
//   RAPIDAPI_KEY=...  SLACK_WEBHOOK_URL=...  WATCHLIST=INTC,PLTK  node alert.mjs

const HOST = 'ejectseat-layoff-risk-api.p.rapidapi.com';
const { RAPIDAPI_KEY, SLACK_WEBHOOK_URL, WATCHLIST = '', DAYS = '1' } = process.env;
if (!RAPIDAPI_KEY || !SLACK_WEBHOOK_URL) throw new Error('Set RAPIDAPI_KEY and SLACK_WEBHOOK_URL');

const watch = new Set(WATCHLIST.split(',').map((t) => t.trim().toUpperCase()).filter(Boolean));

const res = await fetch(`https://${HOST}/events?days=${DAYS}&limit=100`, {
  headers: { 'X-RapidAPI-Key': RAPIDAPI_KEY, 'X-RapidAPI-Host': HOST },
});
if (!res.ok) throw new Error(`EjectSeat API ${res.status}`);
const { data } = await res.json();

const hits = data.filter((e) => watch.size === 0 || watch.has((e.ticker || '').toUpperCase()));
for (const e of hits) {
  const charges = e.chargesUsdM ? ` · charges $${e.chargesUsdM}M` : '';
  const text = `*${e.company}${e.ticker ? ` (${e.ticker})` : ''}* filed a layoff 8-K on ${e.filedAt}${charges}\n${e.headline}\n<${e.filingUrl}|Read the filing>`;
  await fetch(SLACK_WEBHOOK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }) });
}
console.log(`${hits.length} alert(s) sent`);

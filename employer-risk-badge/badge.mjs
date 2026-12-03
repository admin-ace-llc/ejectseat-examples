// A tiny server endpoint that returns a layoff risk badge for an employer.
// Your job board calls /badge?ticker=INTC; the RapidAPI key stays on the server.
// Node 18+, no dependencies:  RAPIDAPI_KEY=... node badge.mjs

import { createServer } from 'node:http';

const HOST = 'ejectseat-layoff-risk-api.p.rapidapi.com';
const KEY = process.env.RAPIDAPI_KEY;
if (!KEY) throw new Error('Set RAPIDAPI_KEY');

const COLORS = { CLEAR: '#2e7d32', WATCH: '#f9a825', LIKELY: '#ef6c00', ACTIVE: '#c62828' };
const cache = new Map(); // ticker -> { at, html }; scores change slowly, cache for 6 hours

async function badge(ticker) {
  const hit = cache.get(ticker);
  if (hit && Date.now() - hit.at < 6 * 3600e3) return hit.html;
  const res = await fetch(`https://${HOST}/company?ticker=${encodeURIComponent(ticker)}`, {
    headers: { 'X-RapidAPI-Key': KEY, 'X-RapidAPI-Host': HOST },
  });
  if (!res.ok) return '';
  const { data } = await res.json();
  const { score, state } = data.risk;
  const html = `<a href="https://ejectseat.io/layoffs/${ticker}" target="_blank" rel="noopener" style="display:inline-block;padding:2px 8px;border-radius:10px;font:600 12px system-ui;color:#fff;background:${COLORS[state] || '#555'};text-decoration:none">Layoff risk: ${state.toLowerCase()} (${score})</a>`;
  cache.set(ticker, { at: Date.now(), html });
  return html;
}

createServer(async (req, res) => {
  const ticker = new URL(req.url, 'http://x').searchParams.get('ticker')?.toUpperCase();
  if (!ticker || !/^[A-Z.]{1,6}$/.test(ticker)) { res.writeHead(400).end(); return; }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Access-Control-Allow-Origin': '*' });
  res.end(await badge(ticker));
}).listen(process.env.PORT || 3000);

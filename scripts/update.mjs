// Builds the addon's two catalogs from Trakt's "most watched today" lists.
// Needs TRAKT_CLIENT_ID in the environment (a Trakt app's public Client ID).
import { writeFileSync, mkdirSync } from 'node:fs';

const id = process.env.TRAKT_CLIENT_ID;
if (!id) { console.error('TRAKT_CLIENT_ID is not set'); process.exit(1); }
const headers = { 'Content-Type': 'application/json', 'trakt-api-version': '2', 'trakt-api-key': id, 'User-Agent': 'stremio-top10-today/1.0' };

async function top(kind) {
  const r = await fetch(`https://api.trakt.tv/${kind}/watched/daily?limit=20&extended=full`, { headers });
  if (!r.ok) throw new Error(`Trakt ${kind}: HTTP ${r.status}`);
  const list = await r.json();
  return list
    .map(x => x.movie || x.show)
    .filter(m => m && m.ids && /^tt\d+$/.test(m.ids.imdb || ''))
    .slice(0, 10)
    .map(m => ({
      id: m.ids.imdb,
      type: kind === 'movies' ? 'movie' : 'series',
      name: m.title,
      poster: `https://images.metahub.space/poster/medium/${m.ids.imdb}/img`,
      background: `https://images.metahub.space/background/medium/${m.ids.imdb}/img`,
      logo: `https://images.metahub.space/logo/medium/${m.ids.imdb}/img`,
      releaseInfo: m.year ? String(m.year) : undefined,
      description: m.overview || undefined,
      genres: m.genres || undefined
    }));
}

const out = 'docs/catalog';
for (const [kind, type] of [['movies', 'movie'], ['shows', 'series']]) {
  const metas = await top(kind);
  if (metas.length < 5) throw new Error(`only ${metas.length} ${kind}`);
  mkdirSync(`${out}/${type}`, { recursive: true });
  writeFileSync(`${out}/${type}/top10-today.json`, JSON.stringify({ metas }, null, 1));
  console.log(type, metas.map((m, i) => `${i + 1}. ${m.name}`).join(' | '));
}

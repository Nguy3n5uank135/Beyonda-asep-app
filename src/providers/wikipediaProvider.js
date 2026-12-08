import { adaptWikipediaPage } from '../content/adapters/wikipediaAdapter';

// Finite by design: we never ask for more than this.
const RESULT_LIMIT = 8;

// Our language codes -> Wikipedia subdomains.
const WIKI_LANG = { en: 'en', 'zh-TW': 'zh' };

export async function searchWikipedia(query, language, signal) {
  const wikiLang = WIKI_LANG[language] ?? 'en';

  // One request returns the search results AND each article's intro text,
  // image and URL (generator=search + prop=...).
  const params = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrsearch: query,
    gsrnamespace: '0',        // articles only
    gsrlimit: String(RESULT_LIMIT),
    prop: 'extracts|pageimages|info',
    exintro: '1',             // intro section only
    explaintext: '1',         // plain text, no HTML
    exsentences: '3',
    exlimit: 'max',
    piprop: 'thumbnail',
    pithumbsize: '400',
    inprop: 'url',
    format: 'json',
    formatversion: '2',
    origin: '*',              // allows the browser to read the response (CORS)
  });

  // Ask Chinese Wikipedia for Traditional characters.
  if (wikiLang === 'zh') params.set('variant', 'zh-tw');

  const response = await fetch(
    `https://${wikiLang}.wikipedia.org/w/api.php?${params}`,
    { signal }
  );
  if (!response.ok) {
    throw new Error(`Wikipedia returned status ${response.status}`);
  }

  const data = await response.json();
  // When nothing matches, Wikipedia omits "query" entirely.
  const pages = data.query?.pages ?? [];

  // `index` is Wikipedia's own relevance rank (1 = best match).
  return pages
    .sort((a, b) => a.index - b.index)
    .map((page) => adaptWikipediaPage(page, wikiLang));
}
import { searchWikipedia } from './wikipediaProvider';

// One entry point for "search everything".
// Later we add OpenAlex here and merge the results with Promise.allSettled.
export async function searchAll(query, language, signal) {
  return searchWikipedia(query, language, signal);
}
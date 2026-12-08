// Pure function: raw Wikipedia page object -> standard ContentItem.
// No network code here, so it is easy to test and reason about.
export function adaptWikipediaPage(page, wikiLang) {
  return {
    id: `wikipedia-${wikiLang}-${page.pageid}`,
    source: 'wikipedia',
    title: page.title,             // plain string: external content has one language
    creator: 'Wikipedia',
    summary: page.extract ?? '',
    url: page.fullurl,
    thumbnailUrl: page.thumbnail?.source ?? null,
    visual: { emoji: '📖', hue: 210 }, // fallback when the article has no image
    topics: [],
    contentType: 'encyclopedia',
    durationSec: 0,
    // Not provided by Wikipedia, so we assign them by source type.
    // An encyclopedia has no engagement bait, so the score is 0.
    educationalScore: 0.8,
    engagementBaitScore: 0,
    publishedAt: null,
    isShortForm: false,
    language: wikiLang,
    license: 'CC BY-SA 4.0',       // required attribution for Wikipedia text
  };
}
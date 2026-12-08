/**
 * The standard shape every piece of content must have.
 * The recommendation engine only knows about this shape,
 * never about YouTube, Wikipedia, etc.
 *
 * @typedef {Object} ContentItem
 * @property {string} id
 * @property {'mock'|'youtube'|'wikipedia'|'openalex'} source
 * @property {string|{en: string, 'zh-TW': string}} title  Curated content is bilingual; external content is a plain string
 * @property {string} creator
 * @property {string|null} url                       Link to the original
 * @property {string|null} thumbnailUrl              Real image, if any
 * @property {{emoji: string, hue: number}} visual   Fallback thumbnail
 * @property {string[]} topics                       Keys from TOPICS
 * @property {'video'|'image'|'article'|'encyclopedia'|'paper'} contentType
 * @property {number} durationSec                    Video length, or reading time for articles
 * @property {number} educationalScore               0 (none) to 1 (very educational)
 * @property {number} engagementBaitScore            0 (none) to 1 (pure clickbait)
 * @property {string|null} publishedAt               ISO date
 * @property {boolean} isShortForm                   Derived by the adapter
 * @property {string} [summary]                      Short description text
 * @property {string} [language]                     Language of external content, e.g. 'en'
 * @property {string} [license]                      Attribution text, e.g. 'CC BY-SA 4.0'
 */

export const TOPICS = [
  'science',
  'art',
  'coding',
  'psychology',
  'study',
  'photography',
  'sports',
  'music',
  'entertainment',
  'food',
  'technology',
  'lifestyle',
];

// Videos at or under this length count as "short-form" (Shorts/Reels style).
export const SHORT_FORM_MAX_SEC = 60;
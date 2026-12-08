import { SHORT_FORM_MAX_SEC } from '../contentModel';

// Turns a raw mock item into a complete ContentItem:
// fills in missing fields and computes derived ones.
export function adaptMockItem(raw) {
  return {
    url: null,
    thumbnailUrl: null,
    ...raw,               // raw values override the defaults above
    source: 'mock',
    isShortForm:
      raw.contentType === 'video' &&
      raw.durationSec > 0 &&
      raw.durationSec <= SHORT_FORM_MAX_SEC,
  };
}
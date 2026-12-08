import { SHORT_FORM_MAX_SEC } from '../contentModel';

// Turns { videoId, ...our labels } into a full ContentItem.
// Same output shape as mockAdapter: the engine can't tell them apart.
export function adaptCuratedYoutube(raw) {
  const { videoId, ...labels } = raw;

  return {
    ...labels,
    id: `yt-${videoId}`,
    source: 'youtube',
    contentType: 'video',
    url: `https://www.youtube.com/watch?v=${videoId}`,
    // rel=0: end-of-video suggestions only from the same channel
    // autoplay=1: safe, because the player only loads after the user clicks
    embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&autoplay=1`,
    // YouTube serves thumbnails as plain images at this URL pattern
    thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    visual: { emoji: '▶️', hue: 0 }, // fallback if the image fails
    isShortForm: raw.durationSec > 0 && raw.durationSec <= SHORT_FORM_MAX_SEC,
  };
}
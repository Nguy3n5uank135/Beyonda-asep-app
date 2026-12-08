import { mockItems } from './mockData';
import { youtubeVideos } from './youtubeVideos';
import { adaptMockItem } from './adapters/mockAdapter';
import { adaptCuratedYoutube } from './adapters/youtubeCuratedAdapter';

// Merge every source into one list of ContentItems.
// The rest of the app never knows where an item came from.
export function getAllContent() {
  return [
    ...youtubeVideos.map(adaptCuratedYoutube),
    ...mockItems.map(adaptMockItem),
  ];
}
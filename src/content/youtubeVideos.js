// Hand-picked real YouTube videos. We only store the video ID plus OUR OWN
// labels (topics, scores). Everything else is derived by the adapter.
//
// How to add one:
//  1. Copy the template below and fill it in.
//  2. Test https://www.youtube-nocookie.com/embed/<videoId> in a browser.
//  3. Save. The feed updates automatically.

export const youtubeVideos = [
  // TEMPLATE (remove the // to use):
  // {
  //   videoId: 'PASTE_ID_HERE',
  //   title: { en: 'Title in English', 'zh-TW': '中文標題' },
  //   creator: 'Channel name',
  //   topics: ['science'],          // keys from TOPICS in contentModel.js
  //   durationSec: 612,
  //   educationalScore: 0.9,        // 0 to 1, your judgement
  //   engagementBaitScore: 0.1,     // 0 to 1, your judgement
  //   publishedAt: '2025-02-10',
  // },
];
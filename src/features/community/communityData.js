const b = (en, zh) => ({ en, 'zh-TW': zh });

// Fictional schools only. The ids must match the `schools` table in Supabase.
export const SCHOOLS = [
  { id: 'riverside', name: b('Riverside Middle School', '河畔國中') },
  { id: 'maple', name: b('Maple Grove Middle School', '楓林國中') },
  { id: 'lakeview', name: b('Lakeview Middle School', '湖景國中') },
];

export const GROUPS = [
  { id: 'crafts', emoji: '🎨', hue: 20, name: b('Arts & crafts', '美術與手作') },
  { id: 'dance', emoji: '💃', hue: 320, name: b('Dance & performing', '舞蹈與表演') },
  { id: 'sports', emoji: '⚽', hue: 140, name: b('Sports', '運動') },
  { id: 'music', emoji: '🎵', hue: 260, name: b('Music', '音樂') },
  { id: 'games', emoji: '♟️', hue: 45, name: b('Games', '棋類與桌遊') },
  { id: 'tech', emoji: '💻', hue: 200, name: b('Tech & making', '科技與創作') },
];

// hobbyId links a club to a hobby kit.
export const CLUBS = [
  { id: 'origami', groupId: 'crafts', emoji: '🦢', hobbyId: 'origami',
    name: b('Origami Club', '摺紙社'),
    description: b('Fold paper into cranes, boxes and more. Beginners welcome.', '把紙摺成紙鶴、盒子和更多東西，歡迎新手。') },
  { id: 'drawing', groupId: 'crafts', emoji: '🖌️',
    name: b('Sketch & Paint', '素描與繪畫社'),
    description: b('Draw, paint and share your work.', '一起畫畫、上色、分享作品。') },
  { id: 'hiphop', groupId: 'dance', emoji: '🎤',
    name: b('Hip-hop Crew', '街舞社'),
    description: b('Learn routines and perform together.', '學習舞蹈編排，一起上台表演。') },
  { id: 'drama', groupId: 'dance', emoji: '🎭',
    name: b('Drama Club', '戲劇社'),
    description: b('Acting, scripts and stage crew.', '表演、劇本和舞台工作人員。') },
  { id: 'tabletennis', groupId: 'sports', emoji: '🏓', hobbyId: 'pingpong',
    name: b('Table Tennis Club', '桌球社'),
    description: b('Practice, doubles and friendly matches.', '練習、雙打和友誼賽。') },
  { id: 'football', groupId: 'sports', emoji: '⚽',
    name: b('Football Club', '足球社'),
    description: b('Drills and matches for all levels.', '各種程度都能參加的練習和比賽。') },
  { id: 'band', groupId: 'music', emoji: '🎸',
    name: b('Band & Guitar', '樂團與吉他社'),
    description: b('Jam, learn songs and form a band.', '一起演奏、學歌、組樂團。') },
  { id: 'chess', groupId: 'games', emoji: '♟️',
    name: b('Chess Club', '西洋棋社'),
    description: b('Puzzles, practice games and tournaments.', '謎題、練習對局和比賽。') },
  { id: 'coding', groupId: 'tech', emoji: '💻', hobbyId: 'coding',
    name: b('Coding Club', '程式社'),
    description: b('Build games and websites together.', '一起做遊戲和網頁。') },
];

// Events are still fictional demo content (not in the database).
// More than one school in schoolIds = inter-school event.
export const SEED_EVENTS = [
  { id: 'e1', clubId: 'tabletennis', schoolIds: ['riverside', 'maple'], inDays: 6,
    title: b('Friendly match: Riverside vs Maple Grove', '友誼賽：河畔 vs 楓林'),
    place: b('Riverside gym', '河畔國中體育館') },
  { id: 'e2', clubId: 'tabletennis', schoolIds: ['riverside'], inDays: 2,
    title: b('Beginner practice', '新手練習'),
    place: b('Riverside gym', '河畔國中體育館') },
  { id: 'e3', clubId: 'origami', schoolIds: ['maple'], inDays: 3,
    title: b('Paper crane workshop', '紙鶴工作坊'),
    place: b('Maple Grove art room', '楓林國中美術教室') },
  { id: 'e4', clubId: 'origami', schoolIds: ['riverside', 'maple', 'lakeview'], inDays: 12,
    title: b('Inter-school crane challenge', '跨校紙鶴挑戰'),
    place: b('Online photo challenge', '線上照片挑戰') },
  { id: 'e5', clubId: 'hiphop', schoolIds: ['lakeview'], inDays: 4,
    title: b('Open rehearsal', '公開排練'),
    place: b('Lakeview hall', '湖景國中禮堂') },
  { id: 'e6', clubId: 'chess', schoolIds: ['riverside', 'lakeview'], inDays: 8,
    title: b('Chess: Riverside vs Lakeview', '西洋棋：河畔 vs 湖景'),
    place: b('Lakeview library', '湖景國中圖書館') },
  { id: 'e7', clubId: 'coding', schoolIds: ['riverside'], inDays: 5,
    title: b('Intro to Scratch afternoon', 'Scratch 入門下午場'),
    place: b('Riverside computer room', '河畔國中電腦教室') },
  { id: 'e8', clubId: 'drama', schoolIds: ['maple'], inDays: 7,
    title: b('Script reading', '劇本朗讀'),
    place: b('Maple Grove hall', '楓林國中禮堂') },
  { id: 'e9', clubId: 'football', schoolIds: ['maple', 'lakeview'], inDays: 9,
    title: b('Friendly match: Maple Grove vs Lakeview', '友誼賽：楓林 vs 湖景'),
    place: b('Maple Grove field', '楓林國中操場') },
  { id: 'e10', clubId: 'drawing', schoolIds: ['lakeview'], inDays: 3,
    title: b('Outdoor sketching walk', '戶外寫生'),
    place: b('Lakeview park', '湖景公園') },
  { id: 'e11', clubId: 'band', schoolIds: ['riverside'], inDays: 10,
    title: b('Jam session', '即興合奏'),
    place: b('Riverside music room', '河畔國中音樂教室') },
];

export const getClub = (id) => CLUBS.find((c) => c.id === id);
export const getGroup = (id) => GROUPS.find((g) => g.id === id);
export const getSchool = (id) => SCHOOLS.find((s) => s.id === id);
export const getClubByHobby = (hobbyId) => CLUBS.find((c) => c.hobbyId === hobbyId);

// Finder categories -> community groups. null = no matching group yet,
// so the finder links to the general Community page instead.
const CATEGORY_TO_GROUP = {
  crafts: 'crafts',
  media: 'tech',
  music: 'music',
  language: null,
  nature: null,
  tech: 'tech',
  games: 'games',
  sports: 'sports',
  food: null,
  culture: null,
};

export function communityUrlForCategory(category) {
  const groupId = CATEGORY_TO_GROUP[category];
  return groupId ? `/community?group=${groupId}` : '/community';
}
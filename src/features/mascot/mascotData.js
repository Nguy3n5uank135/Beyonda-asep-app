import { getRandomHobby } from '../hobbies/uncommonHobbies';
import { communityUrlForCategory } from '../community/communityData';

export const ROUTES = {
  community: '/community',
  buddy: '/buddy',
  mascot: '/mascot',
  hobbyFinder: '/hobbies/finder',
  hobbyKits: '/hobbies', // kit pages need an id (/hobbies/:hobbyId), so link to the list
};

export const MOODS = [
  { value: 5, emoji: '😄' },
  { value: 4, emoji: '🙂' },
  { value: 3, emoji: '😐' },
  { value: 2, emoji: '😔' },
  { value: 1, emoji: '😢' },
];

export const IDEA_COUNT = 5;
export const randomIdeaKey = () =>
  `mascot.idea${1 + Math.floor(Math.random() * IDEA_COUNT)}`;

// Hobby: { name, category, needsSupervision }
export const suggestHobby = (excludeName) => getRandomHobby(excludeName);

export const finderLinks = () =>
  ROUTES.hobbyFinder ? [{ labelKey: 'linkFinder', to: ROUTES.hobbyFinder }] : [];

export const kitLinks = () =>
  ROUTES.hobbyKits ? [{ labelKey: 'linkKit', to: ROUTES.hobbyKits }] : [];

export const communityUrl = (category) =>
  category ? communityUrlForCategory(category) : ROUTES.community;

export function hobbyLinks(hobby) {
  return [
    { labelKey: 'linkCommunity', to: communityUrl(hobby.category) },
    ...finderLinks(),
    ...kitLinks(),
  ];
}

// Mood data: device only (localStorage), never sent anywhere
const MOOD_KEY = 'mascot.moods';

export function saveMood(value) {
  try {
    const list = JSON.parse(localStorage.getItem(MOOD_KEY) || '[]');
    list.push({ d: new Date().toISOString(), v: value });
    localStorage.setItem(MOOD_KEY, JSON.stringify(list.slice(-60)));
  } catch {
    // storage blocked or full: ignore
  }
}

export function clearMoods() {
  try {
    localStorage.removeItem(MOOD_KEY);
  } catch {
    // ignore
  }
}
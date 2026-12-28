export const CHANNEL = {
  name: 'BuzzyCorner',
  url: 'https://www.youtube.com/@BuzzyCorner',
  videos: 'https://www.youtube.com/@BuzzyCorner/videos',
  subscribe: 'https://www.youtube.com/@BuzzyCorner?sub_confirmation=1',
  tagline: 'Business, tech and the news, explained in 2D animation.',
};

export const TOPICS = [
  { name: 'AI & Chips', slug: 'ai-chips', color: '#FFD400' },
  { name: 'Big Tech', slug: 'big-tech', color: '#3FA9F5' },
  { name: 'Money & Markets', slug: 'money-markets', color: '#2EC4B6' },
  { name: 'Gaming Business', slug: 'gaming-business', color: '#FF6B5A' },
  { name: 'History of Tech', slug: 'history-of-tech', color: '#9B7BF2' },
  { name: 'World & Geography', slug: 'world-geography', color: '#4CB868' },
  { name: 'Science & Ideas', slug: 'science-ideas', color: '#FFB020' },
  { name: 'How Things Work', slug: 'how-things-work', color: '#F28CB1' },
] as const;

export const FORMATS: Record<string, { label: string; blurb: string }> = {
  long: { label: 'Deep dive', blurb: 'Documentary-style stories about the companies, people and money behind the headlines.' },
  'under-2-min': { label: 'Under 2 Min', blurb: 'How a jet engine, a fridge or the internet works, start to finish, in under two minutes.' },
  short: { label: 'Short', blurb: 'One fact, one twist, one reason to care.' },
};

export const topicBy = (name: string) => TOPICS.find((t) => t.name === name)!;

export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });

// "1:05" -> 65, used for chapter links that jump the player
export const toSeconds = (t: string) => t.split(':').reduce((acc, n) => acc * 60 + Number(n), 0);

// Internal link that works when the site lives under a sub-path (e.g. /BuzzyCorner/ on GitHub Pages).
export const u = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;

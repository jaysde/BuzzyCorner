import { getCollection } from 'astro:content';

// Published videos, newest first. Drafts show only while running `npm run dev`.
export async function getVideos() {
  const all = await getCollection('videos', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf());
}

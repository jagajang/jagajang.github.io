import type { CollectionEntry } from 'astro:content';

export function groupSeries(posts: CollectionEntry<'posts'>[]) {
  const groups = new Map<string, CollectionEntry<'posts'>[]>();
  for (const post of posts) {
    const series = post.data.series;
    if (!series) continue;
    const entries = groups.get(series.name) ?? [];
    entries.push(post);
    groups.set(series.name, entries);
  }
  for (const entries of groups.values()) {
    entries.sort((a, b) => a.data.series!.order - b.data.series!.order || a.id.localeCompare(b.id));
  }
  return groups;
}

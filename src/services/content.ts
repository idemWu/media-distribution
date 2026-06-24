import type { ContentInput, StandardizedContent } from '../types/content';

function deriveTitle(fileName?: string): string {
  if (!fileName) return '分享一个超赞的内容';
  const base = fileName.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim();
  return base.length > 0 ? base : '分享一个超赞的内容';
}

function normalizeTags(tags?: string[]): string[] {
  if (!tags || tags.length === 0) return [];
  const cleaned = tags
    .map((tag) => tag.replace(/^#/, '').trim())
    .filter((tag) => tag.length > 0);
  return Array.from(new Set(cleaned)).slice(0, 20);
}

export function standardizeContent(input: ContentInput): StandardizedContent {
  const fallbackTitle = deriveTitle(input.media?.fileName);
  const title = (input.title ?? fallbackTitle).trim().slice(0, 120);
  const description = (input.description ?? title).trim().slice(0, 2000);

  return {
    title,
    description,
    tags: normalizeTags(input.tags),
    mediaUri: input.media?.uri ?? null,
    mediaType: input.media?.type ?? null,
  };
}

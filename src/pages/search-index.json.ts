import { articles, articleUrl, topicOf } from '@/lib/articles';

/** One entry per article, with short keys because every visitor who searches downloads this file. */
export interface SearchEntry { t: string; e: string; k: string; d: string | null; u: string }

export const GET = () => Response.json(
  articles.map((a): SearchEntry => ({ t: a.title, e: a.excerpt, k: topicOf(a), d: a.date, u: articleUrl(a) })),
);

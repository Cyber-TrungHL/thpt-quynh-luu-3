import { url } from './site';

export interface Media { src: string; w: number; h: number; alt: string }
export interface Attachment { name: string; url: string; type: string }
export interface Article {
  id: string; slug: string; title: string; originalTitle: string; category: string;
  date: string | null; excerpt: string; cover: Media | null; images: Media[]; html: string;
  attachments: Attachment[]; source: 'web' | 'facebook'; sourceUrl: string; flags: string[];
}

/** Five reader-facing topics replace the old site's fifteen overlapping categories. */
export const topics = {
  'nha-truong': { label: 'Nhà trường', intro: 'Sự kiện, vinh danh và thông báo chung của trường.' },
  'hoc-tap': { label: 'Dạy và học', intro: 'Chuyên môn, tập huấn, thao giảng và bài viết của thầy cô.' },
  'doan-truong': { label: 'Đoàn trường và học sinh', intro: 'Hoạt động của Đoàn trường, các chi đoàn và các lớp.' },
  'cong-doan': { label: 'Công đoàn', intro: 'Hoạt động của Công đoàn trường.' },
  'tuyen-sinh': { label: 'Thi và tuyển sinh', intro: 'Tuyển sinh lớp 10, thi tốt nghiệp và các kỳ thi trong năm.' },
} as const;
export type Topic = keyof typeof topics;

const topicByCategory: Record<string, Topic> = {
  'tin-chuyen-mon': 'hoc-tap', 'tin-hoat-dong-chuyen-mon': 'hoc-tap', 'hoat-dong-chuyen-mon': 'hoc-tap',
  'hoat-dong-giao-duc': 'hoc-tap', 'bai-viet-cua-thay-co': 'hoc-tap', 'thoi-khoa-bieu': 'hoc-tap',
  'hoat-dong-doan-truong': 'doan-truong', 'hoat-dong-cac-lop': 'doan-truong', 'hoat-dong-ngoai-khoa': 'doan-truong',
  'hoat-dong-cong-doan': 'cong-doan',
  'cong-tac-thi-va-tuyen-sinh': 'tuyen-sinh',
};
const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();
export function topicOf(a: Article): Topic {
  if (/tuyen sinh|trung tuyen|nhap hoc|dang ky (du )?thi|lich thi/.test(plain(a.title))) return 'tuyen-sinh';
  return topicByCategory[a.category] ?? 'nha-truong';
}

const files = import.meta.glob<Article>('../data/articles/*.json', { eager: true, import: 'default' });

/** A timetable often has no text, only a file, so an empty body alone does not hide an article. */
const isLive = (a: Article) =>
  !a.flags.includes('duplicate') && !(a.flags.includes('empty-body') && !a.attachments.length && !a.images.length);

export const articles: Article[] = Object.values(files)
  .filter(isLive)
  .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? '') || Number(b.id) - Number(a.id))
  // Keeps the "3" of the school's name from landing alone on the next line.
  .map((a) => ({ ...a, title: a.title.replace(/Quỳnh Lưu 3/g, 'Quỳnh Lưu\u00a03') }));

export const articlePath = (a: Article) => `/tin-tuc/${a.slug}-${a.id}`;
export const articleUrl = (a: Article) => url(articlePath(a));
export const byTopic = (topic: Topic) => articles.filter((a) => topicOf(a) === topic);
export const formatDate = (iso: string | null) => (iso ? iso.split('-').reverse().join('/') : '');
/** Article bodies hold `media/...` paths; prefix them with the deploy base. */
export const bodyHtml = (html: string) => html.replace(/(src|href)="(media\/[^"]+)"/g, (_, k, p) => `${k}="${url(p)}"`);

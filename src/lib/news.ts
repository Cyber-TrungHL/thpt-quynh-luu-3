import { articles, bodyHtml, topicOf, type Article, type Attachment, type Media } from './articles';
import { fold } from './text';

export const PAGE_SIZE = 12;
/** The first page of all news opens with a lead story and four rows above its grid. */
export const FIRST_PAGE_SIZE = PAGE_SIZE + 5;

export const pageCount = (total: number, first = PAGE_SIZE) => 1 + Math.max(0, Math.ceil((total - first) / PAGE_SIZE));
export function pageItems<T>(list: T[], page: number, first = PAGE_SIZE): T[] {
  const start = page === 1 ? 0 : first + (page - 2) * PAGE_SIZE;
  return list.slice(start, page === 1 ? first : start + PAGE_SIZE);
}

/** Every page after the first, which has its own route. */
export const laterPages = (total: number, first = PAGE_SIZE) =>
  Array.from({ length: pageCount(total, first) - 1 }, (_, i) => i + 2);

export const topicPath = (topic: string) => `/tin-tuc/chu-de/${topic}`;

/** A cover in the body would show twice, so `lead` is only set when the body does not hold it. */
export function articleMedia(a: Article): { lead: Media | null; gallery: Media[] } {
  const all = [a.cover, ...a.images].filter((m): m is Media => !!m);
  const outside = all.filter((m, i) => all.findIndex((n) => n.src === m.src) === i && !a.html.includes(m.src));
  const lead = a.cover && outside[0] === a.cover && a.cover.w >= a.cover.h * 1.2 ? a.cover : null;
  return { lead, gallery: lead ? outside.slice(1) : outside };
}

export function related(a: Article, count = 3): Article[] {
  const others = articles.filter((b) => b.id !== a.id && topicOf(b) === topicOf(a));
  const same = others.filter((b) => b.category === a.category);
  return [...new Set([...same, ...others])].slice(0, count);
}

const isTimetable = (a: Article) => a.category === 'thoi-khoa-bieu' || /thoi khoa bieu|\btkb\b/.test(fold(a.title));
export const timetables = articles.filter(isTimetable);

/** `2026-2027`, from the title when it names one, otherwise from the date (a school year starts in August). */
export function schoolYear(a: Article): string | null {
  const named = a.title.match(/(20\d\d)\s*[-–]\s*(20\d\d)/);
  if (named) return `${named[1]}-${named[2]}`;
  if (!a.date) return null;
  const [year, month] = a.date.split('-').map(Number);
  const start = month! >= 8 ? year! : year! - 1;
  return `${start}-${start + 1}`;
}

const fileKinds: Record<string, string> = {
  pdf: 'PDF', doc: 'Word', docx: 'Word', xls: 'Excel', xlsx: 'Excel', ppt: 'PowerPoint', pptx: 'PowerPoint',
  zip: 'ZIP', rar: 'RAR', jpg: 'Ảnh', jpeg: 'Ảnh', png: 'Ảnh', webp: 'Ảnh',
};
export const fileKind = (f: Attachment) => fileKinds[f.type.toLowerCase()] ?? f.type.toUpperCase();
/** Phones often cannot open Word and Excel files, so these also get a link to Microsoft's online viewer. */
export const viewerUrl = (f: Attachment) =>
  /^(docx?|xlsx?|pptx?)$/i.test(f.type) && /^https?:/.test(f.url)
    ? `https://view.officeapps.live.com/op/view.aspx?src=${encodeURIComponent(new URL(f.url).href)}`
    : null;

const attr = (tag: string, name: string) => tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
/** Body with responsive photos that open in the lightbox, and how many such photos it holds. */
export function articleBody(html: string): { html: string; photos: number } {
  let inLink = false;
  let photos = 0;
  // The page title is the h1, so a body that starts at h3 would skip a level.
  const levelled = /<h2\b/.test(html) ? html : html.replace(/(<\/?)h3\b/g, '$1h2');
  const out = bodyHtml(levelled).replace(/<a\b[^>]*>|<\/a>|<img\b[^>]*>/g, (tag) => {
    if (!tag.startsWith('<img')) {
      inLink = tag !== '</a>';
      return tag;
    }
    const src = attr(tag, 'src');
    const w = Number(attr(tag, 'width'));
    const h = Number(attr(tag, 'height'));
    if (!src || !w || !h || !src.includes('/media/')) return tag;
    const alt = attr(tag, 'alt') ?? '';
    const width = Math.min(w, h > w * 1.2 ? 480 : 672);
    const srcset = w > 640 ? ` srcset="${src.replace(/\.webp$/, '-640.webp')} 640w, ${src} ${w}w" sizes="(min-width: 48rem) ${width}px, 100vw"` : '';
    const img = `<img src="${src}"${srcset} width="${w}" height="${h}" alt="${inLink ? alt : ''}" loading="lazy" decoding="async" style="max-width:min(100%,${width}px)">`;
    if (inLink) return img;
    photos += 1;
    return `<a href="${src}" data-lightbox data-w="${w}" data-h="${h}"${alt ? ` data-caption="${alt}"` : ''} aria-label="Phóng to ảnh${alt ? `: ${alt}` : ` ${photos} trong bài`}">${img}</a>`;
  });
  return { html: out, photos };
}

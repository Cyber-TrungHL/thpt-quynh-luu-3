# Data contract

Static Astro site for THPT Quynh Luu 3 (Nghe An). All content is imported from the
school's current site and its Facebook page into JSON files in `src/data/`.
Files are UTF-8, 2-space indent, Vietnamese text in NFC.

## Article: `src/data/articles/<id>.json`

`<id>` is the number at the end of the old URL (e.g. `421343`). Facebook-only posts use `fb-<yyyymmdd>-<n>`.

```json
{
  "id": "421343",
  "slug": "dang-bo-truong-tong-ket-cong-tac-dang-nam-2026",
  "title": "Đảng bộ trường THPT Quỳnh Lưu 3 tổng kết công tác Đảng năm 2026",
  "originalTitle": "as published",
  "category": "tin-tuc-nha-truong",
  "date": "2026-12-20",
  "excerpt": "one or two sentences taken from the body, max 220 chars",
  "cover": { "src": "media/articles/421343/1.webp", "w": 1600, "h": 1067, "alt": "" },
  "images": [ { "src": "media/articles/421343/2.webp", "w": 1600, "h": 1200, "alt": "" } ],
  "html": "<p>clean body</p>",
  "attachments": [ { "name": "TKB so 1.pdf", "url": "https://...", "type": "pdf" } ],
  "source": "web",
  "sourceUrl": "http://thptquynhluu3.edu.vn/...",
  "flags": []
}
```

- `title`: sentence case, no emoji, no decorative `**`; keep proper nouns, class names (12A1) and acronyms.
  Wording is otherwise unchanged. Never invent facts, names, numbers or dates.
- `date`: the date shown on the article page. `null` if none is shown; do not guess.
- `cover`: `null` when the article has no usable image.
- `html`: only `p h2 h3 ul ol li strong em a table thead tbody tr th td blockquote figure img br`.
  No inline styles, classes, scripts or empty paragraphs. In-body images point at `media/...`
  (no leading slash), and carry width/height. Internal links to the old site become the new slug path if imported.
- Images: webp, max 1600px wide, quality about 78, plus `<name>-640.webp` next to each one.
- `flags`: any of `duplicate`, `personal-data`, `bank-account`, `broken-images`, `empty-body`.

## Page: `src/data/pages/<old-slug>.json`

`{ "slug", "title", "html", "images": [], "attachments": [], "sourceUrl", "structured": {} }`
where `structured` holds facts as data when the page contains a list
(principals with terms, timeline milestones, awards by year, contact details).

## Personal data

Pupils are minors. Do not copy lists that carry birth dates, phone numbers, ID numbers, home
addresses or exam candidate numbers: leave them out of `html`, add the `personal-data` flag, and keep only
`sourceUrl`. Names in ordinary praise articles are fine. Bank account numbers: leave out, flag `bank-account`.

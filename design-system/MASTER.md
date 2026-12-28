# Design system: THPT Quỳnh Lưu 3

Follows the mockup the site owner chose on 2026-12-28 (second design; the first was a flat Swiss poster in the
logo's raw colours). Checked against [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) for
contrast, touch targets, focus, type scale and spacing. The mockup gives layout and mood only: its text and figures were
placeholders, so every word and number on the site comes from the school's own articles and yearbook.

Idea: a trustworthy school portal. Navy and blue lead, red marks what to press, gold is kept for achievements. White
cards with soft corners on very pale blue, with real school photos.

## Tokens (`src/styles/global.css`)

| Token | Value | Use |
|---|---|---|
| ink / muted | `#10243f` / `#52607a` | text |
| navy / navy-deep | `#1b365e` / `#14294a` | top bar, footer, dark button, scrim on photos |
| blue | `#2465b4` | hero disc, focus ring, end of the `band` gradient |
| sky / mist / soft | `#dcebfb` / `#edf5fe` / `#f7f9fc` | pale shapes, pale sections, page background under cards |
| brand / brand-deep | `#bc2836` / `#981d29` | main button, links, icons, current menu item, `eyebrow` |
| gold | `#f0d27a` | on navy or `band` only: award figures, hover, focus |
| line | `#dde6f0` | borders |

Type: Be Vietnam Pro for everything, 400 to 700. Heading line-height never below 1.2, so stacked accents (Ữ, Ể) do not
collide. Sizes: `display-xl` (home title), `display-lg` (section title), `display-md` (lead story).

## Building blocks

- `SectionHead`: optional red `eyebrow`, title (`caps` for the two main home sections), one line of text, link on the right.
- `PageHeader`: pale band with breadcrumb, title, intro and, in its slot, tabs with a red underline.
- `.card` (+ `.card-link` when the whole card is a link), `.tag`, `.band`, `.btn` with `-primary`, `-dark`, `-outline`, `-light`.
- `ArticleCard`: `standard` for grids, `row` for lists beside a lead story.
- `Laurel`: half a wreath beside award figures.

## Rules

- Photos are real school photos, `rounded-xl`. No illustrations, stock photos or emoji. The hero's discs, stripes and dots
  are the only decoration and are hidden from screen readers.
- Sections alternate white, soft and mist; one `band` per page at most. The footer has no top margin: the last section
  brings its own space.
- No invented slogans, numbers, contacts or badges. Leave out what the school does not have (English version, visit
  counter, other social networks).
- Contrast 4.5:1 for text, 3:1 for icons. Touch targets 44px. Visible focus (`on-dark` switches it to gold). One h1 per
  page, no skipped levels.
- Motion: colour 180ms, card lift 220ms, photo zoom 500ms on hover, nothing hidden until scrolled. Respect reduced motion.
- Works at 375, 768, 1024, 1440 and 1920px without sideways scrolling. On large screens only the menu row stays on top.
- Colours only through tokens. Icons only from `@lucide/astro`, plus `FacebookIcon`.

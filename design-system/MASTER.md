# Design system: THPT Quỳnh Lưu 3

Built with [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill). The generator's default for
"education" is Claymorphism with Baloo 2 and Comic Neue, which suits young children's apps. Readers here are pupils of
15 to 18, parents and teachers, so the base is the skill's `editorial-grid-magazine` style with
`minimalism-and-swiss-style`. The design is new and owes nothing to the previous website; only the school's real content
and its official logo carry over.

Idea: a Swiss poster in the colours of the school logo, in the logo's own proportions: sky blue and indigo lead, red is
the accent, yellow is a spark. Lots of white, big photographs.

## Tokens (`src/styles/global.css`)

| Token | Value | Use |
|---|---|---|
| ink / muted | `#1b1340` / `#55516f` | text |
| sky | `#78c4f0` | the one large flat colour area of a page (home hero, mobile menu); text on it is indigo |
| indigo / indigo-deep | `#28166b` / `#1a0d4a` | dark bands, dropdown, footer |
| brand / brand-deep | `#d3201b` / `#a51511` | main action, title hover, link underline, active nav; small areas only |
| sun | `#f5de18` | on indigo only: key figures, focus, hover; never on white or sky |
| mist / line | `#eaf5fd` / `#cdd8e8` | quiet areas, dividers |

Type: Archivo (variable width, 78 to 85%) for headings, because Vietnamese headlines are long and narrow letters keep
them large; Be Vietnam Pro for the interface; Source Serif 4 for article bodies only. Heading line-height never below
1.08, so stacked accents (Ữ, Ể) do not collide. Sizes: `display-xl` (home only), `display-lg` (page title), `display-md` (section).

## Rules

- Real school photos carry the pages, large and uncropped where possible. No illustrations, stock photos, emoji,
  gradients (except a scrim under text on a photo) or glass effects.
- Square corners. Structure comes from the grid, white space and rules (2px ink under page titles, 1px line between rows).
  No boxed cards with shadows.
- Left-aligned, asymmetric grids. Avoid rows of identical cards where a list or a lead story says more.
- Sentence case everywhere. No all-caps labels, no small label above headings, no invented slogans or numbers.
- Contrast 4.5:1 for text, 3:1 for icons. Touch targets 44px. Visible focus (`on-dark` switches it to yellow). One h1 per
  page, no skipped levels.
- Motion: colour 180ms, photo zoom 500ms on hover, nothing hidden until scrolled. Respect reduced motion.
- Works at 375, 768, 1024 and 1440px without sideways scrolling.
- Colours only through tokens. Icons only from `@lucide/astro`.

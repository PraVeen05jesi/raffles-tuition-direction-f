# Raffles Tuition Centre: direction F, "Tamil first."

Build specification for a React application: Vite + React + TypeScript.

Every number in this document was measured from the signed direction F build,
`raffles-F-english.html` (540,337 bytes, one file, zero `<script>` tags), rendered in
Chrome at 1440, 1024, 768 and 390 CSS pixels. Where a value comes from the CSS, the
declaration is quoted. Where a value comes from measurement, the measured number is
given. Nothing here is estimated, and nothing here is a redesign: F's palette, copy,
structure, order and asymmetry are the source of truth. Items F leaves undecided are
listed in section 15 and marked OPEN. Do not fill them with a guess.

---

## Read this first

1. **Build the page F shows, then add motion.** The motion system (section 7) and the
   WebGL glyph (section 8) are additions F does not have. They must not move a single
   element of the static layout. If a moving part changes a static position, it is wrong.
2. **All copy is fixed.** It lives in `src/content/site.ts` as data. Do not rewrite,
   shorten, translate or "improve" it. Placeholders that need client answers are marked
   in the markup and listed in section 11.
3. **Three rules are build requirements, not suggestions.** Prerendered HTML, an error
   boundary that renders real content, and the GSAP context callback argument. Section 13.
4. **One heavy dependency.** Three.js, one canvas, one element, deletable in three file
   edits (section 8.8). GSAP is the second. Nothing else ships JavaScript.
5. **Test at 1440, 1024, 768 and 390.** Those are the widths the design was measured at.
   1081, 821 and 601 are the breakpoint edges and must also be checked (section 9).

---

## 1. What the site is, and who reads it

**The business.** Raffles Tuition Centre Pte Ltd, 7 Hindoo Road, Singapore 209108.
A Tamil tuition centre. Classes are on Saturdays, 10:00 to 17:00. Five students to a
class, ten lessons to a course, ninety minutes a lesson. Primary follows MOE Tamil and
PSLE; Secondary follows O-Level and IGCSE; there is a Junior College group for A-Level
and IB. Fees are $200 for Primary and $300 for Secondary, each shown against a struck
higher rate ($300 and $400). One month is paid at enrolment, then month by month, and
one week's notice stops it.

**The readers.** In the order they arrive:

| Reader | Child | What they are deciding in the first ten seconds |
| --- | --- | --- |
| Tamil-speaking parent, phone, evening | P5 or P6, PSLE Tamil next year | Is this Tamil specifically, is the class small, is it near me, what does it cost, how do I call |
| Parent of a Secondary child | S3 or S4, O-Level or IGCSE Tamil | Same, plus whether the syllabus is the one their child sits |
| Parent of a JC student | A-Level or IB Tamil | Whether there is a class at all, which is the smallest group on the page |
| The child themselves, forwarded the link | Any | Whether the place looks serious and whether the teachers look like teachers |

Two of the six testimonials on the page are from a Maths parent and mention IGCSE English
and O-Level Maths. That is the client's own content and stays as it is (section 11).

**The page's job.** One enquiry, or one call. The page carries exactly one `<h1>`, one
enquiry form, and the phone number twice: in the header, and in the contact block beside
the form. There is no second call to action competing with those.

**What F is, in one paragraph.** A printed prospectus that happens to be a web page. It
is built from full-width colour blocks separated by hairline rules, one serif for
everything that makes an argument, one sans for everything that carries information, and
no decoration except a single Tamil letter used as a watermark and a twelve-letter
alphabet band. It has no cards, no shadows except on the teacher portraits, no icons, no
gradients, no rounded corners except the portraits, and no motion. Its headings are
sentences that make the section's claim ("Nothing locked in.", "A language, not a
subject."), with a small letterspaced label above each one saying what the section is.

**The five rules that keep it F.**

1. **Colour arrives in blocks, never as accents.** Four full-width bands (violet hero,
   teal alphabet band, yellow culture band, violet close) and everything between them is
   `#FFFFFF` or `#F7F7FF`. Nothing is tinted at 8 percent. Nothing is a coloured card.
2. **Two families do the work.** Fraunces (serif) for headings, prices, quotes, fact
   numerals and the hero aside. Inter (sans) for labels, body, table rows, forms and
   legal. Noto Serif Tamil and Noto Sans Tamil appear only where Tamil appears.
3. **The heading is the argument, the eyebrow is the label.** Every section has a
   letterspaced uppercase eyebrow at 11px, then an `<h2>` that states the claim.
4. **Structure is drawn with one hairline, not with boxes.** `1px rgba(31,36,46,.15)`
   above rows, under sections, between columns. No element has a border on all four
   sides. No element has a background except the four bands and the teacher portraits'
   shadow.
5. **Every section head is asymmetric.** Heading in a wider left column, lede in a
   narrower right column, both aligned to the bottom of the row. Measured at 1440:
   620.4px and 507.6px with a 56px gap. This collapses to one column at 1080 and below.

---

## 2. Colour

### 2.1 Tokens

These are F's tokens, verbatim from the build, plus two additions marked NEW that the
contrast work in 2.4 requires.

```css
:root{
  /* ground */
  --paper:#FFFFFF;
  --field:#F7F7FF;

  /* ink */
  --ink:#1F242E;
  --deep:#1B1B25;

  /* brand */
  --violet:#525FE1;
  --violet-d:#3A48D4;
  --yellow:#FEC923;
  --pink:#E51E69;
  --teal:#2CBBC6;

  /* text at rest, as alpha over the ground */
  --body:rgba(31,36,46,.74);
  --mute:rgba(31,36,46,.66);      /* NEW: F ships .56, which fails 4.5:1 at 11px. See 2.4 */

  /* structure */
  --rule:rgba(31,36,46,.15);

  /* layout */
  --gutter:clamp(20px,4.4vw,48px);
}
```

### 2.2 Where each colour is used

| Token | Value | Used for | Measured |
| --- | --- | --- | --- |
| `--paper` | `#FFFFFF` | Page ground, approach / timetable / voices sections, header bar | 4 of 11 bands |
| `--field` | `#F7F7FF` | Courses, teachers and fees sections | 3 of 11 bands |
| `--violet` | `#525FE1` | Hero band, close band, all fact numerals, all `.app__h` headings, course level names, timetable times, policy numerals, phone button | background and text |
| `--violet-d` | `#3A48D4` | Phone button hover only | `:hover` |
| `--yellow` | `#FEC923` | Culture band ground, hero primary button, enquiry button, list bullets, the 18px ழ mark, `.where b` labels | fill, not text on violet |
| `--pink` | `#E51E69` | One lotus petal only | illustration |
| `--teal` | `#2CBBC6` | The alphabet band only | background |
| `--ink` | `#1F242E` | All headings and body on light grounds | text |
| `--deep` | `#1B1B25` | Text on yellow fills (buttons) | text |

`--pink` and `--teal` are the logo's own colours and appear nowhere except the lotus and
the alphabet band. Do not introduce them as accents.

### 2.3 Measured contrast, as F ships it

WCAG 2.2: 4.5:1 for text under 24px (or under 18.66px bold), 3:1 for large text, 3:1 for
UI component boundaries. Ratios computed from the actual composited colours, not from the
token values.

| Pair | Foreground | Background | Ratio | Needs | Result |
| --- | --- | --- | --- | --- | --- |
| Body ink on paper | `#1F242E` | `#FFFFFF` | 15.55 | 4.5 | pass |
| Body ink on field | `#1F242E` | `#F7F7FF` | 14.59 | 4.5 | pass |
| Secondary text `.74` on paper | composite | `#FFFFFF` | 6.62 | 4.5 | pass |
| Secondary text `.74` on field | composite | `#F7F7FF` | 6.39 | 4.5 | pass |
| Muted label `.56` on paper | composite | `#FFFFFF` | 3.74 | 4.5 | **FAIL** |
| Muted label `.56` on field | composite | `#F7F7FF` | 3.65 | 4.5 | **FAIL** |
| Violet text on paper | `#525FE1` | `#FFFFFF` | 5.14 | 4.5 | pass |
| Violet text on field | `#525FE1` | `#F7F7FF` | 4.83 | 4.5 | pass |
| White on violet | `#FFFFFF` | `#525FE1` | 5.14 | 4.5 | pass |
| White `.9` on violet (h1 sub-line, 21px) | composite | `#525FE1` | 4.50 | 4.5 | pass, on the line |
| White `.8` on violet (hero kicker 11px) | composite | `#525FE1` | 3.91 | 4.5 | **FAIL** |
| White `.78` on violet (hero lede 16.5px) | composite | `#525FE1` | 3.81 | 4.5 | **FAIL** |
| White `.8` on violet (close lede 16px) | composite | `#525FE1` | 3.91 | 4.5 | **FAIL** |
| White `.72` on violet (form labels 11px) | composite | `#525FE1` | 3.48 | 4.5 | **FAIL** |
| White `.7` on violet (hero aside caption 12px) | composite | `#525FE1` | 3.38 | 4.5 | **FAIL** |
| White `.6` on violet (privacy 12px, legal 12px) | composite | `#525FE1` | 2.90 | 4.5 | **FAIL** |
| Yellow on violet (`.where b` labels 11px) | `#FEC923` | `#525FE1` | 3.33 | 4.5 | **FAIL** |
| White on teal (vowel letters 33px bold) | `#FFFFFF` | `#2CBBC6` | 2.33 | 3.0 | **FAIL** |
| White `.82` on teal (band caption 11px) | composite | `#2CBBC6` | 2.00 | 4.5 | **FAIL** |
| Ink on teal | `#1F242E` | `#2CBBC6` | 6.69 | 4.5 | pass |
| Ink on yellow (culture heading, 44px) | `#1F242E` | `#FEC923` | 10.07 | 3.0 | pass |
| Ink `.82` on yellow (culture body 17px) | composite | `#FEC923` | 6.52 | 4.5 | pass |
| Ink `.62` on yellow (culture eyebrow 11px) | composite | `#FEC923` | 3.82 | 4.5 | **FAIL** |
| Deep on yellow (buttons) | `#1B1B25` | `#FEC923` | 11.05 | 4.5 | pass |
| White on deep | `#FFFFFF` | `#1B1B25` | 17.07 | 4.5 | pass |
| Form field rule `.4` on violet | composite | `#525FE1` | 2.08 | 3.0 | **FAIL** |
| Ghost link rule `.45` on violet | composite | `#525FE1` | 2.27 | 3.0 | **FAIL** |
| Hairline `.15` ink on paper | composite | `#FFFFFF` | 1.35 | none | decorative, exempt |
| Hero watermark at `.08` | composite | `#525FE1` | 1.07 | none | decorative, exempt |

### 2.4 The changes the rebuild must make

F ships fourteen pairs that fail. Each fix below is the smallest change that passes while
keeping the colour and the look. Apply them as the values in the CSS of sections 3 to 5;
do not revert to F's numbers.

| Where | F ships | Build this | New ratio |
| --- | --- | --- | --- |
| `--mute` token | `rgba(31,36,46,.56)` | `rgba(31,36,46,.66)` | 5.11 on paper, 4.94 on field |
| Culture eyebrow (`.en` inside the yellow band) | inline `rgba(31,36,46,.62)` | `rgba(31,36,46,.70)` | 4.71 on yellow |
| Hero kicker | `rgba(255,255,255,.8)` | `rgba(255,255,255,.95)` | 4.81 |
| Hero lede | `rgba(255,255,255,.78)` | `rgba(255,255,255,.95)` | 4.81 |
| Close lede | `rgba(255,255,255,.8)` | `rgba(255,255,255,.95)` | 4.81 |
| `h1 .en` sub-line | `rgba(255,255,255,.9)` | `rgba(255,255,255,.95)` | 4.81 |
| Hero aside caption | `rgba(255,255,255,.7)` | `rgba(255,255,255,.95)` | 4.81 |
| Form labels | `rgba(255,255,255,.72)` | `rgba(255,255,255,.95)` | 4.81 |
| Privacy line, legal line | `rgba(255,255,255,.6)` | `rgba(255,255,255,.95)` | 4.81 |
| `.where b` labels | `var(--yellow)` | `rgba(255,255,255,.95)` | 4.81 |
| Vowel band letters and caption | white on `#2CBBC6` | `var(--ink)` on `#2CBBC6`, caption at `.85` | 6.69 and 5.08 |
| Form field bottom rule | `rgba(255,255,255,.4)` | `rgba(255,255,255,.65)` | 3.13 |
| Ghost link rule | `rgba(255,255,255,.45)` | `rgba(255,255,255,.65)` | 3.13 |

Two of these change the look and are worth saying out loud, because the client may prefer
F's version:

- **The teal band goes dark-ink instead of white.** White cannot be fixed on `#2CBBC6` by
  any alpha; it tops out at 2.33:1. The two options are a much darker teal (`#17838C`
  gives white exactly 4.50:1) or ink on the brand teal (6.69:1). This document builds the
  second: the brand colour stays, the type goes dark. OPEN if the client wants the band
  darkened instead, which is a one-token change (section 15).
- **The white text on violet gets less grey.** `.78` to `.95` is a visible lift. It is the
  only way to keep small text on `#525FE1` legible. If the client objects, the alternative
  is a darker violet ground (`#3A48D4` gives white 6.87:1) and the softer whites back.

Yellow stays a fill colour on violet: the 18px ழ mark (3.33:1 at 18px bold is large text
and passes 3:1), the two buttons, and the list bullets. It is never small text on violet.

---

## 3. Typography

### 3.1 The four files

F inlines four variable woff2 files as data URIs. Sizes measured from the build:

| Family | Weight axis | Bytes | Used for |
| --- | --- | --- | --- |
| Fraunces | 100 to 900 | 65.8 KB | Every heading, every price, the hero aside, the testimonials, the fact numerals |
| Inter | 100 to 900 | 47.2 KB | Body, labels, tables, forms, nav, buttons, legal |
| Noto Serif Tamil | 100 to 900 | 51.5 KB | The ழ watermark and the twelve vowels |
| Noto Sans Tamil | 100 to 900 | 49.3 KB | One line: the `உயிர் எழுத்து` caption in the alphabet band |

Total 213.8 KB of woff2. Self-host all four; do not call Google Fonts at runtime (F makes
zero network requests and the build must keep it that way). Subset Inter and Fraunces to
`latin`, the Tamil pair to `tamil` plus `latin` for the digits and punctuation they
occasionally carry.

```css
@font-face{font-family:'Fraunces';font-style:normal;font-weight:100 900;font-display:swap;
  src:url('/fonts/fraunces-var.woff2') format('woff2')}
@font-face{font-family:'Inter';font-style:normal;font-weight:100 900;font-display:swap;
  src:url('/fonts/inter-var.woff2') format('woff2')}
@font-face{font-family:'Noto Serif Tamil';font-style:normal;font-weight:100 900;font-display:swap;
  src:url('/fonts/noto-serif-tamil-var.woff2') format('woff2')}
@font-face{font-family:'Noto Sans Tamil';font-style:normal;font-weight:100 900;font-display:swap;
  src:url('/fonts/noto-sans-tamil-var.woff2') format('woff2')}
```

### 3.2 The roles

```css
body{font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
  font-size:17px;line-height:1.65;-webkit-font-smoothing:antialiased}

/* the serif carries the argument */
h1,h2,h3,.fact__n,.fact__word,.app__h,.course__lvl,.course__p b,.tt b,
.hero__aside p,.voice p,.plan b{font-family:Fraunces,Georgia,serif;font-weight:400}

/* the letterspaced label. Never inside a sentence, never on Tamil */
.en{display:block;font-size:11px;font-weight:600;letter-spacing:.19em;
  text-transform:uppercase;color:var(--mute);font-family:Inter,sans-serif}

/* Tamil: its own line-height, no tracking, no transforms, ever */
.ta{font-family:"Noto Serif Tamil",Georgia,serif;font-weight:600;line-height:1.42;letter-spacing:0}
.tas{font-family:"Noto Sans Tamil",Inter,sans-serif;font-weight:500;line-height:1.5;letter-spacing:0}
```

Fraunces is used at weight 400 only. Inter is used at 500, 600 and 700 only. The Tamil
serif is used at 600 (watermark, band cap) and 700 (the twelve letters).

### 3.3 The scale, measured

Left column is the CSS. The four columns to the right are the resolved pixel values in
Chrome at those widths. Line height and tracking are quoted as declared.

| Role | CSS | 1440 | 1024 | 768 | 390 |
| --- | --- | --- | --- | --- | --- |
| Hero H1 | `clamp(52px,7vw,96px)/1.02`, `-.035em` | 96 | 71.68 | 53.76 | 48.36 (see note) |
| H1 sub-line | `clamp(17px,1.5vw,21px)/1.4`, Inter 500 | 21 | 17 | 17 | 17 |
| Hero kicker | `11px/1.65`, `.2em`, Inter 600 | 11 | 11 | 11 | 11 |
| Hero lede | `16.5px/1.65` | 16.5 | 16.5 | 16.5 | 16.5 |
| Hero aside | `clamp(21px,2.1vw,27px)/1.2`, `-.015em` | 27 | 21.5 | 21 | 21 |
| Hero aside caption | `12px/1.65`, `.02em` | 12 | 12 | 12 | 12 |
| Fact numeral | `clamp(30px,3.2vw,42px)/1.0` | 42 | 32.77 | 30 | 26 |
| Fact word | `clamp(21px,2.05vw,28px)/1.2`, `-.015em` | 28 | 21 | 22 | 18 |
| Fact caption | `13.5px/1.65` | 13.5 | 13.5 | 13.5 | 12 |
| Vowel band letters | `clamp(21px,2.6vw,33px)/1.35`, `.01em` | 33 | 26.62 | 21 | 18 |
| Section H2 | `clamp(32px,4vw,54px)/1.04`, `-.03em` | 54 | 40.96 | 32 | 32 |
| Section lede | `16px/1.65` | 16 | 16 | 16 | 16 |
| Approach head | `clamp(23px,2.4vw,30px)/1.12`, `-.02em` | 30 | 24.58 | 23 | 23 |
| Approach body | `15px/1.65` | 15 | 15 | 15 | 15 |
| Course level | `clamp(32px,3.4vw,46px)/1.02`, `-.03em` | 46 | 34.82 | 32 | 32 |
| Course name | `clamp(20px,2.1vw,26px)/1.15` | 26 | 21.5 | 20 | 20 |
| Price | `clamp(36px,4vw,52px)/1.0`, `-.03em` | 52 | 40.96 | 36 | 36 |
| Price struck | `17px` | 17 | 17 | 17 | 17 |
| Course meta / list | `13px` / `14.5px`, both `/1.65` | 13 / 14.5 | same | same | same |
| Timetable time | `13px/1.65`, `.06em`, Inter 600 | 13 | 13 | 13 | 13 |
| Timetable name | `clamp(19px,1.9vw,24px)/1.15`, `-.015em` | 24 | 19.46 | 19 | 19 |
| Timetable note | `14px/1.65` | 14 | 14 | 14 | 14 |
| Culture H2 | `clamp(28px,3.2vw,44px)/1.06`, `-.025em` | 44 | 32.77 | 28 | 28 |
| Culture body | `17px/1.65` | 17 | 17 | 17 | 17 |
| Teacher name | `14px/1.25`, Inter 600 | 14 | 14 | 14 | 14 |
| Teacher role | `11px/1.65`, `.13em`, Inter 600 | 11 | 11 | 11 | 11 |
| Testimonial | `clamp(16px,1.5vw,19px)/1.5` | 19 | 16 | 16 | 16 |
| Testimonial credit | `11px/1.65`, `.15em`, Inter 600 | 11 | 11 | 11 | 11 |
| Plan cell head | `clamp(20px,2vw,25px)/1.15`, `-.015em` | 25 | 20.48 | 20 | 20 |
| Plan cell note | `12.5px/1.65` | 12.5 | 12.5 | 12.5 | 12.5 |
| Policy row | `14.5px/1.65` | 14.5 | 14.5 | 14.5 | 14.5 |
| Policy numeral | `11px/1.65`, Inter 700 | 11 | 11 | 11 | 11 |
| Close H2 | `clamp(28px,3.2vw,44px)/1.06`, `-.025em` | 44 | 32.77 | 28 | 28 |
| Close lede | `16px/1.65` | 16 | 16 | 16 | 16 |
| Contact label | `11px/1.65`, `.17em`, Inter 600 | 11 | 11 | 11 | 11 |
| Contact line | `15.5px/1.55` | 15.5 | 15.5 | 15.5 | 15.5 |
| Form label | `11px/1.65`, `.17em`, Inter 600 | 11 | 11 | 11 | 11 |
| Field text | `16px` | 16 | 16 | 16 | 16 |
| Button | `12.5px/1.65`, `.1em`, Inter 700 | 12.5 | 12.5 | 12.5 | 12.5 |
| Privacy / legal | `12px/1.55` / `12px/1.65` | 12 | 12 | 12 | 12 |

Note on the H1 at 390: the 600 breakpoint replaces the hero clamp with
`clamp(42px,12.4vw,60px)`, which resolves to 48.36 at 390. Without it the hero line would
be 52px at 390 and "Tamil first." would not fit the 350px column.

Measured line counts, needed for the line reveal in section 7.4:

| Text | 1440 | 1024 | 768 | 390 |
| --- | --- | --- | --- | --- |
| Hero H1 "Tamil first." | 1 | 1 | 1 | 1 |
| H1 sub-line | 2 | 2 | 2 | 2 |
| "Two programmes, one subject." | 2 | 1 | 1 | 2 |
| "One Saturday, start to finish." | 2 | 1 | 1 | 2 |
| "Who will teach your child." | 1 | 1 | 1 | 2 |
| The other five H2s | 1 | 1 | 1 | 1 |
| Hero lede | 5 | 5 | 5 | 7 |

### 3.4 Measure, and the tracking rule

Every body block has a cap: hero lede `44ch`, section lede `46ch`, approach body `46ch`,
culture body `42ch`, close lede `38ch`, `h1 .en` `24ch`. Keep them. They are why the
right-hand column of every section head reads as a column and not as a paragraph.

Tracking is negative on every serif display size and positive on every uppercase label.
The two never mix: a serif heading never gets `.02em`, a label never gets `-.02em`. Tamil
never gets tracking in either direction, because it breaks the script's shaping; F's Tamil
rules are `letter-spacing:0` and `text-transform:none`.

---

### 3.5 The scale as CSS

Every size in the table above, as one copyable block. This is the complete type layer; the
per-band CSS in section 5 does not repeat font sizes except where it must (the hero, the
band and the media queries).

```css
/* display: Fraunces 400, negative tracking */
h1 .disp      {font-size:clamp(52px,7vw,96px);  line-height:1.02; letter-spacing:-.035em}
.sh h2        {font-size:clamp(32px,4vw,54px);  line-height:1.04; letter-spacing:-.03em}
.culture h2,
.close h2     {font-size:clamp(28px,3.2vw,44px);line-height:1.06; letter-spacing:-.025em}
.course__lvl  {font-size:clamp(32px,3.4vw,46px);line-height:1.02; letter-spacing:-.03em; color:var(--violet)}
.course__p b  {font-size:clamp(36px,4vw,52px);  line-height:1.0;  letter-spacing:-.03em}
.app__h       {font-size:clamp(23px,2.4vw,30px);line-height:1.12; letter-spacing:-.02em; color:var(--violet)}
.fact__n      {font-size:clamp(30px,3.2vw,42px);line-height:1.0;  color:var(--violet)}
.fact__word   {font-size:clamp(21px,2.05vw,28px);line-height:1.2; letter-spacing:-.015em}
.course h3    {font-size:clamp(20px,2.1vw,26px);line-height:1.15}
.tt b         {font-size:clamp(19px,1.9vw,24px);line-height:1.15; letter-spacing:-.015em}
.plan b       {font-size:clamp(20px,2vw,25px);  line-height:1.15; letter-spacing:-.015em}
.hero__aside p{font-size:clamp(21px,2.1vw,27px);line-height:1.2;  letter-spacing:-.015em}
.voice p      {font-size:clamp(16px,1.5vw,19px);line-height:1.5}

/* labels: Inter 600, positive tracking, always uppercase */
.en                             {font-size:11px; line-height:1.65; letter-spacing:.19em}
.app__en,.course__en            {font-size:11px; line-height:1.65; letter-spacing:.17em}
label,.where b                  {font-size:11px; line-height:1.65; letter-spacing:.17em}
.tt time                        {font-size:13px; line-height:1.65; letter-spacing:.06em; color:var(--violet)}
.tch p                          {font-size:11px; line-height:1.65; letter-spacing:.13em}
.voice footer                   {font-size:11px; line-height:1.65; letter-spacing:.15em}
.band__cap                      {font-size:11px; line-height:1.65; letter-spacing:.16em}
.hero__kick                     {font-size:11px; line-height:1.65; letter-spacing:.2em}
.btn,.ghost,form button         {font-size:12.5px; line-height:1.65; letter-spacing:.1em}
.nav .nl                        {font-size:11.5px; line-height:1.65; letter-spacing:.14em}

/* body: Inter 400 */
body,p                          {font-size:17px; line-height:1.65}
.hero__lede                     {font-size:16.5px; line-height:1.65}
.sh p,.close p.lede             {font-size:16px; line-height:1.65}
.app__i p:not(.app__h):not(.app__en){font-size:15px; line-height:1.65}
.course li                      {font-size:14.5px; line-height:1.65}
.policy div                     {font-size:14.5px; line-height:1.65}
.tt span                        {font-size:14px; line-height:1.65}
.course__s                      {font-size:13px; line-height:1.65}
.course__p s                    {font-size:17px}
.plan span                      {font-size:12.5px; line-height:1.65}
.where address                  {font-size:15.5px; line-height:1.55}
input,select,textarea           {font-size:16px}
.privacy                        {font-size:12px; line-height:1.55}
.legal                          {font-size:12px; line-height:1.65}
h1 .en                          {font-size:clamp(17px,1.5vw,21px); line-height:1.4; letter-spacing:0}
.tch h3                         {font-size:14px; line-height:1.25; font-weight:600}

/* the four sizes that change at a breakpoint */
@media (max-width:820px){ .fact__word{font-size:22px} }
@media (max-width:600px){
  h1 .disp{font-size:clamp(42px,12.4vw,60px)}
  .fact__n{font-size:26px}
  .fact__word{font-size:18px; line-height:1.15; margin-top:6px}
  .fact__en{font-size:12px}
  .band__letters{font-size:18px; letter-spacing:0}
}
```

---

## 4. Spacing and the grid

### 4.1 The reset

F's reset, which the block CSS in section 5 assumes. Copy it verbatim; without it the
browser's default paragraph margins inflate every band.

```css
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
body{margin:0;background:var(--paper);color:var(--ink);
  font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
  font-size:17px;line-height:1.65;-webkit-font-smoothing:antialiased}
img{max-width:100%;display:block}
a{color:inherit}
h1,h2,h3{margin:0;font-weight:400}
p{margin:0}
figure{margin:0}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
```

Two deliberate omissions. `<blockquote>` is **not** reset: F lets the UA margin stand, and
section 5.10 reproduces it explicitly with `margin:17px 40px`. `<ul>` is **not** reset
globally: the only list on the page is the course list, which sets its own `margin` and
`list-style:none`.

### 4.2 The container

```css
.shell{max-width:1280px;margin:0 auto;padding:0 var(--gutter)}
:root{--gutter:clamp(20px,4.4vw,48px)}
```

Measured, per width:

| Width | Gutter (measured) | Shell | Content column | First text x |
| --- | --- | --- | --- | --- |
| 1440 | 48px | 1280 (centred, x=80) | 1184 | 128 |
| 1024 | 45.06px | 1024 | 933.9 | 45 |
| 768 | 33.79px | 768 | 700.4 | 33.8 |
| 390 | 20px | 390 | 350 | 20 |

The gutter is `4.4vw` until it reaches 48px at 1091px wide, then it is fixed. Below 455px
it is fixed at 20px. That is the whole of F's horizontal system: one number, one
container, no inner wrappers. Every section's content starts at the same x. Measured: the
hero H1, the section H2s, the contact H2, the legal line, the fact cells, the approach
cells, the timetable rows and the teacher figures all report the same left edge at all
four widths.

### 4.3 Vertical rhythm

| Band | CSS | 1440 | 1024 | 768 | 390 |
| --- | --- | --- | --- | --- | --- |
| Hero top / bottom | `clamp(46px,6vw,84px)` / `clamp(40px,5vw,64px)` | 84 / 64 | 61.44 / 51.2 | 46.08 / 40 | 46 / 40 |
| Section `.sec` | `clamp(56px,7vw,100px)` both | 100 | 71.68 | 56 | 56 |
| Culture band | `clamp(46px,6vw,84px)` both | 84 | 61.44 | 46.08 | 46 |
| Close band | `clamp(56px,7vw,96px)` top, 0 bottom | 96 | 71.68 | 56 | 56 |
| Alphabet band | `22px` / `24px` | 22 / 24 | same | same | same |

Section head to content: `.sh { margin-bottom: clamp(32px,4vw,52px) }`, measured 52 at
1440, 40.96 at 1024, 32 at 768 and 390.

Page height, measured, no motion: 6,995px at 1440, 7,413 at 1024, 8,824 at 768, 10,340 at
390. If the rebuild differs by more than a few pixels, something moved.

Band order and measured tops at 1440: header 0 (88 tall, sticky), hero 89, facts 705,
band 887, approach 978, courses 1833, timetable 2684, culture 3406, teachers 3794, voices
4454, fees 5613, close 6237.

### 4.4 The twelve grids, measured at 1440

| Block | Template | Measured columns | Gap |
| --- | --- | --- | --- |
| Hero | `minmax(0,1.15fr) minmax(0,.85fr)` | 647.67 / 478.73 | `clamp(20px,4vw,60px)` = 57.6 |
| Facts | `repeat(4,minmax(0,1fr))` | 296 x 4 | none, hairlines do the work |
| Section head | `minmax(0,1.1fr) minmax(0,.9fr)` | 620.39 / 507.61 | `clamp(18px,4vw,56px)` = 56 |
| Approach | `1fr 1fr` | 560 / 560 | column `clamp(28px,4.5vw,64px)` = 64 |
| Courses | `1fr 1fr` | 592 / 592 | none, a hairline between |
| Teachers | `repeat(5,minmax(0,1fr))` | 214.4 x 5 | `clamp(14px,2.2vw,28px)` = 28 |
| Voices | `1fr 1fr` | 560 / 560 | column 64 (see 5.10) |
| Plan | `repeat(3,minmax(0,1fr))` | 394.66 x 3 | none, hairlines |
| Policy | `1fr 1fr` | 564 / 564 | column `clamp(24px,4vw,56px)` = 56 |
| Close | `minmax(0,1fr) minmax(0,.95fr)` | 577.64 / 548.77 | 57.6 |
| Form | `minmax(0,1fr) minmax(0,1fr)` | 262.38 / 262.39 | `20px 24px` |
| Timetable row | `150px minmax(0,1fr) minmax(0,1fr)` | 150 / 517 / 517 | none |

The asymmetry in the hero, the section head and the close band is the design: 1.15/0.85,
1.1/0.9 and 1/0.95. Do not make any of them `1fr 1fr`.

### 4.5 The hairline

One rule, used everywhere: `1px solid rgba(31,36,46,.15)` on light grounds,
`1px solid rgba(255,255,255,.3)` on the violet bands. It appears as `border-top` above
rows (approach items, course lists, testimonial quotes, policy rows, timetable rows,
contact rows), as `border-bottom` under sections, as `border-right` between fact and plan
cells, and as `border-left` between the two course columns. It is never a full box and
never drawn in another colour.

---

## 5. The page, section by section

Twelve blocks in this order: bar, hero, facts, alphabet band, approach, courses, timetable,
culture, teachers, voices, fees, close. Each subsection gives the copy, the structure, the
measured type, the CSS, and what the React component must contain. Build them in this
order; the prompt in the companion file sequences them.

### 5.1 The bar

**Copy.** Logo (image, 669 x 259 source, rendered 103 x 40). Nav: Courses, Timetable,
Teachers, Fees. Then the phone: `+65 9001 2345`.

**Behaviour.** Sticky at `top:0`, 88px tall, `rgba(255,255,255,.95)` with a 10px backdrop
blur, `border-bottom: 1px solid var(--rule)`. Nav is `display:none` below 1080. At 600 the
bar drops to 68px, the logo to 30px and the phone button to 12px text with 10/13 padding.

**Structure.** Logo left, nav pushed right by `margin-left:auto`, phone button last. The
phone button is the only filled element in the bar.

```css
.bar{position:sticky;top:0;z-index:60;background:rgba(255,255,255,.95);
  backdrop-filter:blur(10px);border-bottom:1px solid var(--rule)}
.bar__in{display:flex;align-items:center;gap:30px;height:88px}
.brand img{height:40px;width:auto}
.nav{margin-left:auto;display:flex;gap:26px;align-items:flex-start}
.nav a{text-decoration:none;display:block;padding:4px 0;border-bottom:1px solid transparent}
.nav a:hover{border-color:var(--violet)}
.nav a:focus-visible{outline:2px solid var(--violet);outline-offset:4px}
.nav .nl{display:block;font-size:11.5px;font-weight:600;letter-spacing:.14em;
  text-transform:uppercase;color:var(--ink)}
.tel{font-size:13px;font-weight:600;text-decoration:none;color:#fff;background:var(--violet);
  padding:12px 18px;white-space:nowrap;transition:background .18s}
.tel:hover{background:var(--violet-d)}
.tel:focus-visible{outline:2px solid var(--violet);outline-offset:3px}
```

**Component.** `Bar.tsx`. Contains the only sticky element on the page and the target of
motion M21. The phone link is `tel:+6590012345` and must stay in the DOM at every width,
including below 1080 where the nav disappears.

### 5.2 The hero

**Copy.** Kicker: `ழ Welcome · MOE & Cambridge · Singapore`. H1: `Tamil first.` with the
sub-line `Tamil tuition in Singapore, Primary and Secondary`. Lede: the paragraph beginning
"At Raffles Tuition Centre, we believe that every child has the potential to excel…".
Buttons: `Enquire about a place` (to `#enquire`), `See the Saturday` (to `#timetable`).
Aside: `Five students in a class.` over `The size of the room, and the reason every child
is read.`

**Structure.** Violet ground, full bleed, `overflow:hidden`. Inside: an absolutely
positioned ழ watermark (the one WebGL/illustration element, section 8), then a two-column
grid at 1.15/0.85 with the left column carrying kicker, H1, lede and buttons, and the
right column carrying the aside, bottom-aligned to the left column's last line
(`align-items:end`), separated by a `1px` white `.28` rule.

**Measured.** Hero 615.5 tall at 1440 (89 to 705), 665.7 at 1024, 610.1 at 768, 716 at 390.
Watermark 560px at 1440 (42vw clamped), positioned `right:-2%; top:-14%`, so it overflows
the right edge and is clipped by the hero. It is the only element on the page that
overflows the viewport, at every width, by design.

```css
.hero{background:var(--violet);color:#fff;position:relative;overflow:hidden}
.hero__wm{position:absolute;right:-2%;top:-14%;font-family:"Noto Serif Tamil",serif;
  font-weight:600;font-size:clamp(280px,42vw,560px);line-height:1;color:#fff;opacity:.08;
  pointer-events:none;user-select:none}
.hero__in{position:relative;display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);
  gap:clamp(20px,4vw,60px);padding-top:clamp(46px,6vw,84px);
  padding-bottom:clamp(40px,5vw,64px);align-items:end}
.hero__kick{display:flex;align-items:center;gap:14px;font-size:11px;font-weight:600;
  letter-spacing:.2em;text-transform:uppercase;color:rgba(255,255,255,.95)}
.hero__kick .mk{font-family:"Noto Serif Tamil",serif;font-weight:700;font-size:18px;
  letter-spacing:0;text-transform:none;color:var(--yellow);line-height:1}
.hero h1{margin-top:26px}
h1 .disp{display:block;font-family:Fraunces,Georgia,serif;font-weight:400;
  font-size:clamp(52px,7vw,96px);line-height:1.02;color:#fff;letter-spacing:-.035em}
h1 .en{display:block;margin-top:18px;font-size:clamp(17px,1.5vw,21px);font-weight:500;
  letter-spacing:0;text-transform:none;color:rgba(255,255,255,.95);line-height:1.4;max-width:24ch}
.hero__lede{margin-top:26px;color:rgba(255,255,255,.95);max-width:44ch;font-size:16.5px}
.acts{display:flex;align-items:center;gap:24px;margin-top:32px;flex-wrap:wrap}
.btn{display:inline-block;background:var(--yellow);color:var(--deep);text-decoration:none;
  font-size:12.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;
  padding:17px 26px;transition:background .18s}
.btn:hover{background:#fff}
.btn:focus-visible{outline:2px solid #fff;outline-offset:3px}
.ghost{font-size:12.5px;font-weight:600;letter-spacing:.09em;text-transform:uppercase;
  text-decoration:none;color:#fff;border-bottom:1px solid rgba(255,255,255,.65);padding-bottom:4px}
.ghost:focus-visible{outline:2px solid #fff;outline-offset:4px}
.hero__aside{border-left:1px solid rgba(255,255,255,.28);padding-left:clamp(18px,2.6vw,32px);
  display:flex;flex-direction:column;gap:16px;padding-bottom:6px}
.hero__aside p{font-family:Fraunces,Georgia,serif;font-size:clamp(21px,2.1vw,27px);
  line-height:1.2;color:#fff;font-weight:400;letter-spacing:-.015em}
.hero__aside span{font-size:12px;color:rgba(255,255,255,.95);letter-spacing:.02em}
```

**Component.** `Hero.tsx` plus `HeroGlyph.tsx` (section 8) and `GlyphStatic.tsx` (the
fallback). The H1 must be the only `<h1>` on the page and must be one DOM text node that
the line splitter can wrap without breaking selection (section 7.4).

### 5.3 The facts band

**Copy.** Four cells: `5 / Five / Students per class`, `10 / Ten / Lessons per course`,
`90 / Ninety / Minutes a lesson`, `10:00 / Saturdays / From ten in the morning`.

**Structure.** Four equal columns, hairline between, numerals in violet, the word in
Fraunces below, the caption in Inter below that. White ground. `border-bottom` on the band.

```css
.facts{border-bottom:1px solid var(--rule)}
.facts__grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}
.fact{padding:clamp(26px,3vw,38px) clamp(16px,2.4vw,30px) clamp(26px,3vw,34px) 0;
  border-right:1px solid var(--rule)}
.fact:last-child{border-right:0}
.fact:not(:first-child){padding-left:clamp(16px,2.4vw,30px)}
.fact__n{display:block;font-family:Fraunces,Georgia,serif;font-size:clamp(30px,3.2vw,42px);
  line-height:1;font-weight:400;color:var(--violet)}
.fact__word{display:block;font-family:Fraunces,Georgia,serif;font-weight:400;
  font-size:clamp(21px,2.05vw,28px);line-height:1.2;margin-top:8px;color:var(--ink);
  letter-spacing:-.015em}
.fact__en{display:block;margin-top:4px;font-size:13.5px;color:var(--body)}
```

**Measured.** 183 tall at 1440, 155 at 1024, 287 at 768 (two columns), 243 at 390. The
numeral and the word are the same string in two forms ("5" then "Five"); both are in the
markup and both stay.

**Component.** `Facts.tsx`, driven by an array of four objects in `site.ts`.

### 5.4 The alphabet band

**Copy.** Tamil caption `உயிர் எழுத்து`, English label `The twelve vowels`, then the
twelve letters `அ ஆ இ ஈ உ ஊ எ ஏ ஐ ஒ ஓ ஔ`.

**Structure.** Teal ground, one flex row: caption block left, letters right, wrapping at
390. This is the only teal on the page.

**Change from F.** F sets the letters white on teal, which measures 2.33:1 and fails even
the 3:1 large-text threshold. The rebuild sets them in ink (6.69:1) and keeps the brand
teal. See 2.4.

```css
.band{background:var(--teal);color:var(--ink);padding:22px 0 24px}
.band__in{display:flex;align-items:center;gap:clamp(16px,3vw,40px);flex-wrap:wrap}
.band__cap{font-size:11px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;
  color:rgba(31,36,46,.85);white-space:nowrap}
.band__cap .tas{display:block;font-size:13px;letter-spacing:0;text-transform:none;
  margin-bottom:3px;font-family:"Noto Sans Tamil",Inter,sans-serif;font-weight:500;line-height:1.5}
.band__letters{display:flex;gap:clamp(8px,1.6vw,20px);flex-wrap:wrap;
  font-family:"Noto Serif Tamil",serif;font-weight:700;
  font-size:clamp(21px,2.6vw,33px);line-height:1.35;letter-spacing:.01em}
```

**Component.** `VowelBand.tsx`. Twelve letters as twelve spans (needed for the stagger in
M10), inside one `<p lang="ta">` with `aria-label="The twelve Tamil vowels"`. Do not add
`letter-spacing` above `.01em` and never uppercase them.

**Measured.** 90.5 tall at 1440, 87 at 1024 and 768, 121 at 390 (the letters wrap to two
lines and the caption goes full width).

### 5.5 The approach

**Copy.** Eyebrow `Our Approach`. H2 `What every lesson does.` Lede: "Our goal is not only
to help students achieve excellent results, but also to instill confidence, critical
thinking, and a love for learning that will benefit them for life." Five items, each a
head, an uppercase tag and a body:

| Head | Tag | Body |
| --- | --- | --- |
| Taught to the syllabus | Curriculum | Lessons are carefully crafted in line with the Ministry of Education (MOE) and Cambridge syllabus. |
| Five to a class | Class size | Ensuring every student receives personal attention. |
| One step at a time | Method | Simplifying difficult topics into easy-to-understand concepts. |
| Ready for the paper | Exams | Focused preparation with past-year papers, mock tests, and proven answering techniques. |
| The language and its roots | Culture | For Tamil tuition, we not only teach the language but also promote cultural appreciation. |

**Structure.** Two columns, hairline above every item, 26px vertical padding inside each.
With five items in a two-column grid the fifth sits alone in the left column at 1440 and
1024, and every item is full width below 820. That is F's behaviour and it stays. OPEN:
whether the fifth should span both columns (section 15).

```css
.app{display:grid;grid-template-columns:1fr 1fr;gap:0 clamp(28px,4.5vw,64px)}
.app__i{padding:26px 0;border-top:1px solid var(--rule)}
.app__i .app__h{font-family:Fraunces,Georgia,serif;font-weight:400;
  font-size:clamp(23px,2.4vw,30px);line-height:1.12;color:var(--violet);margin-top:0;
  letter-spacing:-.02em}
.app__en{font-size:11px;font-weight:600;letter-spacing:.17em;text-transform:uppercase;
  color:var(--mute);margin-top:6px}
.app__i p:not(.app__h):not(.app__en){font-size:15px;color:var(--body);margin-top:12px;max-width:46ch}
```

**Component.** `Approach.tsx`, five items from `site.ts`. Each item is its own reveal
target (M12), so each is its own element with a stable ref.

### 5.6 The courses

**Copy.** Eyebrow `Our Courses`. H2 `Two programmes, one subject.` Lede: "Both are taught
in small groups and aligned to the MOE syllabus and the Cambridge curriculum. Primary
covers PSLE preparation; Secondary covers O-Level and IGCSE."

Left column: level `Primary`, tag `PSLE preparation`, name `Tamil Tuition Primary
(Singapore)`, price `$200` with `$300` struck, meta `10 lessons · 90 minutes each · 5
students`, four list items. Right column: level `Secondary`, tag `O-Level & IGCSE`, name
`Tamil Tuition Secondary (Singapore)`, price `$300` with `$400` struck, same meta, five
list items.

**Structure.** `#F7F7FF` ground. Two equal columns split by a `1px` hairline; each column
keeps 43.2px of padding away from the rule at 1440. The price is the largest number on the
page after the H1: 52px.

```css
.courses{display:grid;grid-template-columns:1fr 1fr;gap:0}
.course{padding:0 clamp(20px,3vw,44px) 0 0}
.course + .course{border-left:1px solid var(--rule);padding:0 0 0 clamp(20px,3vw,44px)}
.course__lvl{font-family:Fraunces,Georgia,serif;font-weight:400;
  font-size:clamp(32px,3.4vw,46px);line-height:1.02;color:var(--violet);letter-spacing:-.03em}
.course__en{font-size:11px;font-weight:600;letter-spacing:.17em;text-transform:uppercase;
  color:var(--mute);margin-top:2px}
.course h3{font-family:Fraunces,Georgia,serif;font-size:clamp(20px,2.1vw,26px);
  margin-top:16px;line-height:1.15}
.course__p{display:flex;align-items:baseline;gap:10px;margin-top:14px}
.course__p b{font-family:Fraunces,Georgia,serif;font-weight:400;
  font-size:clamp(36px,4vw,52px);letter-spacing:-.03em;line-height:1}
.course__p s{font-size:17px;color:var(--mute)}
.course__s{font-size:13px;color:var(--body);margin-top:10px}
.course ul{list-style:none;margin:22px 0 0;padding:0}
.course li{font-size:14.5px;padding:10px 0;border-top:1px solid var(--rule);color:var(--body)}
.course li::before{content:"";display:inline-block;width:6px;height:6px;background:var(--yellow);
  margin-right:10px;vertical-align:middle}
```

**Component.** `Courses.tsx` with a `CourseColumn` child used twice. The struck price is a
`<s>` element, not a class on a span, because it carries meaning. Each list item is two
lines at every width (measured), which is why the yellow bullet sits at `vertical-align:
middle` rather than on the baseline.

### 5.7 The timetable

**Copy.** Eyebrow `Every Saturday`. H2 `One Saturday, start to finish.` Lede: "All classes
run on Saturdays at 7 Hindoo Road. A parent can drop a Primary child at ten and a Secondary
child at half past eleven, and collect both in the afternoon." Five rows:

| Time | Name | Note |
| --- | --- | --- |
| 10:00 – 11:30 | Primary | MOE Tamil |
| 11:30 – 13:00 | Secondary | O-Level / IGCSE Tamil |
| 13:00 – 14:00 | Lunch | Break between classes |
| 14:00 – 15:30 | Junior College | A-Level / IB Tamil |
| 15:30 – 17:00 | Practice | Additional practice and revision |

**Structure.** A three-column row template `150px 1fr 1fr`, hairline above each row and
one under the last. The lunch row is the only one whose name is muted (`tt--break`). Times
in violet, 600 weight, tracked `.06em`, in `<time>`.

```css
.tt{display:grid;grid-template-columns:150px minmax(0,1fr) minmax(0,1fr);align-items:baseline;
  padding:18px 0;border-top:1px solid var(--rule)}
.tt:last-child{border-bottom:1px solid var(--rule)}
.tt time{font-size:13px;font-weight:600;letter-spacing:.06em;color:var(--violet)}
.tt b{font-family:Fraunces,Georgia,serif;font-weight:400;font-size:clamp(19px,1.9vw,24px);
  line-height:1.15;letter-spacing:-.015em}
.tt span{font-size:14px;color:var(--body)}
.tt--break b{color:var(--mute)}
```

**Component.** `Timetable.tsx`. Below 820 the template becomes `1fr 1fr` and the time
moves to its own row (`grid-column:1/-1`), which is measured at 85.5 tall per row at 390.

### 5.8 The culture band

**Copy.** Eyebrow `Language & Cultural Roots` in ink at `.70`. H2 `A language, not a
subject.` Body: "For Tamil tuition, we not only teach the language but also promote
cultural appreciation. It is one of the five things every lesson is built on, and the
reason the class is taught as a language rather than a subject." Then the lotus.

**Structure.** Yellow ground, the only warm block on the page, 388 tall at 1440. Two
columns at `1fr .9fr`: text left, lotus right at 300px wide, `margin-left:auto`, vertically
centred. This is the band that pins (M15).

```css
.culture{background:var(--yellow);color:var(--ink);padding:clamp(46px,6vw,84px) 0}
.culture__in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.9fr);
  gap:clamp(20px,4vw,60px);align-items:center}
.culture h2{font-family:Fraunces,Georgia,serif;font-weight:400;
  font-size:clamp(28px,3.2vw,44px);margin-top:8px;line-height:1.06;letter-spacing:-.025em}
.culture p{margin-top:16px;font-size:17px;color:rgba(31,36,46,.82);max-width:42ch}
.culture svg{width:100%;max-width:300px;height:auto;margin-left:auto;display:block}
```

**Component.** `Culture.tsx` plus `Lotus.tsx`. The eyebrow here is the one `.en` that is
not `--mute`; it takes `rgba(31,36,46,.70)` because the ground is yellow.

### 5.9 The teachers

**Copy.** Eyebrow `Your teachers`. H2 `Who will teach your child.` Lede: "Our tutors are
experienced, passionate, and dedicated educators who have successfully guided students
across different levels. They bring both subject expertise and a nurturing approach to
ensure every child learns effectively and enjoys the process." Five portraits: Rajamohan
Marudhan (Tamil Teacher), Suganthi Angelin Mary (Tamil Teacher), Priya Devi (Mathematics
Teacher), Karthik Rajan (Science Teacher), Lakshmi Krishnan (English Teacher).

**Structure.** `#F7F7FF` ground. Five equal columns, 28px gap, each a `<figure>` with a
square image at `object-position:50% 0`, an 18px radius and a two-part shadow, then the
name in Inter 600 at 14px and the role in tracked caps at 11px.

```css
.tch{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));
  gap:clamp(14px,2.2vw,28px);margin-top:clamp(26px,3vw,38px)}
.tch figure{margin:0}
.tch img{width:100%;aspect-ratio:1;object-fit:cover;object-position:50% 0;border-radius:18px;
  box-shadow:0 1px 0 rgba(27,27,37,.08),0 14px 30px -18px rgba(27,27,37,.35)}
.tch h3{font-family:Inter,sans-serif;font-size:14px;font-weight:600;margin-top:14px;line-height:1.25}
.tch p{font-size:11px;font-weight:600;letter-spacing:.13em;text-transform:uppercase;
  color:var(--mute);margin-top:5px}
```

**Component.** `Teachers.tsx`. Five columns at 1440 and 1081 (214 and 178 wide), three
columns at 820 (237), two at 600 and 390 (267 and 168). This is the only block on the page
with a radius and a shadow; do not add either anywhere else.

### 5.10 The voices

**Copy.** Eyebrow `Student feedback`. H2 `In their own words.` Lede: "Six remarks from the
parents and students who sit in these classes." Six blockquotes with a credit line each:
P6 parent (PSLE Tamil), S3 student (O-Level Tamil), Primary 5 parent, S4 student (IGCSE
English), P6 parent (PSLE Maths), S3 student (O-Level Maths).

**Structure.** Two columns of three, hairline above each quote, quote in Fraunces with the
opening and closing marks drawn in violet by `::before` and `::after`, credit in tracked
caps with the first line in ink and the second in mute.

**Measured quirk to decide.** F sets `padding` on `.voice` but never resets the UA margin
on `<blockquote>`, so each quote box is inset 40px on both sides and 17px on top inside its
560px grid cell. Measured: the quote text starts at x=168 while the section heading above
starts at x=128, so the rules and the quotes do not line up with the rest of the page. OPEN
(section 15). The build default below keeps F's geometry, because the render is the
reference, but the inset is a bug in F rather than a decision. If the client agrees, set
`.voice{margin:0}` and the columns align.

```css
.voices{display:grid;grid-template-columns:1fr 1fr;gap:0 clamp(28px,4.5vw,64px)}
.voice{padding:24px 0;border-top:1px solid var(--rule);margin:17px 40px}
/* the margin reproduces F's UA blockquote inset, see O2. Do not add width:calc(); the auto
   width plus these margins is what produced F's measured 480px quote column */
.voice p{font-family:Fraunces,Georgia,serif;font-size:clamp(16px,1.5vw,19px);line-height:1.5}
.voice p::before{content:"\201C";color:var(--violet)}
.voice p::after{content:"\201D";color:var(--violet)}
.voice footer{margin-top:12px;font-size:11px;font-weight:600;letter-spacing:.15em;
  text-transform:uppercase;color:var(--mute)}
.voice footer b{display:block;color:var(--ink);font-weight:600}
```

**Component.** `Voices.tsx`. Six items, two columns, reading order left to right then down
(the DOM order is 1,2,3,4,5,6 in row-major order and the CSS grid places them that way).
Measured heights: the block is 1,159 tall at 1440 and 2,049 at 390.

### 5.11 The fees

**Copy.** Eyebrow `Fees`. H2 `Nothing locked in.` Lede: "One month is paid at enrolment,
the rest month by month, and a week's notice is all it takes to stop." Three plan cells:
`Month one / Paid at enrolment`, `Then monthly / Topped up as you go`, `Stop / One week's
notice`. Four numbered policy rows:

1. Parents are required to pay one month's tuition fees upfront at the time of enrolment.
2. Subsequent fees can be topped up on a monthly basis.
3. There is no long-term commitment – parents may choose to discontinue at any time.
4. To terminate tuition, simply notify the centre at least 1 week in advance.

**Structure.** `#F7F7FF` ground. A three-cell plan strip with hairlines above, below and
between, then a two-column policy grid with a hairline above each row and a violet numeral.

```css
.plan{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));
  border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)}
.plan div{padding:24px clamp(16px,2vw,28px) 26px 0;border-right:1px solid var(--rule)}
.plan div:last-child{border-right:0}
.plan div:not(:first-child){padding-left:clamp(16px,2vw,28px)}
.plan b{display:block;font-family:Fraunces,Georgia,serif;font-weight:400;
  font-size:clamp(20px,2vw,25px);line-height:1.15;letter-spacing:-.015em}
.plan span{display:block;margin-top:4px;font-size:12.5px;color:var(--body)}
.policy{display:grid;grid-template-columns:1fr 1fr;gap:0 clamp(24px,4vw,56px);
  margin-top:clamp(22px,3vw,32px)}
.policy div{display:flex;gap:14px;padding:13px 0;font-size:14.5px;color:var(--body);
  border-top:1px solid var(--rule)}
.policy i{font-style:normal;font-size:11px;font-weight:700;color:var(--violet);padding-top:.25em}
```

**Component.** `Fees.tsx`. The three plan cells and four policy rows are separate arrays so
the motion can stagger them independently.

### 5.12 The close, and the enquiry form

**Copy.** Eyebrow `Visit us`. H2 `Come and see a Saturday.` Lede: "Tell us your child's
level and the exam they are preparing for, and we will reply with the class that fits."
Three contact blocks: Campus (`7 Hindoo Road / Singapore 209108`), Contact (`+65 9001
2345`, `hello@rafflestuition.sg`), Classes (`Saturdays, 10:00 – 17:00`). Form: Parent's
name, Phone or email, Child's level (four options), What would you like to ask?, Send
enquiry, and the privacy line. Legal row: `Raffles Tuition Pte Ltd © 2026. All rights
reserved.` and `Design direction F · English copy`.

**Structure.** Violet ground, full bleed, `padding-top:clamp(56px,7vw,96px)` and no bottom
padding. Two columns at `1fr .95fr`: text and contact left, form right. The contact block
has a hairline above it and a hairline between each of its three rows. The form is a
two-column grid with full-width fields for level, message, button and privacy.

```css
.close{background:var(--violet);color:#fff;padding:clamp(56px,7vw,96px) 0 0}
.close__in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.95fr);
  gap:clamp(26px,4vw,64px)}
.close h2{font-family:Fraunces,Georgia,serif;font-weight:400;
  font-size:clamp(28px,3.2vw,44px);margin-top:10px;color:#fff;line-height:1.06;
  letter-spacing:-.025em}
.close .en{color:rgba(255,255,255,.95)}
.close p.lede{margin-top:18px;color:rgba(255,255,255,.95);max-width:38ch;font-size:16px}
.where{border-top:1px solid rgba(255,255,255,.3);padding-top:24px;margin-top:34px}
.where div{padding:16px 0;border-bottom:1px solid rgba(255,255,255,.22)}
.where b{display:block;font-size:11px;font-weight:600;letter-spacing:.17em;
  text-transform:uppercase;color:rgba(255,255,255,.95);margin-bottom:7px}
.where address{font-style:normal;font-size:15.5px;line-height:1.55;color:rgba(255,255,255,.92)}
.where a{text-decoration:none;border-bottom:1px solid rgba(255,255,255,.65)}
form{margin-top:28px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px 24px}
.f{display:flex;flex-direction:column;gap:8px;min-width:0}
.f--full{grid-column:1/-1}
label{font-size:11px;font-weight:600;letter-spacing:.17em;text-transform:uppercase;
  color:rgba(255,255,255,.95)}
input,select,textarea{font:inherit;font-size:16px;width:100%;min-width:0;color:#fff;
  background:transparent;border:0;border-bottom:1px solid rgba(255,255,255,.65);
  padding:9px 0;border-radius:0}
input:focus,select:focus,textarea:focus{outline:none;border-color:var(--yellow);
  box-shadow:0 1px 0 0 var(--yellow)}
input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid var(--yellow);
  outline-offset:2px}
select option{color:var(--deep)}
textarea{resize:vertical;min-height:60px}
form button{grid-column:1/-1;justify-self:start;margin-top:6px;font:inherit;font-size:12.5px;
  font-weight:700;letter-spacing:.1em;text-transform:uppercase;background:var(--yellow);
  color:var(--deep);border:0;padding:17px 28px;cursor:pointer;transition:background .18s}
form button:hover{background:#fff}
form button:focus-visible{outline:2px solid #fff;outline-offset:3px}
.privacy{grid-column:1/-1;font-size:12px;color:rgba(255,255,255,.95);line-height:1.55;max-width:44ch}
.legal{display:flex;justify-content:space-between;gap:18px;flex-wrap:wrap;
  margin-top:clamp(40px,5vw,64px);padding:24px 0 28px;border-top:1px solid rgba(255,255,255,.28);
  font-size:12px;color:rgba(255,255,255,.95)}
```

**Component.** `Enquiry.tsx`. Notes that matter:

- Every field keeps a permanent visible `<label>`. No placeholder-as-label, ever.
- The form is `<form action="#" method="post">` in F: it is not wired to anything. The
  rebuild keeps it unwired until the centre's mailbox is confirmed (OPEN, section 11), but
  the markup must be ready for a `POST` to a configured endpoint. Do not invent an endpoint.
- The `<select>` carries the browser's own arrow in F (no custom chevron). Keep it: the
  design has no icons, and a CSS chevron would be one.
- The four level options are exactly: `Primary (MOE Tamil)`, `Secondary (O-Level /
  IGCSE)`, `Junior College (A-Level / IB)`, `Not sure yet`.
- Legal row: measured 72.8 tall at 1440, 110.6 at 390 (wraps to two lines).

---

## 6. The illustration system

F has three drawn things and no others. There are no icons, no arrows, no chevrons, no
patterns, no gradients, no stock photography beyond the five portraits, and no decorative
rules other than the hairline in 4.5.

### 6.1 The ழ mark

One letter, three uses, all of them the same glyph:

| Use | Where | Size | Colour | Opacity |
| --- | --- | --- | --- | --- |
| Watermark | Hero, absolutely positioned, `right:-2%; top:-14%` | `clamp(280px,42vw,560px)` | `#FFFFFF` | `.08` |
| Kicker mark | Before `Welcome · MOE & Cambridge · Singapore` | 18px | `var(--yellow)` | 1 |

The watermark is the one WebGL element (section 8). When WebGL is off it is the static SVG
below. The kicker mark is always static text, never a canvas.

### 6.2 The glyph path

The letterform below was extracted from the same Noto Serif Tamil file the build inlines,
at `U+0BB4`, 1,063 characters of path data, glyph bounds `98,-363` to `860,559` in a
1,000-unit em. Save it as `src/assets/glyph-zh.svg` and import it twice: once as an inline
SVG for the fallback, once as path data for the extruded mesh.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 762 922" aria-hidden="true" focusable="false">
  <g transform="translate(98,559) scale(1,-1)">
    <path d="M319 -363Q267 -363 226.0 -344.0Q185 -325 161.5 -290.0Q138 -255 138 -209Q138 -168 157.0 -136.5Q176 -105 209.0 -87.0Q242 -69 282 -69Q317 -69 348.5 -81.5Q380 -94 408 -125L374 -162Q355 -142 333.5 -132.5Q312 -123 287 -123Q247 -123 221.5 -147.5Q196 -172 196 -212Q196 -236 208.5 -257.5Q221 -279 245.0 -292.5Q269 -306 305 -306Q346 -306 374.0 -290.5Q402 -275 424.0 -252.0Q446 -229 469.0 -205.5Q492 -182 521.5 -160.0Q551 -138 583 -122Q567 -152 563.0 -181.0Q559 -210 559 -243Q559 -300 566.0 -333.0Q573 -366 586 -363Q599 -360 604.0 -337.0Q609 -314 609 -264Q609 -196 590.0 -132.0Q571 -68 528 -14Q485 40 417 70Q349 100 253 100Q160 100 96.0 50.0Q32 0 32 -96Q32 -166 70.0 -211.5Q108 -257 172 -257Q236 -257 275.0 -212.0Q314 -167 314 -96Q314 -30 275.0 15.0Q236 60 172 60Q126 60 92.0 33.0Q58 6 58 -40Q58 -84 88.0 -110.0Q118 -136 162 -136Q186 -136 206.0 -126.0Q226 -116 240 -100L276 -134Q256 -160 224.0 -174.0Q192 -188 154 -188Q84 -188 36.0 -140.0Q-12 -92 -12 -16Q-12 76 56.0 138.0Q124 200 253 200Q360 200 432.0 160.0Q504 120 552 52Q600 -16 626 -96Q640 -60 640 -8Q640 60 620.0 108.0Q600 156 560 172Q520 188 468 188L468 244Q540 244 590.0 222.0Q640 200 663.0 156.0Q686 112 686 48Q686 -40 660 -104Q634 -168 590 -196L590 -196Q560 -178 540 -148Q520 -118 505 -80Q490 -42 483 -2Q476 38 478 74Q440 30 414 -14Q388 -58 372 -108Q356 -158 356 -216Q356 -272 366.0 -312.0Q376 -352 396 -352Q416 -352 426.0 -312.0Q436 -272 436 -216Q436 -156 424 -104Q412 -52 388 -12L438 18Q466 -30 480 -90Q494 -150 494 -216Q494 -286 476.0 -338.0Q458 -390 420 -390Q382 -390 364.0 -338.0Q346 -286 346 -216Q346 -150 362 -94Q378 -38 408 12Q438 62 478 100Q518 138 566 158Q614 178 660 178L660 178" fill="currentColor"/>
  </g>
</svg>
```

The path is a simplification of the drawn outline: it traces the letterform as it appears
in the hero, which is what the page needs. If the rebuild wants the exact original, extract
it again with `fonttools` from the inlined woff2 at `U+0BB4` using `SVGPathPen`; the
command is in the prompt file's appendix.

### 6.3 The twelve-vowel band

Twelve letters, one line, in the Tamil serif at 700. They are set in ink on the brand teal
(2.4). At 1440 they occupy 610.5px and fit on one line; at 390 they wrap to two. Each
letter is its own span so the stagger in M10 has something to stagger, and the group is one
`<p lang="ta">` with an English `aria-label`.

### 6.4 The lotus

One inline SVG, 300 by 220, three petals and a stem, in violet, teal and pink. This is the
only place `--pink` appears. Exact markup from F:

```svg
<svg viewBox="0 0 300 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <g transform="translate(150,196)">
    <path d="M0 -160 C34 -112 34 -38 0 6 C-34 -38 -34 -112 0 -160 Z" fill="#525FE1"/>
    <path d="M-12 4 C-74 -12 -118 -62 -122 -138 C-62 -118 -20 -66 -12 4 Z" fill="#2CBBC6"/>
    <path d="M12 4 C74 -12 118 -62 122 -138 C62 -118 20 -66 12 4 Z" fill="#E51E69"/>
    <line x1="0" y1="4" x2="0" y2="24" stroke="#1F242E" stroke-width="3"/>
  </g>
</svg>
```

The centre petal is violet, the left teal, the right pink, and the stem is a 3px ink line.
No animation is applied to the individual petals beyond the group transform in M15; the
petals do not draw themselves stroke by stroke, because they are fills, not strokes.

### 6.5 The portraits

Five JPEGs, 360 by 360, roughly 25 KB each, cropped square with `object-position:50% 0`.
Measured upscale: 214px box at 1440 means 428px at 2x, so 360px sources are 0.84x of what a
Retina screen wants. Request 480 by 480 replacements before launch (section 12). Do not
apply a filter, duotone, or grayscale.

---

## 7. Motion

F has none. It ships zero `<script>` tags, so every animation below is new. The system is
written to be invisible as a system: it makes the page arrive, it never performs.

### 7.1 Principles

1. **Nothing loops.** No marquee, no pulse, no idle float, no cursor follower, no
   auto-rotating anything. If the user stops scrolling, the page stops moving.
2. **Nothing over 1.4 seconds.** The longest entrance is 1.2s (the glyph). Everything else
   is 0.4s to 0.9s.
3. **Every reveal fires once.** `once: true` on every ScrollTrigger except the header
   condense (M21), which is reversible by design because a sticky header must return to its
   rest state at the top of the page.
4. **Motion never changes layout.** Every animated property is `opacity`, `transform`,
   `clip-path` or a colour. Nothing animates `height`, `width`, `margin`, `padding` or
   `top`. The one exception is the brand logo's height inside the fixed-height header
   (M21), which cannot reflow the page because the header is sticky.
5. **The page is complete without motion.** With JavaScript off, with reduced motion on, or
   with GSAP failing to load, every element sits in its final state. That means the CSS
   must never set `opacity:0` as the resting state; the initial hidden state is applied by
   the animation setup, not by the stylesheet.

### 7.2 Setup

```ts
// src/motion/gsap.ts
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)
ScrollTrigger.config({ ignoreMobileResize: true })
export { gsap, ScrollTrigger, useGSAP }
```

Two rules that come from a real failure on this project (section 13):

```ts
// CORRECT. The context is taken from the callback argument.
useGSAP(() => {
  gsap.context((self) => {
    const lines = self.selector!('.line__in')
    self.add(() => { gsap.to(lines, { yPercent: 0, duration: 0.9 }) })
  }, root)
}, { scope: root })

// WRONG. This throws "Cannot access 'ctx' before initialization" on a warm cache,
// inside a useEffect, with no error boundary, and blanks the page.
useGSAP(() => {
  const ctx = gsap.context(() => { ctx.add(() => {}) })   // do not do this
}, { scope: root })
```

`useGSAP` from `@gsap/react` already creates a `gsap.context` scoped to the element and
reverts it on unmount. Use it for everything. Only reach for an explicit `gsap.context`
when you need `self.selector`, and then always take the context from the callback argument.

Fonts change line breaks, and line breaks are what the line reveal depends on:

```ts
document.fonts.ready.then(() => ScrollTrigger.refresh())
```

### 7.3 The numbered table

Every animation on the page. "Trigger" is the ScrollTrigger start unless the row says load.
"Ease" is a GSAP ease string. "Stagger" is the per-child delay.

| # | Element | Trigger | Property | From → To | Duration | Ease | Stagger |
| --- | --- | --- | --- | --- | --- | --- | --- |
| M01 | Hero kicker | load, delay .10 | `opacity`, `y` | 0, 8px → 1, 0 | 0.50 | `power2.out` | none |
| M02 | H1 lines (1 line at every width) | load, delay .15 | `yPercent` inside a masked line | 100 → 0 | 0.90 | `power3.out` | 0.07 |
| M03 | H1 sub-line (2 lines) | load, delay .45 | `opacity`, `y` | 0, 10px → 1, 0 | 0.55 | `power2.out` | 0.06 |
| M04 | Hero lede | load, delay .55 | `opacity`, `y` | 0, 12px → 1, 0 | 0.70 | `power2.out` | none |
| M05 | Hero buttons row | load, delay .65 | `opacity`, `y` | 0, 10px → 1, 0 | 0.60 | `power2.out` | 0.05 |
| M06 | Hero aside rule | load, delay .70 | `scaleY` (origin top) | 0 → 1 | 0.80 | `power2.inOut` | none |
| M07 | Hero aside text (2 children) | load, delay .85 | `opacity`, `y` | 0, 10px → 1, 0 | 0.55 | `power2.out` | 0.08 |
| M08 | Hero glyph (canvas or SVG) | load, delay .20 | `opacity`, `scale` | 0, 0.96 → .08, 1 | 1.20 | `power2.out` | none |
| M09 | Fact cells (4) | each cell at `top 88%` | rule `scaleX`, then content `opacity`+`y` | 0 → 1; 0,8px → 1,0 | 0.60 then 0.50 | `power2.out` | 0.09 across the row |
| M10 | Vowel letters (12) | band at `top 92%` | `opacity`, `y` | 0, 6px → 1, 0 | 0.50 | `power2.out` | 0.03 |
| M11 | Section head (6 instances: eyebrow, H2 lines, lede) | head at `top 82%` | `opacity`+`y`; H2 lines `yPercent`; lede `opacity`+`y` | as M03/M04 | 0.45 / 0.85 / 0.60 | `power3.out` | 0.07 on H2 lines, 0.06 on the pair |
| M12 | Approach items (5) | each item at `top 88%` | rule `scaleX`; head, tag, body `opacity`+`y` | 0 → 1; 0,8px → 1,0 | 0.60 then 0.50 | `power2.out` | 0.06 inside the item |
| M13 | Course column (2) | column at `top 85%` | level lines `yPercent`; price `opacity`+`scale`; list items `opacity`+rule `scaleX` | 0.98 → 1; 0 → 1 | 0.70 / 0.60 / 0.45 | `power3.out` | 0.04 on list items |
| M14 | Timetable rows (5) | first row at `top 85%` | rule `scaleX`; time, name, note `opacity` | 0 → 1 | 0.50 / 0.45 | `power2.out` | 0.05 across rows |
| M15 | Culture band pin + lotus | band at `top top`, `scrub: 0.6`, `pin: true`, `end: +=80%` | lotus `rotation`, `scale` | -8deg, 0.96 → 8deg, 1 | scroll-driven | `none` | none |
| M16 | Teacher figures (5) | grid at `top 85%` | `opacity`+`y`; image `scale` | 0, 14px → 1, 0; 1.04 → 1 | 0.70 | `power2.out` | 0.07 |
| M17 | Testimonial quotes (6) | each column at `top 85%` | rule `scaleX`; quote `opacity`+`y` | 0 → 1; 0, 10px → 1, 0 | 0.55 / 0.60 | `power2.out` | 0.06 within the column |
| M18 | Plan cells (3) and policy rows (4) | plan at `top 85%` | rule `scaleX`; text `opacity`+`y` | 0 → 1 | 0.50 / 0.45 | `power2.out` | 0.06 and 0.05 |
| M19 | Contact rows (3) and form fields (5) | close band at `top 78%` | `opacity`, `x` for rows; `opacity`, `y` for fields | -8px → 0; 8px → 0 | 0.50 / 0.45 | `power2.out` | 0.06 and 0.05 |
| M20 | Legal row | close band at `top 60%` | `opacity` | 0 → 1 | 0.40 | `none` | none |
| M21 | Header condense (reversible) | `top -24` toggle | brand `height` 40 → 34, bar `background` to `#FFFFFF`, `border-bottom-color` to full rule | as listed | 0.25 | `power2.out` | none |

CSS transitions, not GSAP, and not part of the table: `.btn` and `.tel` background `.18s`,
`.nav a` border-colour `.18s`, input border-colour `.18s`.

### 7.4 Text reveals by line, never by character

Only the hero H1 and the eight H2s split. The ledes, the body copy, the
testimonials, the timetable and the form never split, because interrupting a sentence a
parent is reading is the opposite of calm.

The splitter runs once per element, after `document.fonts.ready`, and produces this shape:

```html
<h2 class="split"><span class="line"><span class="line__in">Two programmes,</span></span>
<span class="line"><span class="line__in">one subject.</span></span></h2>
```

```css
.split .line{display:block;overflow:hidden}
.split .line__in{display:block;will-change:transform}
```

```ts
// src/motion/splitLines.ts
export function splitLines(el: HTMLElement): number {
  const words = el.textContent!.trim().split(/\s+/)
  el.setAttribute('aria-label', words.join(' '))
  el.textContent = ''
  const spans = words.map((w) => {
    const s = document.createElement('span')
    s.textContent = w + ' '
    s.style.display = 'inline-block'
    el.appendChild(s)
    return s
  })
  const rows = new Map<number, HTMLElement[]>()
  for (const s of spans) {
    const top = Math.round(s.offsetTop)
    rows.set(top, [...(rows.get(top) ?? []), s])
  }
  el.textContent = ''
  for (const [, group] of [...rows.entries()].sort((a, b) => a[0] - b[0])) {
    const line = document.createElement('span')
    line.className = 'line'
    const inner = document.createElement('span')
    inner.className = 'line__in'
    inner.textContent = group.map((s) => s.textContent!.trim()).join(' ')
    line.appendChild(inner)
    el.appendChild(line)
  }
  return rows.size
}
```

Rules for the splitter:

- Keep the original text in `aria-label` so screen readers and search engines read one
  sentence, not a pile of fragments.
- Set `yPercent:100` on `.line__in` from JavaScript, not in CSS, so a failed script leaves
  the heading visible.
- Run it after fonts load and call `ScrollTrigger.refresh()` afterwards.
- Measured line counts are in 3.3. Do not hardcode them; the splitter measures.
- If the element is a single line, still wrap it, so the mask works the same everywhere.

### 7.5 Scroll behaviour

**What pins.** Exactly one band: the culture band (yellow). It pins at `top top` for `+80%`
of the viewport height while the lotus rotates from -8deg to 8deg and scales from 0.96 to
1, and the band's heading and body reveal at the 30 percent mark of the pin. Then it
releases. Nothing else pins, and nothing pins below 821px or under reduced motion.

Why only one: the page is 6,995px at 1440 already, a pin adds scroll length, and this is the
single emotional beat in an otherwise documentary page. Pinning the facts band or the
timetable would turn a prospectus into a slideshow.

**What reveals.** Everything else, in document order, at the triggers in 7.3. Reveals are
`once: true`, so scrolling back up does not replay them. This is deliberate: a parent who
scrolls up to re-read the fees should not have to wait for the fees to arrive again.

**What the header does.** It stays 88px tall at every scroll position (68px at 600 and
below) and condenses rather than shrinks: on crossing 24px it becomes solid white, the
hairline under it becomes fully visible, and the logo goes from 40px to 34px. Coming back
to the top reverses it. It never hides, never slides away, and never overlaps the hero's
H1, because it is sticky and the hero starts below it.

**Anchor links.** `html{scroll-behavior:smooth}` in F. Keep it, but wrap it in
`@media (prefers-reduced-motion: no-preference)`. With reduced motion the jump is instant.

### 7.6 Reduced motion

Under `prefers-reduced-motion: reduce`:

- Every animation in the table is skipped and every element renders in its final state.
- The splitter does not run. Text stays as plain text nodes, so selection and search work
  normally.
- The culture band does not pin; the lotus sits at rotation 0 and scale 1.
- The header does not condense.
- The Three.js canvas is not mounted at all; the static SVG specimen renders instead
  (section 8.6).
- `scroll-behavior` is `auto`.

Implement with one `gsap.matchMedia()` block, not with a conditional sprinkled through the
components:

```ts
const mm = gsap.matchMedia()
mm.add('(prefers-reduced-motion: no-preference)', () => {
  // every timeline in 7.3 lives in here
})
// nothing is created for the reduce branch, so nothing needs reverting
```

### 7.7 Rules for the implementer

- One `ScrollTrigger` per element, `once: true`, `invalidateOnRefresh: true`.
- Never animate more than 12 elements in one timeline; the twelve vowels are the maximum
  and they are 0.03s apart for that reason.
- `will-change: transform` only on `.line__in` and the canvas, and never on a parent that
  contains text.
- No `ScrollTrigger` inside a component that unmounts without `useGSAP`, or the triggers
  leak and the page starts firing animations for elements that are gone.
- Test with the CPU throttled to 4x in DevTools. If a reveal drops frames at 4x, reduce the
  duration, not the count.

---

## 8. Three.js: the one WebGL element

### 8.1 What it is, and what it costs

The hero's ழ watermark becomes a single WebGL canvas: the letterform as an extruded mesh,
rotated by the hero's scroll progress and by nothing else. One element, one canvas, one
file. It is the only WebGL on the page and the only heavy dependency.

**The cost, measured, not estimated.** Built with three@0.169.0 and esbuild 0.23.0,
`--bundle --minify --format=esm`, gzipped at 9:

| Bundle | Raw | Gzip |
| --- | --- | --- |
| `three`, the set specified in 8.7 | 503,993 B | 127,845 B |
| `three` + `SVGLoader` | 531,167 B | 137,369 B |
| `gsap` + `ScrollTrigger` | 113,485 B | 44,558 B |
| `react` + `react-dom/client`, production, hydrated | 142,028 B | 45,542 B |

So the glyph costs about 128 KB gzip: 2.8 times React and 2.9 times GSAP, for one letter.
Everything else on the page (React, the app's own code, the CSS) comes to roughly 60 KB gzip
together. It is the one heavy thing on the page, it is on
the critical path of the first screen, and it buys a faint letter rotating by about 32
degrees across one viewport of scroll.

**Say it plainly to the client.** At the opacity F uses (8 percent, behind the H1, half
cropped by the hero's right edge), the extrusion is invisible. What reads on screen is a
silhouette rotating. Section 8.9 gives a 0 KB route that produces the same thing. Build
the Three.js version because it was asked for, and know that deleting it is a two-minute
change that removes 128 KB from the page.

### 8.2 The contract

| Property | Value |
| --- | --- |
| Position | `absolute`, `right:-2%`, `top:-14%`, inside the hero's `overflow:hidden` |
| Box | `clamp(280px,42vw,560px)` square, the same as the text watermark it replaces |
| Canvas | `width/height` = box × `min(devicePixelRatio, 2)`, CSS size = box |
| Opacity | `.08`, set on the material, not on the wrapper |
| Interaction | `pointer-events:none`, `aria-hidden="true"`, `tabindex` absent |
| z-order | behind the hero's copy, above the hero's background |
| Mount | once, when the hero enters the viewport, and never again |
| Unmount | `dispose()` the geometry, the material, the renderer, and the canvas |

The element is decoration. It carries no text, no link and no information. If it fails, the
page is unchanged for a screen reader and unchanged for a crawler.

### 8.3 Geometry

The path from 6.2 is the shape. Two ways to turn it into geometry; use the second.

1. `TextGeometry` with a typeface JSON. Rejected: it needs a converted font file for the
   whole Tamil block, which is hundreds of kilobytes for one glyph.
2. `SVGLoader` parses the path, `ShapeGeometry` or `ExtrudeGeometry` turns the shape into a
   mesh. Use this, and skip `SVGLoader` if you want the smaller bundle: a 20-line parser for
   the `M/L/Q/C/Z` commands in that single path is enough, and it removes about 9 KB gzip.

Extrusion: `depth = 0.18 * glyphHeight`, `bevelEnabled: false`, `curveSegments: 12`. The
bevel adds geometry and reads as a soft edge, which fights the page's flat, printed feel.
Scale the mesh so its bounding box fills the canvas box, and centre it on the bounding box,
not on the origin: the glyph's bounds are `98,-363` to `860,559`, so the origin is not the
centre.

### 8.4 Camera and transform

```ts
const camera = new PerspectiveCamera(38, 1, 1, 2000)
camera.position.set(0, 0, 900)

// scroll progress, 0 at the top of the hero, 1 when the hero has scrolled past
mesh.rotation.y = MathUtils.lerp(-0.28, 0.28, progress)   // about 32 degrees total
mesh.rotation.x = MathUtils.lerp(0.06, -0.04, progress)   // a 6 degree tilt, no more
```

No auto-rotation. No `requestAnimationFrame` loop. No OrbitControls, no drag, no pointer
response: a parent scrolling past on a phone must not be able to spin the letter.

### 8.5 Rendering, and when it stops

Render on demand. There is no animation loop, so there is nothing to pause.

```ts
// the only place render() is called, other than resize
ScrollTrigger.create({
  trigger: heroRef.current,
  start: 'top top',
  end: 'bottom top',
  scrub: 0.6,
  onUpdate: (self) => {
    mesh.rotation.y = MathUtils.lerp(-0.28, 0.28, self.progress)
    mesh.rotation.x = MathUtils.lerp(0.06, -0.04, self.progress)
    renderer.render(scene, camera)
  },
})
```

Pause rules, all satisfied by render-on-demand:

- **Off screen:** no scroll progress changes, so no renders. Do not add a loop "just in
  case". If you later add anything that changes without scroll, gate it on an
  `IntersectionObserver` and stop the loop when the canvas leaves the viewport.
- **Tab hidden:** `visibilitychange` sets a flag; no work happens while hidden because
  nothing is running. On return, render once.
- **Context lost:** listen for `webglcontextlost`, `preventDefault()`, then on
  `webglcontextrestored` rebuild the mesh and render once.
- **Resize:** debounce 150ms, resize the renderer and the camera, render once.
- **DPR change** (moving the window between screens): re-read `min(devicePixelRatio, 2)` on
  resize.

### 8.6 Fallback matrix

| Condition | What renders |
| --- | --- |
| No WebGL context | the static SVG from 6.2, same box, same opacity |
| `prefers-reduced-motion: reduce` | the static SVG |
| JavaScript off or the chunk fails to load | the static SVG, because it is in the prerendered HTML |
| Save-Data on, or `navigator.connection.effectiveType` is `2g` or `slow-2g` | the static SVG |
| Everything fine | the canvas |

The static SVG is the default in the markup. The canvas replaces it only after the module
has loaded and the context has been created, so the page never has a hole where the letter
should be.

```tsx
// HeroGlyph.tsx, the whole idea
export function HeroGlyph({ box }: { box: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [useWebGL, setUseWebGL] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!canUseWebGL()) return
    let dispose: (() => void) | undefined
    let cancelled = false
    import('./glyphWebGL').then(({ mountGlyph }) => {
      if (cancelled || !ref.current) return
      dispose = mountGlyph(ref.current, box)
      setUseWebGL(true)
    }).catch(() => { /* stay on the SVG */ })
    return () => { cancelled = true; dispose?.() }
  }, [box])

  return (
    <div className="hero__wm" aria-hidden="true" ref={ref} style={{ width: box, height: box }}>
      {!useWebGL && <GlyphStatic />}
    </div>
  )
}
```

The dynamic `import()` keeps three out of the initial bundle and out of the server render.
`mountGlyph` returns its own disposer, which is the only contract between the two files.

### 8.7 Imports

Import only these, named, from `three`:

```ts
import {
  WebGLRenderer, Scene, PerspectiveCamera, Mesh,
  ExtrudeGeometry, Shape, MeshBasicMaterial, MathUtils,
} from 'three'
```

No `Group`, no lights, no `MeshStandardMaterial` (there is nothing to light: the material is
unlit white at 8 percent), no `OrbitControls`, no `SVGLoader`, no post-processing, no
`Clock`, no `AnimationMixer`. That set measures 503,993 bytes raw and 127,845 bytes gzip.

### 8.8 Deleting it

Three edits, no other file touched:

1. Delete `src/components/glyphWebGL.ts`.
2. In `HeroGlyph.tsx`, delete the `useEffect` and render `<GlyphStatic />` unconditionally.
   Keep the wrapper and its class; it is the same box.
3. `npm uninstall three`.

Nothing else imports three, so nothing else changes. If you also want the scroll rotation
without WebGL, see 8.9.

### 8.9 The cheaper route, which gives the same picture

A single inline SVG with a scroll-driven transform, in the same box, at the same 8 percent:

```css
.hero__wm svg{width:100%;height:100%;display:block;will-change:transform;
  transform:perspective(900px) rotateY(var(--wm-ry,0deg)) rotateX(var(--wm-rx,0deg))}
```

```ts
ScrollTrigger.create({
  trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: 0.6,
  onUpdate: (self) => {
    const ry = -16 + 32 * self.progress      // -16deg to +16deg
    const rx = 3 - 6 * self.progress
    wmRef.current?.style.setProperty('--wm-ry', `${ry}deg`)
    wmRef.current?.style.setProperty('--wm-rx', `${rx}deg`)
  },
})
```

That is 0 KB of JavaScript beyond the ScrollTrigger already on the page, works on every
browser that runs the rest of the site, and at 8 percent opacity behind a heading it is
indistinguishable from the WebGL version in a side-by-side. It does not do real depth: the
perspective foreshortening is the same trick a CSS card flip uses. If the client ever asks
for the letter to be lit, bevelled or actually three-dimensional, the WebGL version in 8.1
to 8.7 is what to bring back.

Decision for this build: ship the Three.js version, because it was asked for, and keep
8.8's deletion recipe in the README so the 128 KB can come out in one commit if the page
needs to get faster.

---

## 9. Responsive collapse rules

Three breakpoints, in this order, exactly as F. Measured behaviour at each edge is given so
the rebuild can be checked against it.

### 9.1 At 1080 and below (nav out, asymmetry in)

```css
@media (max-width:1080px){
  .nav{display:none}
  .hero__in{grid-template-columns:1fr;align-items:start}
  .hero__aside{border-left:0;border-top:1px solid rgba(255,255,255,.28);padding:18px 0 0}
  .sh{grid-template-columns:1fr;align-items:start}
  .close__in{grid-template-columns:1fr}
}
```

- The nav disappears; the phone button stays. Below 1080 there is no way to jump to a
  section from the header, which is F's decision and stays.
- The hero, every section head and the close band become one column. Measured at 1024: the
  hero is 665.7 tall, taller than at 1440, because the aside drops below the copy.
- The hero aside's left rule becomes a top rule, so it still reads as a separated block.

### 9.2 At 820 and below (two columns become one, facts go 2x2)

```css
@media (max-width:820px){
  .hero__wm{opacity:.05;right:-22%;top:-16%}
  .facts__grid{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
  .fact__word{font-size:22px}
  .fact{border-bottom:1px solid var(--rule)}
  .fact:nth-child(2n){border-right:0}
  .fact:nth-child(n+3){border-bottom:0}
  .fact:nth-child(2n+1){padding-left:0}
  .app{grid-template-columns:1fr}
  .courses{grid-template-columns:1fr}
  .course{padding-right:0}
  .course + .course{border-left:0;border-top:1px solid var(--rule);padding:32px 0 0;margin-top:32px}
  .voices{grid-template-columns:1fr}
  .tch{grid-template-columns:repeat(3,minmax(0,1fr))}
  .culture__in{grid-template-columns:1fr}
  .culture svg{margin:24px 0 0;max-width:220px}
  .tt{grid-template-columns:1fr 1fr}
  .tt time{grid-column:1/-1;margin-bottom:4px}
}
```

- Facts become 2 by 2, with the hairlines rearranged: no right rule on the second and
  fourth, no bottom rule on the last two.
- Approach, courses, voices and the culture band all become one column. The two course
  columns become two stacked blocks separated by a top hairline and 32px, not a left rule.
- Teachers go to three columns (measured 237 wide at 820).
- The timetable keeps two columns but the time moves onto its own line.

### 9.3 At 600 and below (the phone layout)

```css
@media (max-width:600px){
  .bar__in{height:68px;gap:12px}
  .brand img{height:30px}
  .tel{margin-left:auto;font-size:12px;padding:10px 13px}
  h1 .disp{font-size:clamp(42px,12.4vw,60px)}
  .plan{grid-template-columns:1fr}
  .plan div{border-right:0;border-bottom:1px solid var(--rule)}
  .plan div:last-child{border-bottom:0}
  .plan div:not(:first-child){padding-left:0}
  .policy{grid-template-columns:1fr}
  form{grid-template-columns:1fr}
  .tch{grid-template-columns:1fr 1fr}
  .band__in{gap:10px}
  .band__cap{white-space:normal}
  .band__letters{gap:7px;font-size:18px;letter-spacing:0}
  .fact{padding:22px 12px 22px 0}
  .fact:not(:first-child){padding-left:12px}
  .fact__n{font-size:26px}
  .fact__word{font-size:18px;line-height:1.15;margin-top:6px}
  .fact__en{font-size:12px}
}
```

- The header drops to 68px, the logo to 30px, the phone to 12px.
- The plan strip and the policy grid become one column; the form becomes one column.
- Teachers go to two columns (measured 168 wide at 390).
- The H1 takes the mobile clamp; without it the hero overflows.

### 9.4 What never changes

The gutter rule, the hairline colour, the type families, the section order, the asymmetric
section head ratio (it stacks rather than re-balancing), the phone number's position in the
header, and the form's field order. Nothing is hidden below a breakpoint except the nav.

### 9.5 Measured horizontal overflow

At 390, 768, 1024 and 1440 the document scroll width equals the viewport width exactly. The
only element whose box extends past the viewport is the hero watermark, inside
`overflow:hidden`, cropped on purpose. If the rebuild produces a horizontal scrollbar at any
width, the cause will be the watermark wrapper losing its `overflow:hidden`, or the split
line spans being `display:inline-block` inside a container without `overflow:hidden`.

---

## 10. Accessibility

### 10.1 Contrast

Section 2.4 is the required change list. Fourteen pairs in F fail and that table fixes all
of them. Two more rules:

- Yellow is a fill colour. It is never text on violet below 24px, and never text on white at
  all (2.33:1).
- The hero watermark sits at 1.07:1 and is exempt: decoration, no meaning, `aria-hidden`.

### 10.2 Structure

- One `<h1>`. Eight `<h2>`, one per band from approach to close. Course names and teacher
  names are `<h3>`. Nothing skips a level.
- Landmarks: `<header>` for the bar, `<main id="top">` around the bands up to and including
  fees, `<footer>` for the close band. The enquiry form lives inside that footer. It is
  unusual and it is correct here, because the form is the page's closing action rather than
  a sidebar.
- The nav is `<nav aria-label="Primary">` with four links.
- The facts band is `<section aria-label="At a glance">`.
- Testimonials are `<blockquote>` with a `<footer>` carrying the credit.
- The address is `<address>` inside the contact block.

### 10.3 Keyboard and focus

- Add a skip link as the first element in `<body>`: "Skip to content", visually hidden until
  focused, jumping to `#top`. F has none.
- Every focusable element gets a visible `:focus-visible` ring: 2px, offset 3 to 4px,
  `var(--violet)` on light grounds, `#fff` on violet grounds, `var(--yellow)` inside the
  form. F has hover styles only, which fails 2.4.7.
- Focus order follows DOM order. The hero's two buttons come before the aside, which is
  correct because the aside is supporting text.
- The form's fields are in reading order: name, contact, level, message, button.

### 10.4 Forms

- Every field has a permanent visible `<label>` bound with `for`/`id`. No placeholder text as
  a label, no floating labels.
- `autocomplete="name"` and `autocomplete="tel"` on the first two fields, `type="text"` on
  the contact field because it accepts a phone or an email.
- On submit failure the error appears above the button, is `role="alert"`, and focus moves to
  the first invalid field.
- The privacy line stays inside the form, after the button, at 12px: it is part of the
  promise the form makes.

### 10.5 Tamil

- `<html lang="en">`.
- Every Tamil run carries `lang="ta"`: the watermark, the kicker mark, the band caption and
  the twelve letters.
- Tamil never gets `letter-spacing`, `text-transform`, `font-variant` or a negative
  `line-height`. The Tamil rules in 3.2 exist for this reason.

### 10.6 Motion and media

- `prefers-reduced-motion: reduce` does everything in 7.6.
- No autoplaying media of any kind.
- The canvas is `aria-hidden` and `pointer-events:none`.

### 10.7 Images

- Logo: inside a link labelled "Raffles Tuition Centre, home", use `alt=""` so the name is
  not announced twice. F has both an alt and an aria-label saying the same thing.
- Portraits: either `alt=""` with the visible caption carrying the name, or `alt` with the
  name and the caption marked `aria-hidden`. Pick one; do not say the name twice.
- The lotus and the watermark: `aria-hidden="true"`.

---

## 11. Content rules and placeholders

### 11.1 Rules

1. **The copy is the client's.** Every sentence in section 5 comes from rafflestuition.sg
   through the F build. Do not rewrite, shorten, translate or add marketing sentences.
2. **Prices are shown as F shows them:** `$200` against a struck `$300`, `$300` against a
   struck `$400`. The struck figures are the client's undiscounted rates. Do not compute a
   percentage, do not say "save $100", do not add a currency code.
3. **No new facts.** No hours beyond "Saturdays, 10:00 – 17:00". No term names, no teacher
   qualifications, no student counts beyond five per class, no testimonial edits.
4. **The off-topic testimonials stay.** One parent talks about Maths word problems, one
   student about IGCSE English, one about O-Level Maths. They are the client's own social
   proof. Do not remove them for tidiness.
5. **Never invent a phone number, an email, an address or a form endpoint.** Four of these
   are unconfirmed, below.

### 11.2 Placeholders that need the client

Real gaps in the source, carried over from F's own audit comments. Keep them as markup
comments in the rebuild and do not take the page to the public domain until they are
answered.

| # | Item | In the build | Unknown | Where |
| --- | --- | --- | --- | --- |
| 1 | Phone | Display `+65 9001 2345`, link `tel:+6590012345` | rafflestuition.sg displays `+65 9001 2345` but every `tel:` link on it dials `+1 840 841 2569`. Either a call-tracking number or a leftover | Header button, contact block |
| 2 | Enquiry mailbox | `hello@rafflestuition.sg` | Whether this mailbox receives parent enquiries. The live site's other addresses (`info@email.com`, `info@website.com`) are theme placeholders | Contact block, form `action` |
| 3 | Fee period | `$200` and `$300`, no period | Whether the price buys the ten-lesson course or one month, and whether the struck figures are the undiscounted rate | Both price lines |
| 4 | Form endpoint | `action="#"` | Where a submission goes, and whether the parent gets a confirmation | `<form>` |
| 5 | Domain | not covered here | Whether this replaces rafflestuition.sg or runs beside it | launch, not build |

Until 1 to 4 are answered the form must not be presented to a parent as working. That is a
launch gate, not a design decision.

### 11.3 The legal row

`Raffles Tuition Pte Ltd © 2026. All rights reserved.` is the client's. The second line,
`Design direction F · English copy`, is a design-phase label and comes out before the page is
shown to a parent. Keep it in the build behind the same flag as the other placeholders so it
cannot be forgotten.

---

## 12. Assets

| Asset | What the build needs | Source | Notes |
| --- | --- | --- | --- |
| `fraunces-var.woff2` | Variable 100 to 900, latin subset | Google Fonts, self-hosted | 65.8 KB as F ships it |
| `inter-var.woff2` | Variable 100 to 900, latin subset | Google Fonts, self-hosted | 47.2 KB |
| `noto-serif-tamil-var.woff2` | Variable 100 to 900, tamil + latin | Google Fonts, self-hosted | 51.5 KB |
| `noto-sans-tamil-var.woff2` | Variable 100 to 900, tamil + latin | Google Fonts, self-hosted | 49.3 KB |
| `logo.png` | 669 x 259, rendered at 40px tall (30px below 600) | F inlines it at 29.9 KB | 259px of height covers 2x comfortably |
| `teacher-*.jpg` | 480 x 480, square crop, `object-position:50% 0` | F inlines 360 x 360 at about 25 KB each | 360 is 0.84x of what 2x wants at 214px. Ask the centre for the originals |
| `glyph-zh.svg` | the path in 6.2 | extracted from Noto Serif Tamil `U+0BB4` | 1,063 characters, no font needed |
| `favicon.ico` / `icon-192.png` | 32, 180 and 192 | not in F | add; use the ழ mark, not the full logo, at 32px |
| `og-image.png` | 1200 x 630 | not in F | the hero at 1440 cropped to 1.91:1, or the lotus on violet with the H1 |
| `site.webmanifest` | name, theme `#525FE1`, one 192 icon | not in F | optional, but the theme colour is worth having |

**Total page weight, measured from F:** 213.8 KB of woff2, 157.1 KB of images (logo 29.9,
five portraits 127.2), 17 KB of CSS, zero JavaScript. The F file is 540 KB on disk because
everything is base64 inlined. The rebuild ships the same bytes as separate, cached,
compressed files, plus about 46 KB gzip of React, 128 KB of Three.js and 44 KB of GSAP.

**Head.** F ships `<title>`, `<meta name="description">` and nothing else. The rebuild adds,
in the prerendered HTML:

```html
<link rel="canonical" href="https://rafflestuition.sg/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Raffles Tuition Centre">
<meta property="og:title" content="Raffles Tuition Centre · Tamil tuition in Singapore">
<meta property="og:description" content="Tamil tuition for Primary and Secondary in Singapore, MOE and Cambridge aligned. Five students per class, ten lessons per course, Saturdays at 7 Hindoo Road.">
<meta property="og:image" content="https://rafflestuition.sg/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#525FE1">
```

Do not add JSON-LD that claims a rating, a price range or an opening-hours schedule that the
centre has not confirmed. `LocalBusiness` with name, address, phone and the two course names
is defensible; anything more is invention.

---

## 13. The application

### 13.1 Stack

```json
{
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "gsap": "^3.12.5",
    "@gsap/react": "^2.1.1",
    "three": "^0.169.0"
  },
  "devDependencies": {
    "vite": "^5.4.0",
    "@vitejs/plugin-react": "^4.3.1",
    "typescript": "^5.5.0",
    "esbuild": "^0.23.0"
  }
}
```

No CSS framework, no component library, no animation library other than GSAP, no state
library, no router. The page is one route with in-page anchors.

### 13.2 The tree

```
raffles-f/
  AGENTS.md                  points at DESIGN.md, lists the rules
  DESIGN.md                  this document
  index.html                 the Vite shell
  scripts/prerender.mjs      renders the app to HTML at build time
  src/
    main.tsx                 hydrateRoot + ErrorBoundary
    App.tsx                  the twelve bands, in order
    styles/
      tokens.css             section 2.1
      base.css               reset, type roles, focus rings, .shell
      bands.css              section 5, one block per band
      motion.css             .line, .line__in, reduced-motion guards
    components/
      Bar.tsx  Hero.tsx  Facts.tsx  VowelBand.tsx  Approach.tsx  Courses.tsx
      Timetable.tsx  Culture.tsx  Teachers.tsx  Voices.tsx  Fees.tsx  Enquiry.tsx
      Lotus.tsx  GlyphStatic.tsx  HeroGlyph.tsx  glyphWebGL.ts
      ErrorBoundary.tsx  SkipLink.tsx
    motion/
      gsap.ts                registration, one place
      splitLines.ts          7.4
      useReveal.ts           the shared reveal hook
      reduced.ts             the matchMedia helper
    content/
      site.ts                every string on the page, typed
      glyph.ts               the path string from 6.2
    assets/                  fonts, images, favicon, og
```

One component per band, named for the band. No component renders two bands. `App.tsx` is a
list of eleven elements and a footer, and nothing else.

### 13.3 Motion inside React

- Every animated component calls `useGSAP` with `{ scope: root }`, where `root` is the
  section's own ref. Nothing animates from outside its own subtree.
- The shared hook:

```ts
// src/motion/useReveal.ts
import { useRef } from 'react'
import { gsap, useGSAP } from './gsap'
import { splitLines } from './splitLines'

export function useReveal<T extends HTMLElement>(build: (root: T) => void) {
  const root = useRef<T>(null)
  useGSAP(() => {
    if (!root.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    document.fonts.ready.then(() => {
      if (!root.current) return
      root.current.querySelectorAll<HTMLElement>('h1, h2').forEach(splitLines)
      build(root.current)
    })
  }, { scope: root })
  return root
}
```

- `splitLines` mutates the DOM. React must not own the children of a split heading
  afterwards, so every split heading is rendered with `dangerouslySetInnerHTML`-free plain
  text and marked `data-split`, and no component ever re-renders it. If a heading's text can
  change at runtime, do not split it.
- The Three.js canvas is its own component (`HeroGlyph.tsx`), mounts once, imports
  `glyphWebGL.ts` dynamically, and calls the disposer that module returns. It never touches
  GSAP and GSAP never touches it.

### 13.4 Prerendering, as a requirement

The page must be served as complete HTML. F is a static file and a crawler sees all 6,193
characters of it; a client-only React page would show an AI crawler and a slow phone nothing
at all.

`npm run build` runs `vite build && node scripts/prerender.mjs`. The script bundles
`src/App.tsx` for Node with esbuild, renders it with `renderToStaticMarkup`, and injects the
result into `dist/index.html` at `<div id="root">`. Then `main.tsx` calls `hydrateRoot`, not
`createRoot`.

Rules that make that work:

- No `window`, `document`, `matchMedia` or `IntersectionObserver` at module scope, in any
  file that the app imports.
- `useGSAP` only runs in an effect, so it is safe on the server. Three is imported
  dynamically, inside an effect, so it never loads on the server.
- The prerendered HTML must contain the full hero, all nine sections, the alphabet band,
  the form and the footer. Check it with `curl -A GPTBot` against the built file: the bytes must match what a
  browser gets.
- The build fails if `dist/index.html` is smaller than 30 KB. That is the guard against a
  silent regression to client-only rendering.

### 13.5 The error boundary, as a requirement

Two boundaries, and the outer one must render real content.

```tsx
export class ErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(err: unknown, info: unknown) { console.error('[raffles]', err, info) }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}
```

- **Inner:** wraps `<HeroGlyph />` only, with `fallback={<GlyphStatic />}`. A WebGL or three
  failure costs the letter, nothing else.
- **Outer:** wraps `<App />`, with a fallback that renders the hero headline, the phone
  number as a `tel:` link, the address, and a paragraph saying the page failed to load
  fully. Never `null`, never a blank div. A blank fallback is the exact failure this project
  already had once: one thrown error inside a `useEffect`, no boundary, and the whole tree
  unmounted to white.

The outer boundary lives in `main.tsx` around `hydrateRoot`'s children, so it also catches
hydration mismatches.

### 13.6 The three lessons, as build rules

These are not style notes. Each one is a failure that happened on this project today.

1. **Take the GSAP context from the callback argument.**
   `gsap.context((self) => { self.add(...) })`. Never `const ctx = gsap.context(() => {
   ctx.add(...) })`. The second form reads `ctx` inside its own initializer. When the fonts
   are already cached, the code path runs synchronously, the variable is still in its
   temporal dead zone, and it throws `ReferenceError: Cannot access 'ctx' before
   initialization` inside a `useEffect`. Without a boundary that blanks the page. It happened
   on about one load in four, and only on a warm cache, which is why it survived a cold
   review.
2. **Wrap the app in an error boundary that renders content.** Section 13.5.
3. **Ship prerendered HTML.** Section 13.4. AI crawlers do not run React, and neither does a
   parent on a slow connection.

### 13.7 AGENTS.md

The prompt file writes an `AGENTS.md` at the repo root that points at `DESIGN.md` and repeats
the five rules an agent is most likely to break: no copy changes, no new colours, no
animation over 1.4s, no `opacity:0` in the stylesheet, no second WebGL element.

---

## 14. Do not

- Do not add a card, a shadow, a rounded corner or a border on all four sides anywhere
  except the teacher portraits.
- Do not add an icon, an arrow, a chevron, a pattern, a gradient, a blur other than the
  header's `backdrop-filter`, or a second illustration.
- Do not introduce a third colour family. Violet, yellow, teal, pink, ink, deep, paper,
  field. That is the list.
- Do not use `--pink` or `--teal` outside the lotus and the alphabet band.
- Do not make any grid `1fr 1fr` where F has an asymmetric ratio (hero, section head, close).
- Do not centre a section head, a lede or a body paragraph. Only the lotus is centred, and
  only by its own `margin-left:auto`.
- Do not animate `height`, `width`, `margin`, `padding` or `top`. Section 7.1.
- Do not add a second WebGL element, an `OrbitControls`, a hover tilt on the hero, a
  parallax on every band, a cursor follower, a preloader, or a page transition.
- Do not add a count-up on the fees or the fact numerals. The numbers are facts, not a
  performance.
- Do not split text by character, and do not split a lede, a testimonial or the form.
- Do not set `opacity:0` in the stylesheet for anything a reveal animates.
- Do not rewrite the copy, translate it, shorten it, or fix the two off-topic testimonials.
- Do not add a cookie banner, an analytics script, a chat widget or a font CDN. F makes zero
  network requests after the HTML and the rebuild keeps that property apart from its own
  assets.
- Do not add a second phone number, a WhatsApp link, a map embed or a booking widget.
- Do not use `text-transform:uppercase` or `letter-spacing` on any Tamil text.
- Do not present the form as working before its endpoint is confirmed (11.2).

---

## 15. Open items

Design decisions F left undecided, and things the rebuild must not guess. Each has a default
in this document and a question for the client.

| # | Question | Default in this document | Where |
| --- | --- | --- | --- |
| O1 | The teal band's twelve vowels cannot be white and legible. Darken the band, or set the letters in ink? | ink on the brand teal | 2.4, 5.4 |
| O2 | The testimonials are inset 40px by the browser's own `<blockquote>` margin, so they do not line up with the section heading. Keep the inset or align them? | keep F's geometry, flag it | 5.10 |
| O3 | The fifth principle sits alone in the left column of a two-column grid. Should it span both columns? | keep F's behaviour | 5.5 |
| O4 | The phone number displayed and the number dialled differ on the live site. Which is the centre's? | display and dial `+65 9001 2345` | 11.2 |
| O5 | Does `hello@rafflestuition.sg` reach the person who answers enquiries? | use it, flag it | 11.2 |
| O6 | Does $200 buy ten lessons or one month? Are the struck prices the undiscounted rate? | show as F shows them, no period | 11.2 |
| O7 | Where does the form submit? | `action="#"`, unwired | 11.2 |
| O8 | Ship the 128 KB WebGL glyph, or the 0 KB CSS rotation? | WebGL, with the deletion recipe | 8.1, 8.9 |

None of these block the build. All of them block launch.

---

## 16. Acceptance checks

Run these before the build is called done. They are the same checks the prompt file ends
with.

**At 1440, 1024, 768 and 390, and at the edges 1081, 821 and 601:**

1. `document.documentElement.scrollWidth === window.innerWidth`. No horizontal scrollbar at
   any of the seven widths.
2. The hero H1 is painted in the first frame, with no JavaScript waiting. Check by loading
   with cache disabled and JavaScript off.
3. Exactly one `<h1>`. Eight `<h2>`. One `<form>`. One `<canvas>` (or zero, under reduced
   motion). One `<header>`, one `<main>`, one `<footer>`.
4. Left edges: the hero H1, the first section H2, the contact H2 and the legal row all start
   at the same x, and that x is 128 at 1440, 45 at 1024, 33.8 at 768, 20 at 390.
5. Section head columns are 620.4 and 507.6 at 1440 with a 56px gap. Facts are four equal
   columns at 1440 and two at 768. Teachers are five columns at 1440, three at 820, two at
   600.
6. Page height within 40px of 6,995 at 1440, 7,413 at 1024, 8,824 at 768, 10,340 at 390,
   measured with motion disabled.

**Motion:**

7. Reload the built page 20 times with a warm cache. 20 renders, 0 blank, 0 console errors.
   This is the check that catches the GSAP temporal-dead-zone bug.
8. With reduced motion forced on, no animation runs, no text is split, nothing pins, and no
   canvas exists.
9. Scroll to the bottom and back to the top: no reveal replays, and the header returns to its
   rest state.
10. Throttle the CPU to 4x and scroll the full page: no reveal drops below 30fps.

**Colour and type:**

11. Spot-check six pairs from 2.3 against the built page with a colour picker: ink on paper,
    body on field, violet on paper, white on violet, ink on teal, ink on yellow.
12. Every 11px uppercase label is at `--mute` or lighter-on-violet at `.95`, never at F's
    failing values.
13. No Tamil text has `letter-spacing` other than `0` or `0.01em`, and none is uppercased.

**Delivery:**

14. `curl -A GPTBot https://…/` returns the full HTML: nine sections, the band, the H1 text,
    the address and the phone. `dist/index.html` is over 30 KB.
15. The page renders fully with JavaScript disabled.
16. The form is either wired to a confirmed endpoint or visibly not presented as working.
17. Lighthouse mobile: performance 90 or better with the glyph deferred, accessibility 100.


# Bebras Mongolia: design

The design system and content rules for the Mongolian national Bebras site. Read
this before adding a page, a component or copy.

## 1. What the site is for

Bebras is the International Challenge on Informatics and Computational Thinking.
In Mongolia it is called **Бебрас олон улсын компьютерийн ухааны сорилго** (the
name chosen by the organisers; `siteConfig.fullName`). Mongolia is a provisional
member of the Bebras community; its national organiser (NBO) is the Mongolian
“SORIL” Testing Center. There is no national site yet, so this is the first one.

Two audiences, in this order:

1. **Kids, grades 1–12** (mostly primary and middle school). They want to see what
   the tasks look like and which group they are in.
2. **Parents (and teachers)** who want to know what kind of competition this is:
   who runs it, how it is scored, whether it is safe and worthwhile.

The site has three jobs: explain Bebras fully, show every official example task in
Mongolian, and tell people how to get in touch.

## 2. What shaped it

**Feedback on the first preview (2026-11-30):**

- "A lot of text hitting you at once." Every page now opens with a title and one
  sentence; detail sits in sub-pages or behind clearly labelled disclosures.
- "A bit too interactive." Removed the playable task in the hero, the tap-to-answer
  buttons, star bursts and the grade picker. The only interactive parts left are
  standard ones: links, the mobile menu, and open/close disclosures.
- "Grades that don't need to be clicked to be seen." Grades are printed wherever
  they matter. Nothing hides a grade behind a tap.
- "Don't throw tasks at the user." Tasks live in their own section (Бодлого). The
  home page only shows small pictures that lead there.

**kangaroo.mn (the structural model).** Top navigation of plain Mongolian words
(Нүүр, Бидний тухай, Агуулга, Бодлого, Холбоо барих). Each section page has a column
of sub-page tabs on the left and one focused topic on the right. Агуулга shows the
categories as a table with grades in plain view, then scoring, awards and topics as
separate tabs. Problems are listed by category. We copy this structure, not its
looks.

**Other national Bebras sites** (UK, Switzerland, France, USA, Lithuania,
Netherlands, Finland, Germany, Ukraine):

- The best ones keep the top menu short (UK: six items) and put an FAQ where
  parents find it.
- Switzerland publishes answer explanations separately from tasks so readers are
  not spoiled. We do the same with a closed "show answer" disclosure.
- Most are text-heavy and dated; a calm, readable site stands out.

**Research on young users (Nielsen Norman Group, children 3–12 and teens 13–17):**

- Follow web conventions; kids and adults both prefer them.
- Redundant navigation confuses children. One main menu, one sub-menu per section.
- Young children barely read; older ones scan. Short sentences, clear headings.
- Text for children: about 14 pt for young readers, 12 pt for older (we use 18 px
  body, which covers both).
- Age targeting matters a lot, with fine distinctions between ages. Grade labels
  are on every task.
- Teens avoid dense text and prefer pages that are easy to scan or use visuals.

**Disclosure patterns (NN/g and public design systems):** accordions suit
supplementary, grouped content such as FAQs; never hide critical information in
them; keep to one level of disclosure; label each one with what is inside.

## 3. Principles

1. **One topic per page.** Title, one-sentence lead, then the content. If a page
   needs more than about three screens, split it into a sub-page.
2. **Grades are always visible.** A grade chip (colour + "5–6-р анги") appears on
   every task, task list and category row.
3. **Calm surfaces, one warm accent.** White paper, cool mist bands, thin lines.
   Beaver orange is the only warm accent in the interface chrome.
4. **The grade colours are the one bold element.** Six colours run warm to cool,
   youngest to oldest (sun, beaver, flag red, plum, flag blue, night). They are a
   code, used the same way everywhere, never as decoration.
5. **Playfulness comes from the Bebras world, not the chrome.** The beaver
   illustrations and task pictures carry the fun. Buttons, borders and layout stay
   quiet.
6. **Only native interactions.** Links, a mobile menu, and `<details>`
   disclosures for answers and FAQs. No games, no animation on load.
7. **Readable first.** 18 px body text, lines under 68 characters, short Mongolian
   sentences, generous spacing.

## 4. Information architecture

| Top menu       | Route       | Sub-pages (left tabs)                                                                                                                          |
| -------------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Нүүр           | `/`         | none                                                                                                                                           |
| Бидний тухай   | `/about`    | Бебрас гэж юу вэ? · Түүх `/about/history` · Бодлогыг хэрхэн зохиодог вэ? `/about/community`                                                    |
| Агуулга        | `/contest`  | Ангилал · Сорилгын бүтэц `/contest/format` · Дүгнэх аргачлал `/contest/scoring` · Шагнал `/contest/awards` · Сэдвийн агуулга `/contest/topics` |
| Бодлого        | `/tasks`    | Жишээ бодлого · Бебрас бодлого гэж юу вэ? `/tasks/about`; each task at `/tasks/[slug]`                                                         |
| Бүртгэл        | `/register` | none (registration opens on the contest system; the page only says whether it is open)                                                         |
| Асуулт хариулт | `/faq`      | none                                                                                                                                           |
| Холбоо барих   | `/contact`  | none                                                                                                                                           |

The home page is a short index of the site: hero scene (its main button is
«Бүртгүүлэх»), grade ladder, a two-sentence "what is Bebras", six small task
pictures (one per group, as on bebras.org), the next Bebras week, and a line for
parents. Registration comes from `src/config/registration.ts`: with a URL set,
the hero button and the Бүртгэл page go straight to it; without one, the button
opens the Бүртгэл page.

kangaroo.mn was only a structural reference. The site never names or compares
itself with Kangaroo.

## 5. Visual system

### Colour

| Token      | Hex       | Use                                                       |
| ---------- | --------- | --------------------------------------------------------- |
| `paper`    | `#FFFFFF` | Page background                                           |
| `mist`     | `#F2F6FB` | Sidebars, task chips, quiet panels                        |
| `sky-pale` | `#E4EEFB` | Home hero and page title bands (the sky)                  |
| `line`     | `#DCE5F0` | Borders, dividers                                         |
| `ink`      | `#18264A` | Body text, headings                                       |
| `ink-soft` | `#4D5B7C` | Secondary text                                            |
| `sky`      | `#0B4AA2` | Links, active navigation (from the flag blue in the logo) |
| `beaver`   | `#F2711C` | The warm accent: primary buttons, active markers          |
| `gold`     | `#FDC302` | The hero sun; answer box (with `gold-soft #FFF6D6` fills) |
| `bark`     | `#3B1A08` | Footer (the beaver's dark brown)                          |

All text pairs meet WCAG AA. Orange buttons use ink text, never white.

**Grade colours** (category code). Text colour in brackets.

| Group       | Grades | Colour                                                 |
| ----------- | ------ | ------------------------------------------------------ |
| Pre-Primary | 1–2    | `#F6B300` sun (ink)                                    |
| Primary     | 3–4    | `#F2711C` beaver (ink)                                 |
| Benjamins   | 5–6    | `#D9352C` flag red (white)                             |
| Cadets      | 7–8    | `#8E3B8F` plum, between flag red and flag blue (white) |
| Juniors     | 9–10   | `#1D5BB8` flag blue (white)                            |
| Seniors     | 11–12  | `#18264A` night (white)                                |

### Type

- **Rubik** (600/700) for headings, navigation and grade numbers. Slightly rounded,
  sturdy, full Mongolian Cyrillic.
- **Andika** (400/700) for body text. SIL designed it for beginning readers, with
  unambiguous letter shapes, and it covers Mongolian Cyrillic.
- Both load `cyrillic` and `cyrillic-ext` subsets: Ө and Ү are in cyrillic-ext.
- Why not the first preview's fonts: Unbounded is very wide, and long Mongolian
  words made headings wrap and feel heavy. Nunito, Fredoka and Baloo are the usual
  "kids site" picks (Fredoka and Baloo 2 also lack Mongolian letters).
- Scale: 15 · 18 (body) · 22 · 28 · 36 · 44–56 (home headline). Body line height
  1.65, headings 1.15. Sentence case everywhere. No all-caps labels.

### Layout

- Content width 72 rem; reading column 66 ch.
- Section pages: title band on pale sky, then sidebar (15 rem) + content.
  On phones the sub-page tabs wrap into a row of pills above the content, so all
  are visible without scrolling sideways.
- Left-aligned text throughout. Only the 404 page is centred.
- Spacing on a 4 px base; sections 64–96 px apart on desktop, 48 px on phones.

### Shape and lines

- Radii follow hierarchy: chips fully round, buttons and images 12 px, panels
  16 px. Not one radius for everything.
- 1 px `line` borders. No drop shadows on cards, no gradients.
- No background textures. The first version used squared notebook paper; it was
  judged too bland and removed on 2026-11-30.
- The home hero ends in a rolling white hill (the steppe) that the beaver stands
  on. Title bands end in a 6 px stripe of the six grade colours.

### Imagery

- The Mongolian Bebras logo (beaver with the flag) stands at the centre of the
  hero scene, in front of a gold sun (the soyombo gold of the flag) with a white
  glow. Six example tasks orbit the sun on a dotted path as round stickers, one
  per grade, each ringed in its grade colour (warm to cool, left to right) and
  linking to its task. A speech bubble says «Сайн уу! Хамт бодъё!». The logo is
  only 333 × 300 px, so it is never shown wider than that.
- The beaver illustrations from bebras.org/home illustrate the About and Агуулга
  pages at their natural size (160–230 px).
- Task pictures come from bebras.org/task-examples. Pictures with English words
  are redrawn as SVG with Mongolian labels (decision tree, friend network,
  password machine, compass, robot solution). Pictures that only contain letters
  or numbers are kept.

### Icons and motion

- Inline SVG only (menu, chevrons, external link). No emoji in the interface.
- No entrance animations. Disclosures open instantly; the chevron turns.
- One ambient motion: the hero stickers bob 6 px on a slow 6 s loop, out of step
  with each other. `prefers-reduced-motion` stops it.

## 6. Components

| Component    | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Header       | Logo + wordmark left, six menu items right. Active item: `sky` text and a 3 px `beaver` bar. Phones: "Цэс" button opens a vertical list.                                                                                                                                                                                                                                                                                                                    |
| Hero scene   | Sun, glow, dotted orbit, six grade-ringed task stickers, speech bubble, beaver on the hill. Percent-positioned in a square box so it scales to phones.                                                                                                                                                                                                                                                                                                      |
| Title band   | Pale sky, page title (Rubik 36–44), one-sentence lead, grade-colour stripe at the bottom.                                                                                                                                                                                                                                                                                                                                                                   |
| Section nav  | Vertical list in `mist`; active item has a `beaver` left bar and bold text. Pills on phones.                                                                                                                                                                                                                                                                                                                                                                |
| Grade chip   | Rounded pill in the grade colour: "5–6-р анги". Optional international name beside it, in `ink-soft`.                                                                                                                                                                                                                                                                                                                                                       |
| Task chip    | A link to a task as a 44 px pill: picture, title and grade chip (the grade is left out only where the row already states it).                                                                                                                                                                                                                                                                                                                               |
| Grade ladder | Six coloured blocks in one row (3 × 2 on phones) with big grade numbers, ages and names. Each links to that group's tasks.                                                                                                                                                                                                                                                                                                                                  |
| Task list    | Grouped by grade; each group heading shows the chip, ages and name. Rows: 110 px picture, title, difficulty. No shadows.                                                                                                                                                                                                                                                                                                                                    |
| Task page    | Slim band: breadcrumb and chips (grade, difficulty, topics) on one row, title below. On laptops and desktops the whole task fits on the first screen: story, pictures and question in two columns, 16 px text, pictures capped to the screen height, short options 2 × 2. A task's `layout` can pin pictures to the right column and set its own picture cap. Phones keep one column. Then a closed "Хариулт ба тайлбар" disclosure and previous/next task. |
| Disclosure   | Native `<details>`. Summary in Rubik with a chevron; body indented on a `mist` or `gold-soft` panel.                                                                                                                                                                                                                                                                                                                                                        |
| Timeline     | Real sequence (years), so years are shown as markers.                                                                                                                                                                                                                                                                                                                                                                                                       |
| Footer       | `bark` background, short description, links to bebras.org, licence note.                                                                                                                                                                                                                                                                                                                                                                                    |

## 7. Words

- Write for a 10-year-old; parents will understand it too. One idea per sentence.
- Plain verbs, sentence case, no exclamation marks.
- Name things the way kangaroo.mn and Mongolian schools do.

| English                        | Mongolian on this site                         |
| ------------------------------ | ---------------------------------------------- |
| Bebras challenge               | Бебрас сорилго                                 |
| computational thinking         | тооцоолох сэтгэлгээ                            |
| informatics / computer science | информатик / компьютерийн ухаан                |
| task                           | бодлого                                        |
| age group                      | ангилал                                        |
| grade                          | анги                                           |
| easy / medium / hard           | хөнгөн / дунд / хүнд                           |
| answer / explanation           | хариулт / тайлбар                              |
| It's informatics               | Нэмэлт тайлбар (last part of each explanation) |
| abstraction                    | хийсвэрлэл                                     |
| algorithmic thinking           | алгоритмын сэтгэлгээ                           |
| decomposition                  | задлан хуваах                                  |
| evaluation                     | үнэлэх                                         |
| pattern recognition            | зүй тогтол таних                               |
| full / provisional member      | жинхэнэ / түр гишүүн                           |
| certificate                    | сертификат                                     |

International group names (Pre-Primary, Benjamins, Cadets…) stay in Latin
letters, as kangaroo.mn does with Ecolier and Benjamin.

## 8. Things we avoid

- Cream backgrounds with serif headlines; dark pages with neon accents.
- Identical rounded cards with soft grey shadows; gradient washes.
- All-caps eyebrow labels, middle-dot meta strings, arrows appended to links.
- Stat rows of big numbers (facts are written as sentences).
- Numbered markers on things that are not a sequence.
- Entrance animations, confetti, sound.
- Hiding grades, answers that reveal themselves, anything that grades the child.

## 9. Accessibility floor

- Semantic landmarks, one `h1` per page, headings in order.
- Visible focus ring (3 px `sky`, 3 px offset) on every interactive element.
- Touch targets at least 44 px.
- Every task picture has Mongolian alt text that describes what matters for the
  task. Redrawn diagrams are SVG with `role="img"` and a title.
- Colour is never the only signal: grade chips always include the grade text.

## 10. Sources and licence

- Text: translated from bebras.org (What is Bebras, History, Events, Structure
  of a Challenge, What is Bebras Task, Task Examples, Task Workshops,
  Computational Thinking Cheat Sheet 2022).
- Tasks and pictures: bebras.org/task-examples. Bebras task templates carry the
  CC BY-SA 4.0 licence, so translations credit the source and keep the licence.
  bebras.org's own pages do not state a licence: confirm with the Bebras community
  before launch.
- "Programming Lamps" has no published solution on bebras.org. Its explanation on
  this site was worked out by us and is marked as such.

## 11. Open items

- The national organiser is known (Mongolian “SORIL” Testing Center, from the
  Bebras community list). The contact page shows its phone, 11350927; by choice
  it shows no e-mail and no contact person. Contact details live in
  `src/config/contact.ts`.
- Mongolia takes part from 2026, with 18 tasks per contest. The 2026 dates are
  set in `src/config/registration.ts`: registration 12-р сарын 3–11, the
  contest 12-р сарын 19–20. The home page, Бүртгэл, the FAQ and Сорилгын бүтэц
  read them from there. The registration link, time and where children solve
  are still to come: the FAQ answer «Хаана, юугаар бодох вэ?» is left blank for
  the organising committee, and the question stays hidden until it has one.
- Scoring is decided: Mongolia uses bebras.org's second system (6 / 9 / 12
  points; a wrong answer loses a third of the task's points; no starting score).
- «Сорил» тестийн төв is our Mongolian rendering of the organiser's English
  name.
- A Mongolian-speaking teacher should review all translations.

## 12. Development notes

- The project lives in a OneDrive folder. There, `next dev` does not notice
  edits to `src/app/globals.css` (TypeScript edits are fine), so restart the dev
  server after changing design tokens. Moving the project out of OneDrive, or
  onto a Windows Dev Drive, avoids this. Production builds are not affected.
- The Turbopack dev cache is turned off in `next.config.ts` for the same
  reason: a restored cache once served an old stylesheet in which the grade
  colours were missing.

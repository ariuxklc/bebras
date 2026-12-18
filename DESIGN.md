# Bebras Mongolia: design

The design system and content rules for the Mongolian national Bebras site. Read
this before adding a page, a component or copy.

## 1. What the site is for

Bebras is the International Challenge on Informatics and Computational Thinking.
The site is **Бебрас Монгол**; the challenge is described as **Компьютерын
ухааны олон улсын сорилго** (`siteConfig.shortName`, `siteConfig.tagline`).
Mongolia takes part from 2026; the national organiser (NBO) is «Сорил» тестийн
төв. There is no national site yet, so this is the first one.

Two audiences, in this order:

1. **Kids, grades 2–12** (mostly primary and middle school). They want to see what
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

**Organiser's revision (2026-12-04).** Four documents set the current text and
look: BEBRAS-WP1.1-BR03 (brand colours, Noto Sans), WP1.2 (page-by-page content
matrix), WP2.1 (terminology, child-friendly phrases) and WP3.1 (task fixes).
Mongolian information comes first; rules, numbers and awards that the organiser
has not approved are not published (see §11). International history, weeks and
statistics were cut to one sentence each. Two of the documents (BR03's interface
table and acceptance check, WP2.1's child-friendly lines) ask for right/wrong
answer states, so tasks now have choices to pick and a «Хариултаа шалгаарай»
button. This reverses the 2026-11-30 decision to drop tap-to-answer.

**Home page feedback (2026-12-16).** Parents decide, so the first screen answers
them: when registration closes, who the contest is for, what it takes and which
skills it develops. A strip above the menu counts down to the deadline (after it, a blue button
there leads to the contest site until the contest ends), and the
beaver stands on a dam of six skills instead of among task pictures. The skills
run from what every parent knows (problem solving, logic, creativity) to
what is closer to computer science (algorithms, patterns, data).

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
2. **Grades are always visible.** A grade chip (colour + «5–6 дугаар анги»)
   appears on every task, task list and category row.
3. **Calm surfaces, brand blue, one warm accent.** About 70% neutral, 20% blue,
   10% accent (BR03). Orange is the only warm accent in the interface chrome.
4. **Each category has its pale colour (WP2.4).** Six pale fills, warm for the
   youngest grades, each with its own border colour. They are a code, used the
   same way everywhere, and the grade is always written on them.
5. **Playfulness comes from the Bebras world, not the chrome.** The beaver
   illustrations and task pictures carry the fun. Buttons, borders and layout stay
   quiet.
6. **Few, plain interactions.** Links, a mobile menu, `<details>` disclosures
   for explanations and FAQs, and on task pages radio choices with one check
   button; the answer box appears once an answer is checked (WP2.4). No games,
   no animation on load.
7. **Readable first.** 18 px body text, lines under 68 characters, short Mongolian
   sentences, generous spacing.

## 4. Information architecture

| Top menu        | Route       | Sub-pages (left tabs)                                                                                                                                                                                                                                  |
| --------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Нүүр            | `/`         | none                                                                                                                                                                                                                                                   |
| Бебрасын тухай  | `/about`    | Бебрас гэж юу вэ? · Монголын Бебрасын түүх `/about/history` · Бебрасын бодлогын онцлог `/about/community`                                                                                                                                              |
| Сорилгын бүтэц  | `/contest`  | Ангилал · Сорилгын бүтэц `/contest/format` · Сорилгод оролцох заавар `/contest/instructions` (+ one page per grade) · Үнэлгээний аргачлал `/contest/scoring` · Сертификат ба гүйцэтгэлийн тайлан `/contest/awards` · Сэдвийн агуулга `/contest/topics` |
| Жишээ бодлого   | `/tasks`    | Жишээ бодлого · Бебрасын бодлого гэж юу вэ? `/tasks/about`; each task at `/tasks/[slug]`                                                                                                                                                               |
| Бүртгэл         | `/register` | none (where today falls in the schedule, and the dates)                                                                                                                                                                                                |
| Түгээмэл асуулт | `/faq`      | none                                                                                                                                                                                                                                                   |
| Холбоо барих    | `/contact`  | none                                                                                                                                                                                                                                                   |

The home page follows BR03's layout A: hero with the headline «Компьютерын ухааны
олон улсын сорилго», the slogan «Сэтгэж суръя. Сонирхож нээе.» under it, three
short facts (grades, no programming needed, the dates),
an orange «Бүртгүүлэх» and a blue «Жишээ бодлого» button, and the beaver on its
six skills; Bebras in three numbers; a grade picker that shows the chosen
grade's tasks, time and examples; "what is Bebras" (WP1.2 H-06); «Бебрас хүүхдэд ямар ач холбогдолтой
вэ?» with six benefits on the warm background (WP2.1 §5), each with one line and
an example task; three steps for teachers and schools; the schedule; and a line
for parents and guardians. The schedule lives in `src/config/registration.ts` as
numbers (year, month, days); every page builds its dates from there. With a
registration URL set, the hero button and the Бүртгэл page go straight to it.
After registration closes, the hero button gives the contest days and goes to
the contest site, where students sign in with the code they got.
The strip above the menu is on every page except the example tasks, which need
the whole first screen of a laptop. On phones the orange button also stays at the
bottom of the screen while there is something to do: register, or enter the
contest.

kangaroo.mn was only a structural reference. The site never names or compares
itself with Kangaroo.

## 5. Visual system

### Colour

From BEBRAS-WP1.1-BR03. The brand values are CSS variables (`--bebras-primary`
and so on) in `globals.css`; the Tailwind tokens below point at them or mix
them (`color-mix`), so the site has no colour of its own.

| Token       | Hex                 | BR03 role                         | Use                                           |
| ----------- | ------------------- | --------------------------------- | --------------------------------------------- |
| `paper`     | `#FFFFFF`           | surface                           | Page background, cards                        |
| `sky-pale`  | `#EAF2FC`           | blue section background           | Home hero, title bands, active tab            |
| `mist`      | bg-blue 50% + white | (mix)                             | Quiet panels, chips, hovers                   |
| `line`      | primary 14% + white | (mix)                             | Borders, dividers                             |
| `ink`       | `#243247`           | body text                         | Body text                                     |
| `ink-soft`  | text 82% + white    | (mix)                             | Secondary text                                |
| `sky`       | `#123B70`           | primary                           | Headings, menu, buttons, links, footer, focus |
| `beaver`    | `#F47C20`           | accent                            | «Бүртгүүлэх» button, active markers, bullets  |
| `gold`      | `#FFCB47`           | secondary                         | The hero sun, the deadline strip, marks       |
| `gold-soft` | `#FFF3E3`           | warm background (children's area) | Answer box, registration status, benefits     |
| `success`   | `#27834A`           | success                           | «Зөв бодлоо!» (white text, tick icon)         |
| `error`     | `#C62828`           | error                             | «Дахин бодоод үзээрэй.» (white text, cross)   |

All text pairs meet WCAG AA. Orange never carries white text (2.7:1); it takes
ink (4.8:1). Buttons: primary is blue with white text; accent is orange with ink
text (used for «Бүртгүүлэх»); secondary is white with a blue border and blue
text. Right/wrong use solid green or red with white text (4.7:1, 5.6:1), so the
green state never looks like the pale green of grades 7–8.

**Category colours** (WP2.4 WEB-IN01, replacing the BR03 fills). Fill with
`sky` text and a 2 px border in the category's border colour, so cards and chips
keep their outline on white and on the pale blue bands. The grade is always
written on them, with the international name beside it.

| Grades | Name        | Fill      | Border    |
| ------ | ----------- | --------- | --------- |
| 2      | Pre-Primary | `#FDF3E5` | `#F2C69B` |
| 3–4    | Primary     | `#FCF1C4` | `#FFD15B` |
| 5–6    | Benjamin    | `#EBF2FB` | `#A8BBD0` |
| 7–8    | Cadet       | `#DFEEE9` | `#8BBFA5` |
| 9–10   | Junior      | `#E8E5F4` | `#A7AFCA` |
| 11–12  | Senior      | `#E2E8F1` | `#849DB9` |

Tables (format, points) have a header row in `#E2E8F1` (`table-head`), as in
the WP2.4 tables.

Task pages and the contest instructions take their category's fill for the
title band, so the youngest grades get the warm background BR03 recommends for
the lower-grade task area.

### Type

- **Noto Sans** for everything (BR03), loaded with `cyrillic` and
  `cyrillic-ext`: Ө and Ү are in cyrillic-ext.
- Body 18 px (BR03: 16–18; 16 px inside task pages on laptops). Every heading
  is 24–40 px in `sky`, page titles at most 40 px. Body line height 1.65, headings 1.15. Sentence case everywhere. No
  all-caps labels.
- Before the organiser's revision the site used Rubik for headings and Andika
  for body text.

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
- The home hero ends in a rolling white hill (the steppe), below the beaver's
  dam. Title bands are plain pale blue (the grade-colour stripe was removed with
  the bold grade colours).

### Imagery

- The Mongolian Bebras logo (beaver with the flag) stands at the centre of the
  hero scene, in front of a gold sun (the soyombo gold of the flag) with a white
  glow. It stands on a dam: a `sky` plank asking «Хүүхэд ямар чадвар хөгжүүлэх
  вэ?» over six white blocks, one per skill, the first one gold. The blocks are
  flat and square-cornered, so they do not look like buttons. A speech bubble
  says «Хамтдаа бодлого бодъё!». The logo is only 333 × 300 px, so it is never
  shown wider than that.
- The beaver illustrations from bebras.org/home illustrate the About and Агуулга
  pages at their natural size (160–230 px).
- Task pictures come from bebras.org/task-examples. Pictures with English words
  are redrawn as SVG with Mongolian labels (decision tree, friend network,
  password machine, compass, robot solution). Pictures that only contain letters
  or numbers are kept.

### Icons and motion

- Inline SVG only (menu, chevrons, external link). No emoji in the interface.
- No entrance animations. Disclosures open instantly; the chevron turns.
- Nothing moves on its own. The countdown changes once a minute, without motion.

## 6. Components

| Component      | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Header         | Logo + wordmark on white (the logo is never put on blue), then the menu on a `sky` bar with white words; active item has a 3 px `beaver` bar. Phones: "Цэс" button opens a vertical list.                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Deadline strip | `gold`, above the header: the next thing in the schedule, and while registration is open the time left in days, hours and minutes, in white boxes with even-width digits. A `sky` button leads to the form, or to the contest on its days. It changes over by itself at every stage. Not on task pages.                                                                                                                                                                                                                                                                                                                                                             |
| Hero scene     | Sun, glow, speech bubble and beaver standing on the blue title bar of one white panel with the six skills. Three skills to a row, two where the scene is narrower than 32rem (a container query, so it also holds on tablets). «Асуудал шийдвэрлэх» comes first, on gold; the others have no box.                                                                                                                                                                                                                                                                                                                                                                   |
| Numbers strip  | Under the hero, beside the globe of beavers: 2004, 78 countries, over 4.28 million students, each with what it counts.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Phone bar      | Phones only: the accent button, full width, on a white bar that sticks to the bottom of the screen and rests below the footer at the end of the page. While it shows, the hero has no orange button, so there is one register button on the screen.                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Share image    | `/share.png`, 1200 × 630, drawn at build time from the site's name, dates and skills: the hero as a picture, for Facebook and chat apps.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Title band     | Pale blue, page title (30–40 px), one-sentence lead.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Section nav    | Vertical list in `mist`; active item has a `beaver` left bar and bold text. Pills on phones.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Grade chip     | Rounded pill in the category fill with its border: «5–6 дугаар анги». Optionally the international name («Benjamin») beside it, in `ink-soft`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Task chip      | A link to a task as a 44 px pill: picture, title and grade chip (the grade is left out only where the row already states it).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Category cards | Six cards in the category fills (one column on phones, 3 × 2 on desktops), WP2.4 WEB-IN01: the grade in bold on the left, the international name on the right, then «15 бодлого • 40 минут» (approved numbers only), then two white buttons: «Заавар» (that grade's instructions) and «Жишээ бодлого» (its tasks; on the task list it jumps down to them).                                                                                                                                                                                                                                                                                                          |
| Grade picker   | Home page only, asked for on 2026-12-16: six tabs in the category fills, the chosen one solid `sky`; below, a panel in that category's colour with the number of tasks, the approved time, «Заавар» and up to four example tasks with pictures. The youngest grade is open at first. Radix Tabs, so the arrow keys work.                                                                                                                                                                                                                                                                                                                                            |
| Benefits       | «Бебрас хүүхдэд ямар ач холбогдолтой вэ?»: the six skills straight on `gold-soft`, without cards: a line icon, the skill, one line of explanation and an example task; closing with «Бодлого бүр — шинэ нээлт». The skills, their order and icons are shared with the hero and the share image (`src/components/home/skills.tsx`).                                                                                                                                                                                                                                                                                                                                  |
| Teachers       | «Багш, сургуульд»: a `sky-pale` panel with three numbered steps (register, instructions, example tasks), each linking to its page. No boxes inside the panel.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Task list      | A white card per grade, headed in the category fill (grade and international name). Rows: picture, title, level. No shadows.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Task page      | Slim band: breadcrumb and chips (grade, difficulty, topics) on one row, title below. On laptops and desktops the whole task fits on the first screen: story, pictures and question in two columns, 16 px text, pictures capped to the screen height, short options 2 × 2. A task's `layout` can pin pictures to the right column and set its own picture cap. Phones keep one column. Under the question: «Аль нь зөв хариулт вэ?», radio choices (44 px on phones), «Хариултаа шалгаарай» → «Зөв бодлоо!» or «Дахин бодоод үзээрэй.». Then a closed «Яагаад ийм хариу гарсан бэ?» disclosure (right answer, explanation, «Нэмэлт тайлбар») and previous/next task. |
| Disclosure     | Native `<details>`. Summary in bold with a chevron; body indented on a `mist` or `gold-soft` panel.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Timeline       | Real sequence (years), so years are shown as markers.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Footer         | `sky` background, «Бебрас Монгол», organiser, «Олон улсын Бебрас: bebras.org», licence note.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |

## 7. Words

- Write for a 10-year-old; parents will understand it too. One idea per sentence.
- Plain verbs, sentence case. Child-facing lines use WP2.1 §2: «Чи хэддүгээр
  ангид сурдаг вэ?», «Хамтдаа бодлого бодъё!», «Аль нь зөв хариулт вэ?»,
  «Хариултаа шалгаарай», «Зөв бодлоо!», «Дахин бодоод үзээрэй.», «Дараагийн
  бодлого», «Яагаад ийм хариу гарсан бэ?», «Өөрийгөө сориорой!».
- Ordinals: «дугаар» after most numbers, «дүгээр» after 1, 4, 9 (3 дугаар анги,
  4 дүгээр анги, 12 дугаар сар). `src/lib/mn.ts` picks the suffix.

Terms from WP2.1 and WP1.2:

| English                       | Mongolian on this site                         |
| ----------------------------- | ---------------------------------------------- |
| Bebras challenge              | Бебрасын сорилго                               |
| participant                   | сорилгод оролцогч                              |
| computer science              | компьютерын ухаан                              |
| computational thinking        | тооцоолох сэтгэлгээ                            |
| program / programming         | программ / программчлал                        |
| task                          | бодлого                                        |
| category                      | ангилал (by grade, never by age)               |
| grade                         | анги                                           |
| difficulty                    | бодлогын түвшин: хялбар / дунд / хүнд          |
| right answer                  | зөв хариулт                                    |
| solution and explanation      | бодолт, тайлбар                                |
| It's informatics              | Нэмэлт тайлбар (last part of each explanation) |
| scoring                       | үнэлгээний аргачлал; оноо тооцох аргачлал      |
| results                       | сорилгын дүн                                   |
| online registration / contest | цахим бүртгэл / цахим сорилго                  |
| certificate                   | батламж                                        |
| beaver's                      | минжийн                                        |
| planet                        | гараг                                          |
| decomposition                 | задлан шинжлэх                                 |
| algorithmic thinking          | алгоритмын сэтгэлгээ                           |
| pattern recognition           | зүй тогтол таних                               |
| generalisation                | ерөнхийлөх                                     |
| abstraction                   | хийсвэрлэх                                     |
| evaluation                    | үнэлэх                                         |

Categories are named by their grades with the international name beside them
(«2 дугаар анги · Pre-Primary», WP2.4; grade 1 does not take part). No Roman numerals and no age ranges.
Contest numbers (tasks, minutes, starting score, points) come only from
`src/config/contest.ts`.

## 8. Things we avoid

- Cream backgrounds with serif headlines; dark pages with neon accents.
- Identical rounded cards with soft grey shadows; gradient washes.
- All-caps eyebrow labels, middle-dot meta strings, arrows appended to links.
- Stat rows of big numbers. The one exception is the strip under the home hero,
  asked for on 2026-12-16: three facts at heading size, each with its words.
- Numbered markers on things that are not a sequence.
- Entrance animations, confetti, sound.
- Hiding grades, answers that reveal themselves, scores or rankings of the child.

## 9. Accessibility floor

- Semantic landmarks, one `h1` per page, headings in order.
- Visible focus ring (3 px `sky`, 3 px offset) on every interactive element.
- Right and wrong are never shown by colour alone: green or red comes with an
  icon and words.
- Touch targets at least 44 × 44 px on phones (BR03). Answer rows are tighter on
  laptops, where a mouse is used.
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

The organiser still has to confirm (WP1.2, MN-01…MN-14): right to take part,
official name, categories, registration and contest dates, number of tasks,
duration, scoring, awards and certificates, fee, format and place,
registration link, how results are announced, phone and e-mail. Since
confirmed: registration link (burtgel.minj.mn), phone 11-350927, e-mail
info@soril.mn.

- Published from WP2.4: number of tasks, 2–4 time and starting score, the
  points table, the contest instructions per grade.
- Hidden until approved: 5–12 time and starting score (left `undefined` in
  `src/config/contest.ts`), the awards block on About (`rules.awardsApproved`),
  and FAQ answers for place, fee and results (questions without an answer stay
  hidden).
- Shown with organiser text: the 2026 schedule (registration 12 дугаар сарын
  2–23, contest 26 at 10:00), the six categories, «Сорил» тестийн төв, 11-350927.
- Registration and the contest run on a separate site, burtgel.minj.mn. Both
  links are set at the top of `src/config/registration.ts`; the «Бүртгүүлэх»
  and «Сорилгод нэвтрэх» buttons appear on their dates.
- Privacy policy (WP1.2, C-03) at `/privacy`, linked from the footer. It only
  states how the site works, and says that registration (and the contest)
  happen on the separate site from the registration link, whose data stays
  there; the organiser should approve the wording.
- Hidden until approved: the awards block on `/about` (`rules.awardsApproved`).
- Сертификат ба гүйцэтгэлийн тайлан (`/contest/awards`, formerly «Шагнал,
  урамшуулал»): certificate of participation and performance report, one after
  the other as h2 sections.
- A Mongolian-speaking teacher should review all translations.

## 12. Development notes

- The project lives in a OneDrive folder. There, `next dev` does not notice
  edits to `src/app/globals.css` (TypeScript edits are fine), so restart the dev
  server after changing design tokens. Moving the project out of OneDrive, or
  onto a Windows Dev Drive, avoids this. Production builds are not affected.
- The Turbopack dev cache is turned off in `next.config.ts` for the same
  reason: a restored cache once served an old stylesheet in which the grade
  colours were missing.

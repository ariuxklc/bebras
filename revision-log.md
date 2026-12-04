# Revision log: organiser's documents of 2026-12-04

What changed on the site for each item in BEBRAS-WP1.2 (content matrix),
WP2.1 (terms and child-friendly text), WP1.1-BR03 (brand colours) and WP3.1
(task fixes).

Status: **done**; **hidden** (kept in the code, not shown until approved);
**changed** (done differently, reason given); **not done** (reason given).

## 1. Menu and home page

| Code   | Status  | Notes                                                                                                                                                                                                                                                                                                                      |
| ------ | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NAV-01 | done    | Бебрасын тухай · Сорилгын бүтэц · Жишээ бодлого · Түгээмэл асуулт. Нүүр, Бүртгэл, Холбоо барих unchanged.                                                                                                                                                                                                                  |
| H-01   | done    | «Бебрас Монгол» in the header, footer and browser tab title.                                                                                                                                                                                                                                                               |
| H-02   | done    | «Компьютерын ухааны олон улсын сорилго».                                                                                                                                                                                                                                                                                   |
| H-03   | done    | Hero text as given.                                                                                                                                                                                                                                                                                                        |
| H-04   | done    | «Өөрийн ангийг сонгоод жишээ бодлого бодоорой.» / «Ангилалтай танилцах». English names and ages removed site-wide.                                                                                                                                                                                                         |
| H-05   | done    | Statistics paragraph and the 2026 sentence, word for word.                                                                                                                                                                                                                                                                 |
| H-06   | changed | The home page shows the WP2.1 §3 text (proposed there for the home page; WP2.1 was written after WP1.2) in its final wording. Its first sentence is the H-06 definition with «зорилготой компьютерын ухааны» added; Түгээмэл асуулт keeps H-06 word for word. «3 минут» removed here and on «Бебрасын бодлого гэж юу вэ?». |
| H-07   | done    | «Өөрийн ангийн жишээ бодлогуудыг бодоорой.» / «Бүх жишээ бодлого», no fixed count.                                                                                                                                                                                                                                         |
| H-08   | done    | «Сорилгын хуваарь. 2026 оны 12 дугаар сарын 3–11-нд бүртгэж, 19–20-нд сорилго зохион байгуулна.»                                                                                                                                                                                                                           |
| H-09   | done    | «Эцэг эх, асран хамгаалагчдад», links to Түгээмэл асуулт.                                                                                                                                                                                                                                                                  |

## 2. About pages

| Code        | Status  | Notes                                                                                                                                           |
| ----------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| AB-01       | done    | Page lead.                                                                                                                                      |
| AB-02       | changed | «Бебрасын бэлгэдэл» uses the longer final text supplied with the documents (meaning of «минж», then the Mongolian logo), not the short version. |
| AB-03       | changed | Uses the final «Бебрас гэж юу вэ?» text supplied with the documents. The "online" claim is gone.                                                |
| AB-04       | done    | «Сорилгын хуваарь» block with the contest date, linking to Бүртгэл. World Bebras week removed.                                                  |
| AB-05       | hidden  | «Монголын шагнал, урамшууллын журамтай танилцах.» block is in the code, hidden until approved (`rules.awardsApproved`).                         |
| AB-06       | done    | «Жишээ бодлого. Монгол хэл дээрх бодлогуудаас сонгон бодоорой.» bebras.org/documents link removed.                                              |
| AB-07       | done    | Sub-menu «Монголын Бебрасын түүх» · «Бебрасын бодлогын онцлог».                                                                                 |
| (ADD-01…04) | done    | New «Бебрас Монгол» section from the final text: 2026 entry, goal, «Сорил» тестийн төв as organiser.                                            |
| D-01–D-04   | done    | History page: «Бебрас 2004 онд Литвад эхэлсэн.» and the 2026 row only. Anniversary-book link removed.                                           |
| D-05–D-07   | done    | «Бебрасын бодлогын онцлог»: the one D-05 sentence and a link to the tasks. bebras.org stays in the footer.                                      |

## 3. Contest pages

| Code      | Status | Notes                                                                                                                                                                                      |
| --------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A-01      | done   | I–VI with «1–2 дугаар анги», «3–4 дүгээр анги» … on the home page, categories, task list and task pages. Links to a category use `#angi-1-2` … `#angi-11-12`, not the English group names. |
| A-02      | done   | Page lead.                                                                                                                                                                                 |
| A-03      | done   | Each category shows «Жишээ сэдэв: …».                                                                                                                                                      |
| D-08      | done   | «Ангиллыг хэн тогтоодог вэ?» removed.                                                                                                                                                      |
| F-01      | done   | Page lead; place, device and minutes removed.                                                                                                                                              |
| D-09      | done   | Second rounds abroad removed.                                                                                                                                                              |
| F-02      | done   | Task count, time and answer formats removed.                                                                                                                                               |
| F-03      | done   | «Хялбар, дунд, хүнд түвшний бодлого.»                                                                                                                                                      |
| D-10      | done   | Section removed. Source and licence stay on every task page.                                                                                                                               |
| D-11      | done   | All international weeks removed; schedule shows registration and «Монголын сорилго» dates.                                                                                                 |
| D-12      | done   | Paragraph removed.                                                                                                                                                                         |
| S-01      | done   | «Үнэлгээний аргачлал» in the menu, tab and page.                                                                                                                                           |
| D-13–D-14 | hidden | Points table and the Сараа example are hidden (`rules.scoringApproved` in `src/config/rules.ts`).                                                                                          |
| D-15      | done   | «Шагнал, урамшуулал. Монголын батлагдсан шагналын журмыг нийтэлнэ.» Certificates and medal picture removed.                                                                                |

## 4. Tasks and terms

| Code      | Status | Notes                                                                                                                                   |
| --------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| T-01–T-03 | done   | Task titles and «Хялбар» (task-fix session; see section 7).                                                                             |
| T-04      | done   | «Бебрасын бодлого гэж юу вэ?». Body trimmed: 3-minute, online and answer-format claims removed.                                         |
| T-05      | done   | About and Сэдвийн агуулга list the same skills: Задлан шинжлэх, Алгоритмын сэтгэлгээ, Зүй тогтол таних, Ерөнхийлөх, Хийсвэрлэх, Үнэлэх. |
| T-06      | done   | No «таван»; «Тооцоолох сэтгэлгээний чадварууд».                                                                                         |

## 5. Registration, FAQ, contact

| Code      | Status  | Notes                                                                                                                                                                                                                                                      |
| --------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| R-01      | done    | Status follows the dates: «Бүртгэл нээлттэй» until Dec 11, then «Бүртгэл дууссан», «Сорилго болж байна», «Сорилго дууссан». The «Бүртгүүлэх» button appears once a link is set (MN-12); until then: «Цахим бүртгэлийн холбоосыг батлагдмагц энд нийтэлнэ.» |
| R-02      | changed | One «Бүртгэл» tile (3–11) and one «Монголын сорилго» tile (19–20) under «2026 оны 12 дугаар сарын», instead of separate start and end dates: shorter, same facts (decided with the site owner). The current phase has an orange edge.                      |
| R-03      | done    | «Сурагчид сургууль, багшаараа дамжуулан бүртгүүлнэ.»                                                                                                                                                                                                       |
| Q-01–Q-03 | done    | As given; no statistics.                                                                                                                                                                                                                                   |
| Q-04      | changed | The three unconfirmed questions (count and time, penalty, awards) became one question with the given answer.                                                                                                                                               |
| Q-05–Q-06 | done    | 2026 sentence; schedule and links.                                                                                                                                                                                                                         |
| New FAQ   | hidden  | Fee, place, and how results are announced are in the list but hidden until they have answers.                                                                                                                                                              |
| C-01–C-02 | done    | «Сорил» тестийн төв; 11-350927. English name removed.                                                                                                                                                                                                      |
| C-03      | done    | Footer done. «Нууцлалын бодлого» page added (`/privacy`, linked in the footer). It only states how the site works; the organiser should approve the wording.                                                                                               |

## 6. Brand (BR03) and wording (WP2.1)

A second, full read of BR03 and WP2.1 (tables, cell colours, mock layouts) found
items the first pass missed; those are now done. Full status:

| Source                        | Status   | Notes                                                                                                                                                                                                                                                      |
| ----------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| BR03 colours                  | done     | The nine colours are `--bebras-*` variables in `globals.css`. Every other tone on the site is a mix of them, so all pages use the same variables.                                                                                                          |
| BR03 «Ангийн зургаан ангилал» | done     | The six pale category colours replace the bold grade colours on cards, chips, the hero stickers, the categories page and the task list. Grade and title always written.                                                                                    |
| BR03 home layout A            | done     | Hero: «Сэтгэж суръя. Сонирхож нээе.», orange «Бүртгүүлэх» (dark text), blue «Жишээ бодлого». Category cards show the grade in bold and «Жишээ бодлого».                                                                                                    |
| BR03 decision (A + B + C)     | done     | Task pages take their category's colour, so grades 1–4 get the warm background. Rules and teacher pages keep the plain layout.                                                                                                                             |
| BR03 buttons                  | done     | Primary blue/white; accent orange/#243247 (4.78:1); secondary white with blue border.                                                                                                                                                                      |
| BR03 right/wrong              | done     | Pick a choice, «Хариултаа шалгаарай» → «Зөв бодлоо!» (green, tick) or «Дахин бодоод үзээрэй.» (red, cross). Solid colours with white text, unlike the pale fills.                                                                                          |
| BR03 focus, font              | done     | 3 px blue ring (gold on blue); Noto Sans; body 16–18 px; every heading 24–40 px.                                                                                                                                                                           |
| BR03 phones                   | done     | One column; buttons, menu, choices and links at least 44 × 44 px. Checked on every page at 375 px.                                                                                                                                                         |
| BR03 header                   | changed  | The logo stays on white above the blue menu bar, not on blue as in the mock: the brown beaver would be hard to see on #123B70, and the logo must not change.                                                                                               |
| WP2.1 §1 terms                | done     | No old forms left on the site (checked all 15).                                                                                                                                                                                                            |
| WP2.1 §2 child-friendly lines | done     | «Чи хэддүгээр ангид сурдаг вэ?» (task list), «Хамтдаа бодлого бодъё!», «Аль нь зөв хариулт вэ?», «Хариултаа шалгаарай», «Дахин бодоод үзээрэй.», «Зөв бодлоо!», «Дараагийн бодлого», «Яагаад ийм хариу гарсан бэ?», «Өөрийгөө сориорой!» (task list lead). |
| WP2.1 §3 text                 | done     | On the home page and on «Бебрас гэж юу вэ?» (About), in the final wording supplied with the documents.                                                                                                                                                     |
| WP2.1 §4 ADD-01…04            | done     | «Бебрас Монгол» and «Бебрасын бэлгэдэл» sections on About.                                                                                                                                                                                                 |
| WP2.1 §5 benefits (ADD-05)    | done     | «Бебрас хүүхдэд ямар ач холбогдолтой вэ?» on the home page: the six benefits with icons, then «Бодлого бүр — шинэ нээлт». The slogan is the hero headline.                                                                                                 |
| WP2.1 ADD-06…10               | not done | Teachers, parents' advice, rules, yearly statistics, archive: no content yet.                                                                                                                                                                              |

## 7. Task fixes (WP3.1)

Done by the task-fix session and reviewed here:

- All 75 rows of sheet 02 are in the task files. Proposed wording is used, with
  grammar adapted where needed; every "remove" text is gone.
- Sheet 01: grade, level and answer of all 14 tasks match.
- P0 checks: B03 question and intro now both ask who broke the rule (only B does,
  by the tree); B07 D is the only false statement (unreachable ≠ deleted); B09
  15 logs is the minimum (two routes reach it; the solution now says so); B12
  checked by brute force over every position: the police can never force a
  catch; B13 function explanation corrected; B14 program traced to the target
  shape.
- Also: «информатик» → «компьютерын ухаан» in five explanations; paper-folding
  option A described as a trapezoid (what the picture shows).

## 8. Waiting for the organiser (MN-01…MN-14)

Shown now with the organiser's text: right to take part (2026), name «Бебрас
Монгол», six categories, registration 12 дугаар сарын 3–11, contest 19–20,
«Сорил» тестийн төв, 11-350927.

Not shown until confirmed: number of tasks, duration, scoring, awards and
certificates, fee, format and place, registration link, how results are
announced, e-mail.

## 9. Our own wording (not in the documents)

The documents say what to show; in these places they give no exact words, so
the text is ours. Please approve or replace:

- «Нууцлалын бодлого» page (C-03 asks for a privacy policy, no text given).
- Бүртгэл: the status headings («Бүртгэл нээлттэй», «Бүртгэл дууссан»,
  «Сорилго болж байна», «Сорилго дууссан», «Бүртгэл … -нд эхэлнэ») and, until
  MN-12, «Цахим бүртгэлийн холбоосыг батлагдмагц энд нийтэлнэ.»
- Task pages: «Эхлээд нэг хариултаа сонгоорой.» when «Хариултаа шалгаарай» is
  pressed with nothing chosen.
- Definitions of «Ерөнхийлөх» (Сэдвийн агуулга) and «Үнэлэх» (Бебрас гэж юу
  вэ?): T-05 names the skills without a definition.
- About, «Сорилгын хуваарь» block: «Монголын сорилго 2026 оны 12 дугаар сарын
  19–20-нд болно.» (AB-04 gives only the link text).
- FAQ titles «Бодлогын тоо, хугацаа, үнэлгээ, шагнал ямар байх вэ?» (Q-04) and
  «Хэрхэн бүртгүүлэх вэ?» (R-03); the hidden questions for MN-10, MN-11, MN-13.
- Үнэлгээний аргачлал, while the table is hidden: «Бодлого хялбар, дунд, хүнд
  гэсэн гурван түвшинтэй.» and «Оноо тооцох аргачлалыг Монголын батлагдсан
  журмаар нийтэлнэ.»
- Task explanations that WP3.1 sheet 01 asks for (B04 condition, B06 feature
  table, B07 "unreachable is not deleted", B09 second 15-log route, B10
  sharing, B12 both sides playing best, B13 function, B14 final shape).
- Each page's description for search engines (not shown on the page).

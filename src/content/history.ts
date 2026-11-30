/**
 * History and growth of Bebras, from bebras.org/history, /events,
 * /statistics, /news and /establishment.
 */
export type Milestone = { year: string; text: string };

export const milestones: Milestone[] = [
  {
    year: "2003",
    text: "Литвийн Вильнюсийн их сургуулийн профессор Валентина Дагиене Финландаар аялж явахдаа сурагчдыг информатикт хэрхэн татах тухай ярилцаж байгаад Бебрасын санааг олов.",
  },
  {
    year: "2004",
    text: "Литвад анхны Бебрас сорилго болов: 146 сургуулийн 3470 сурагч оролцов.",
  },
  {
    year: "2005",
    text: "Бебрас бодлого боловсруулах анхны олон улсын уулзалт Литвийн Пасвалис хотод болов.",
  },
  {
    year: "2006",
    text: "Эстони, Герман, Нидерланд, Польш анхлан нэгдэв.",
  },
  {
    year: "2007",
    text: "Австри, Латви, Словак нэгдэв. Анхны «Дэлхийн Бебрас долоо хоног» 8 оронд болов.",
  },
  { year: "2008", text: "Чех, Украин нэгдэв." },
  { year: "2009", text: "Итали нэгдэв." },
  { year: "2010", text: "Финланд, Швейцари анхны сорилгоо явуулав." },
  {
    year: "2011",
    text: "Франц, Унгар, Словени нэгдэв. Япон Европоос гадуурх анхны Бебрас сорилгыг зохион байгуулав.",
  },
  { year: "2012", text: "Болгар, Швед, Тайвань нэгдэв. Нийт 21 орон." },
  {
    year: "2014",
    text: "Бебрас WITSA байгууллагын дэлхийн мэдээллийн технологийн шилдэг шагналыг хүртэв.",
  },
  {
    year: "2015",
    text: "Informatics Europe байгууллагын боловсролын шилдэг туршлагын шагналыг хүртэв.",
  },
  {
    year: "2023",
    text: "12-р сарын 8-нд «Bebras International» олон улсын холбоог Вильнюсийн их сургуульд байгуулав.",
  },
  { year: "2024", text: "Бебрас сорилго 20 жилийн ойгоо тэмдэглэв." },
  {
    year: "2025",
    text: "2025–2026 оны сорилгод 78 орны 4 283 427 гаруй сурагч оролцов.",
  },
];

/** Participants per season. The year is when that season's Bebras week ran. */
export type SeasonStat = {
  year: number;
  participants: number;
  countries: number;
  approx: boolean;
};

export const seasonStats: SeasonStat[] = [
  { year: 2011, participants: 372230, countries: 18, approx: false },
  { year: 2012, participants: 523319, countries: 21, approx: false },
  { year: 2013, participants: 728328, countries: 29, approx: false },
  { year: 2014, participants: 927968, countries: 36, approx: false },
  { year: 2015, participants: 1313000, countries: 38, approx: true },
  { year: 2016, participants: 1650000, countries: 45, approx: true },
  { year: 2017, participants: 2166000, countries: 44, approx: true },
  { year: 2018, participants: 2780000, countries: 54, approx: true },
  { year: 2019, participants: 2977000, countries: 54, approx: true },
  { year: 2020, participants: 2479000, countries: 56, approx: true },
  { year: 2021, participants: 3038700, countries: 59, approx: true },
  { year: 2022, participants: 3293000, countries: 59, approx: true },
  { year: 2023, participants: 3936642, countries: 70, approx: true },
  { year: 2024, participants: 3981315, countries: 74, approx: true },
  { year: 2025, participants: 4283427, countries: 78, approx: true },
];

/** World-wide Bebras weeks from bebras.org/events. */
export const bebrasWeeks = [
  {
    year: 2025,
    label: "22 дахь",
    dates: "11-р сарын 10–14",
    extension: "11-р сарын 17–21",
  },
  {
    year: 2026,
    label: "23 дахь",
    dates: "11-р сарын 9–13",
    extension: "11-р сарын 16–20",
  },
  { year: 2027, label: "24 дэх", dates: "11-р сарын 8–12" },
  { year: 2028, label: "25 дахь", dates: "11-р сарын 6–10" },
];

/** The next Bebras week shown on the home page. Update after each November. */
export const nextBebrasWeek = bebrasWeeks.find((w) => w.year === 2027)!;

/** "4 283 427" (Mongolian style: spaces between thousands). */
export function formatNumber(n: number) {
  return n.toLocaleString("en-US").replace(/,/g, " ");
}

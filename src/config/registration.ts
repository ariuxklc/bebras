import { ordinal } from "@/lib/mn";

/**
 * The Mongolian Bebras schedule. Registration runs on the contest system, not
 * on this site: when it is ready, put its address in `url` and the Бүртгэл
 * page and the home page show a «Бүртгүүлэх» button.
 *
 * Every page builds its dates from these numbers, so a change here updates the
 * whole site.
 */
export const registration: {
  url?: string;
  year: number;
  month: number;
  /** Registration, first and last day. */
  opens: number;
  closes: number;
  /** The contest, first and last day. */
  contestFrom: number;
  contestTo: number;
} = {
  year: 2026,
  month: 12,
  opens: 3,
  closes: 11,
  contestFrom: 19,
  contestTo: 20,
};

const { year, month, opens, closes, contestFrom, contestTo } = registration;

/** «12 дугаар сарын» */
const monthOf = `${ordinal(month)} сарын`;

export const schedule = {
  /** «2026 оны 12 дугаар сарын 3» */
  opens: `${year} оны ${monthOf} ${opens}`,
  /** «2026 оны 12 дугаар сарын», to sit above the days. */
  month: `${year} оны ${monthOf}`,
  /** «3–11» */
  registrationDays: `${opens}–${closes}`,
  /** «19–20» */
  contestDays: `${contestFrom}–${contestTo}`,
  /** «2026 оны 12 дугаар сарын 3–11» */
  registration: `${year} оны ${monthOf} ${opens}–${closes}`,
  /** «2026 оны 12 дугаар сарын 19–20» */
  contest: `${year} оны ${monthOf} ${contestFrom}–${contestTo}`,
  /** «2026 оны 12 дугаар сарын 3–11-нд бүртгэж, 19–20-нд сорилго зохион байгуулна.» */
  sentence: `${year} оны ${monthOf} ${opens}–${closes}-нд бүртгэж, ${contestFrom}–${contestTo}-нд сорилго зохион байгуулна.`,
};

/** Which part of the schedule today falls in (Mongolian time). */
export function registrationStatus(now = new Date()) {
  const ulaanbaatar = new Date(now.getTime() + 8 * 60 * 60 * 1000);
  const today = Date.UTC(
    ulaanbaatar.getUTCFullYear(),
    ulaanbaatar.getUTCMonth(),
    ulaanbaatar.getUTCDate(),
  );
  const day = (d: number) => Date.UTC(year, month - 1, d);
  if (today < day(opens)) return "before";
  if (today <= day(closes)) return "open";
  if (today < day(contestFrom)) return "closed";
  if (today <= day(contestTo)) return "contest";
  return "after";
}

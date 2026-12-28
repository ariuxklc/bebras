import { ordinal } from "@/lib/mn";

/* -------------------------------------------------------------------------
 * LINKS: paste each link between the quotes, e.g. "https://example.mn/form".
 * Leave "" while there is none: the site then shows the waiting text and no
 * button, so nothing is broken.
 * ---------------------------------------------------------------------- */

/**
 * Цахим бүртгэл (MN-12). While registration is open (see the dates below) the
 * home page and Бүртгэл show a «Бүртгүүлэх» button that opens this link.
 */
const REGISTRATION_LINK = "https://burtgel.minj.mn/";

/**
 * The contest system. On the contest days the home page and Бүртгэл show a
 * «Сорилгод нэвтрэх» button that opens this link.
 */
const CONTEST_LINK = "https://burtgel.minj.mn/";

/* ---------------------------------------------------------------------- */

/** A pasted link without "https://" still works; "" means no link. */
function externalLink(link: string) {
  const url = link.trim();
  if (!url) return undefined;
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

/**
 * The Mongolian Bebras schedule. Registration and the contest run on the
 * contest system, not on this site; the links above lead there.
 *
 * Every page builds its dates from these numbers, so a change here updates the
 * whole site.
 */
export const registration: {
  /** Цахим бүртгэл, from REGISTRATION_LINK. */
  url?: string;
  /** The contest system, from CONTEST_LINK. */
  contestUrl?: string;
  year: number;
  month: number;
  /** Registration, first and last day. */
  opens: number;
  closes: number;
  /** Registration opens on its first day and closes on its last, "HH:MM". */
  opensAt: string;
  closesAt: string;
  /** The contest, first and last day (the same for a one-day contest). */
  contestFrom: number;
  contestTo: number;
  /** The contest starts at this time on its first day, "HH:MM". */
  contestAt: string;
  /** The day the results come out, in any month, "YYYY-MM-DD". */
  results: string;
} = {
  url: externalLink(REGISTRATION_LINK),
  contestUrl: externalLink(CONTEST_LINK),
  year: 2026,
  month: 12,
  opens: 2,
  opensAt: "09:00",
  closes: 23,
  closesAt: "18:00",
  contestFrom: 26,
  contestTo: 26,
  contestAt: "10:00",
  results: "2027-01-15",
};

const { year, month, opens, closes, contestFrom, contestTo, contestAt } =
  registration;

/** «26» for one day, «19–20» for several. */
export function dayRange(from: number, to: number) {
  return from === to ? String(from) : `${from}–${to}`;
}

const contestDays = dayRange(contestFrom, contestTo);

/** «12 дугаар сарын» */
const monthOf = `${ordinal(month)} сарын`;

/** «23-нд 18:00 цагт хаагдана»: people would otherwise count the whole day. */
const closing = `${closes}-нд ${registration.closesAt} цагт хаагдана`;

export const schedule = {
  /** «2026 оны 12 дугаар сарын 3» */
  opens: `${year} оны ${monthOf} ${opens}`,
  /** «2026 оны 12 дугаар сарын», to sit above the days. */
  month: `${year} оны ${monthOf}`,
  /** «2–23» */
  registrationDays: `${opens}–${closes}`,
  /** «23-нд 18:00 цагт хаагдана» */
  closing,
  /** «26» or «19–20» */
  contestDays,
  /** «Сорилгын хариу 2027.01.15-нд гарна», in the words of burtgel.minj.mn. */
  results: `Сорилгын хариу ${registration.results.replaceAll("-", ".")}-нд гарна`,
  /** «26-нд 10:00 цагт эхэлнэ», under the contest day. */
  starting: `${contestFrom}-нд ${contestAt} цагт эхэлнэ`,
  /** «2026 оны 12 дугаар сарын 2–23» */
  registration: `${year} оны ${monthOf} ${opens}–${closes}`,
  /** «2026 оны 12 дугаар сарын 26» */
  contest: `${year} оны ${monthOf} ${contestDays}`,
  /** «12 дугаар сарын 2–23», «12 дугаар сарын 26»: without the year. */
  registrationShort: `${monthOf} ${opens}–${closes}`,
  contestShort: `${monthOf} ${contestDays}`,
  /** «12 дугаар сарын 26, 10:00», for the hero and the share picture. */
  contestWhen: `${monthOf} ${contestDays}, ${contestAt}`,
  /** «12/26», for a button. */
  contestNumbers: `${month}/${contestDays}`,
  /** «2026 оны 12 дугаар сарын 2–23-нд бүртгэж, 26-нд 10:00 цагт сорилго зохион байгуулна. Бүртгэл 23-нд 18:00 цагт хаагдана.» */
  sentence: `${year} оны ${monthOf} ${opens}–${closes}-нд бүртгэж, ${contestDays}-нд ${contestAt} цагт сорилго зохион байгуулна. Бүртгэл ${closing}.`,
};

/** A day of the schedule's month at "HH:MM" in Mongolian time (UTC+8). */
function moment(day: number, time = "00:00") {
  const [hours, minutes] = time.split(":").map(Number);
  return Date.UTC(year, month - 1, day, hours - 8, minutes);
}

export type RegistrationStatus =
  "before" | "open" | "closed" | "contest" | "after" | "results";

/**
 * Which part of the schedule `now` falls in. Registration runs from its
 * opening time to its closing time; the contest from its starting time on its
 * first day to midnight after its last day, and the results from the start of
 * their day, Mongolian time.
 */
export function registrationStatus(now = new Date()): RegistrationStatus {
  const time = now.getTime();
  if (time < moment(opens, registration.opensAt)) return "before";
  if (time < moment(closes, registration.closesAt)) return "open";
  if (time < moment(contestFrom, contestAt)) return "closed";
  if (time < moment(contestTo + 1)) return "contest";
  if (time < Date.parse(`${registration.results}T00:00+08:00`)) return "after";
  return "results";
}

/**
 * What a visitor can do right now on the separate registration and contest
 * sites. Undefined between the stages and while a link is missing.
 */
export function directLink(status: RegistrationStatus) {
  const { url, contestUrl } = registration;
  if (status === "open" && url) return { href: url, label: "Бүртгүүлэх" };
  if (status === "contest" && contestUrl)
    return { href: contestUrl, label: "Сорилгод нэвтрэх" };
  // Students sign in there for their results too.
  if (status === "results" && contestUrl)
    return { href: contestUrl, label: "Дүнгээ харах" };
  return undefined;
}

/**
 * Whole minutes until registration closes, rounded up, so the last minute
 * reads 1. Undefined while registration is not open.
 */
export function minutesLeft(now = new Date()) {
  if (registrationStatus(now) !== "open") return undefined;
  const left = moment(closes, registration.closesAt) - now.getTime();
  return Math.ceil(left / 60_000);
}

/** Minutes as days, hours and minutes, for the counter. */
export function splitMinutes(total: number) {
  return {
    days: Math.floor(total / (24 * 60)),
    hours: Math.floor(total / 60) % 24,
    minutes: total % 60,
  };
}

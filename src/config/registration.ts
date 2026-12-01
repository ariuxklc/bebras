/**
 * Registration for the Mongolian Bebras challenge. Like kangaroo.mn
 * (burtgel.kangaroo.mn) and other national Bebras sites, registration runs on
 * the contest system, not on this site. When it opens, put its address in
 * `url` and the Бүртгэл page shows a "Бүртгүүлэх" button.
 *
 * Dates are free text, e.g. "12-р сарын 3". Pages add "-нд" after them
 * («12-р сарын 3-нд»), so end each one with the day number.
 */
export const registration: {
  url?: string;
  /** Registration opens. */
  opens?: string;
  /** Registration closes. */
  closes?: string;
  /** The contest itself. */
  contest?: string;
} = {
  opens: "12-р сарын 3",
  closes: "12-р сарын 11",
  contest: "12-р сарын 19–20",
};

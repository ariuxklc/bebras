/**
 * Rules the organiser has not approved yet stay hidden. Set a flag to true
 * once the Mongolian rules are approved, and check that the hidden content
 * still matches them before publishing.
 */
export const rules = {
  /**
   * The points table on /contest/scoring (6, 9, 12 for a right answer; a third
   * of that off for a wrong one; 0 for no answer) and its worked example.
   */
  scoringApproved: false,
  /** The awards block on /about (AB-05: hidden until the rules are approved). */
  awardsApproved: false,
};

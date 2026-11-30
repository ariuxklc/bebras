/**
 * National Bebras organiser (NBO) for Mongolia, as listed by the Bebras
 * community. Phone, e-mail and address are still to come: empty fields are
 * not shown.
 */
export const contact: {
  /** Organisation name in Mongolian (our rendering of the English name). */
  organizerMn: string;
  /** Organisation name as the Bebras community lists it. */
  organizerEn: string;
  /**
   * Contact person in Mongolian order (patronymic, then given name). The
   * Bebras community lists them as "Itgel Miyejav".
   */
  person: string;
  email?: string;
  phone?: string;
  address?: string;
} = {
  organizerMn: "«Сорил» тестийн төв",
  organizerEn: "Mongolian “SORIL” Testing Center",
  person: "Миежавын Итгэл",
};

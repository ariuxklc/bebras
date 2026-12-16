import { cacheLife } from "next/cache";
import { Suspense } from "react";

import { DeadlineBanner } from "@/components/registration/deadline-banner";
import { PhoneBar } from "@/components/registration/phone-bar";
import { registrationStatus } from "@/config/registration";

/*
 * Both read the route, which can suspend on unknown params, and today's status.
 * They are on every page, so the status is cached for an hour: the visitor's
 * browser corrects it at once if a date has passed since.
 */

/** The strip above the menu, on every page except the example tasks. */
export function SiteBanner() {
  return (
    <Suspense>
      <CurrentBanner />
    </Suspense>
  );
}

async function CurrentBanner() {
  "use cache";
  cacheLife("hours");
  return <DeadlineBanner built={registrationStatus()} />;
}

/** The button fixed to the bottom of a phone's screen. */
export function SitePhoneBar() {
  return (
    <Suspense>
      <CurrentPhoneBar />
    </Suspense>
  );
}

async function CurrentPhoneBar() {
  "use cache";
  cacheLife("hours");
  return <PhoneBar built={registrationStatus()} />;
}

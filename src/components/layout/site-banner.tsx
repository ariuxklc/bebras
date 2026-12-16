import { cacheLife } from "next/cache";
import { Suspense } from "react";

import { DeadlineBanner } from "@/components/registration/deadline-banner";
import { registrationStatus } from "@/config/registration";

/** The strip above the menu, on every page except the example tasks. */
export function SiteBanner() {
  return (
    // The banner reads the route, which can suspend on unknown params.
    <Suspense>
      <CurrentBanner />
    </Suspense>
  );
}

/**
 * Cached for an hour, as it is on every page: the visitor's browser corrects
 * the stage at once if a date has passed since.
 */
async function CurrentBanner() {
  "use cache";
  cacheLife("hours");
  return <DeadlineBanner built={registrationStatus()} />;
}

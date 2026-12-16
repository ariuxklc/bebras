import { useSyncExternalStore } from "react";

import {
  minutesLeft,
  registrationStatus,
  type RegistrationStatus,
} from "@/config/registration";

/**
 * Check the time every ten seconds, so the last minute before closing is right,
 * and when the tab comes back into view. Nothing renders unless it changed.
 */
function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 10_000);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    clearInterval(timer);
    document.removeEventListener("visibilitychange", onChange);
  };
}

/**
 * Where today falls in the schedule, worked out in the visitor's browser.
 * `built` is the status in the server's HTML, which may be an hour old.
 */
export function useRegistrationStatus(built: RegistrationStatus) {
  return useSyncExternalStore(
    subscribe,
    () => registrationStatus(),
    () => built,
  );
}

/**
 * Minutes until registration closes, for the counter. Undefined in the
 * server's HTML, which cannot know when it will be read, and outside
 * registration.
 */
export function useMinutesLeft() {
  return useSyncExternalStore(
    subscribe,
    () => minutesLeft(),
    () => undefined,
  );
}

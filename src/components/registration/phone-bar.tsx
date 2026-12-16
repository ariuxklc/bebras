"use client";

import { buttonVariants } from "@/components/ui/button";
import { directLink, type RegistrationStatus } from "@/config/registration";

import { useOnTaskPage } from "./use-on-task-page";
import { useRegistrationStatus } from "./use-registration-status";

/**
 * On phones, the button that matters now stays at the bottom of the screen:
 * register while registration is open, enter the contest on its days. It is
 * the last thing in the page, so at the end it rests below the footer and
 * covers nothing.
 */
export function PhoneBar({ built }: { built: RegistrationStatus }) {
  const link = directLink(useRegistrationStatus(built));
  const onTaskPage = useOnTaskPage();
  if (!link || onTaskPage) return null;
  return (
    <div className="sticky bottom-0 z-20 border-t border-line bg-paper px-5 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] sm:hidden">
      <a
        href={link.href}
        className={buttonVariants({ variant: "accent", className: "w-full" })}
      >
        {link.label}
      </a>
    </div>
  );
}

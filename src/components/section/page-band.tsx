import type { ReactNode } from "react";

import { Container } from "@/components/ui/container";
import { ageGroups } from "@/content/groups";
import { cn } from "@/lib/utils";

/**
 * Page title on the same pale sky as the home page, with a one-sentence lead.
 * A thin stripe of the six grade colours closes the band.
 */
export function PageBand({
  title,
  lead,
  above,
  children,
  className,
}: {
  title: ReactNode;
  lead?: ReactNode;
  /** Small content above the title, such as a breadcrumb. */
  above?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("bg-sky-pale", className)}>
      <Container className="py-10 sm:py-14">
        {above}
        <h1 className="max-w-[24ch] text-[clamp(2rem,4.4vw,2.75rem)] font-semibold tracking-tight">
          {title}
        </h1>
        {lead && (
          <p className="mt-4 max-w-[56ch] text-xl leading-relaxed text-ink-soft">
            {lead}
          </p>
        )}
        {children}
      </Container>
      <GradeStripe />
    </div>
  );
}

/** Six equal segments in the grade colours, youngest to oldest. */
export function GradeStripe({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("flex h-1.5", className)}>
      {ageGroups.map((g) => (
        <span key={g.id} className={cn("flex-1", g.tone)} />
      ))}
    </div>
  );
}

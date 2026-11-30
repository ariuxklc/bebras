import { type AgeGroup, gradeLabel } from "@/content/groups";
import { cn } from "@/lib/utils";

/** The grade, always written out, on its grade colour. */
export function GradeChip({
  group,
  showName = false,
  className,
}: {
  group: AgeGroup;
  showName?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span
        className={cn(
          "inline-flex min-h-7 items-center rounded-full px-3 font-display text-[0.875rem] font-semibold whitespace-nowrap",
          group.tone,
        )}
      >
        {gradeLabel(group)}
      </span>
      {showName && (
        <span className="font-display text-[0.875rem] text-ink-soft">
          {group.name}
        </span>
      )}
    </span>
  );
}

/** A quiet tag for difficulty and topics. */
export function Tag({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex min-h-7 items-center rounded-full bg-mist px-3 font-display text-[0.875rem] font-medium whitespace-nowrap text-ink-soft",
        className,
      )}
    >
      {children}
    </span>
  );
}

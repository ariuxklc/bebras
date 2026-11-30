import type { Country } from "@/content/countries";
import { formatNumber } from "@/content/history";
import { cn } from "@/lib/utils";

/** Countries in columns; names link to the national Bebras site if known. */
export function CountryList({
  countries,
  highlight,
}: {
  countries: Country[];
  /** English name of a country to emphasize (Mongolia). */
  highlight?: string;
}) {
  return (
    <ul className="columns-2 gap-x-8 sm:columns-3">
      {countries.map((c) => {
        const isHighlight = c.en === highlight;
        return (
          <li
            key={c.en}
            className={cn(
              "mb-2 break-inside-avoid leading-snug",
              isHighlight && "font-bold",
            )}
          >
            {c.url ? (
              <a
                href={c.url}
                className="text-ink underline decoration-line decoration-2 underline-offset-4 hover:text-sky hover:decoration-beaver"
              >
                {c.name}
              </a>
            ) : (
              <span>{c.name}</span>
            )}
            {isHighlight && (
              <span className="ml-2 rounded-full bg-gold px-2 py-0.5 font-display text-sm font-semibold">
                Бид
              </span>
            )}
            {c.participants && (
              <span className="block text-sm text-ink-soft tabular-nums">
                {formatNumber(c.participants)} сурагч
                {c.season === "2024–2025" ? " (2024–2025)" : ""}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

import { Disclosure } from "@/components/ui/disclosure";
import { formatNumber, seasonStats } from "@/content/history";
import { cn } from "@/lib/utils";

const MAX = 4_500_000;
const TICKS = [1_000_000, 2_000_000, 3_000_000, 4_000_000];

/**
 * Participants per season, one series, one colour. Bars are thin with a 2px
 * gap; only the first and last bars are labelled, every bar has a hover and
 * focus tooltip, and the exact numbers are in a table below.
 */
export function ParticipantsChart() {
  const first = seasonStats[0];
  const last = seasonStats[seasonStats.length - 1];

  return (
    <figure className="max-w-[44rem]">
      <figcaption className="font-display text-lg font-semibold">
        Оролцогч сурагчдын тоо, жилээр
      </figcaption>

      {/* The table below is the accessible version of this chart. */}
      <div
        aria-hidden
        className="mt-4 grid grid-cols-[3.25rem_minmax(0,1fr)] gap-x-2"
      >
        {/* y axis labels */}
        <div className="relative h-60">
          {TICKS.map((t) => (
            <span
              key={t}
              className="absolute right-0 -translate-y-1/2 text-sm text-ink-soft"
              style={{ bottom: `${(t / MAX) * 100}%` }}
            >
              {t / 1_000_000} сая
            </span>
          ))}
        </div>

        <div className="relative h-60 border-b border-ink/40">
          {TICKS.map((t) => (
            <div
              key={t}
              aria-hidden
              className="absolute inset-x-0 border-t border-line"
              style={{ bottom: `${(t / MAX) * 100}%` }}
            />
          ))}

          <ol className="relative flex h-full items-end gap-[2px]">
            {seasonStats.map((s, i) => {
              const label = `${s.year}: ${formatNumber(s.participants)}${s.approx ? " гаруй" : ""} сурагч, ${s.countries} орон`;
              // Labels and tooltips open toward the middle so they stay inside.
              const rightHalf = i >= seasonStats.length / 2;
              return (
                <li
                  key={s.year}
                  className="group relative flex h-full flex-1 items-end justify-center"
                >
                  <span
                    className="block w-full max-w-7 rounded-t bg-grade-5 group-hover:bg-sky"
                    style={{ height: `${(s.participants / MAX) * 100}%` }}
                  />
                  {(s === first || s === last) && (
                    <span
                      className={cn(
                        "pointer-events-none absolute text-sm font-bold whitespace-nowrap",
                        s === last ? "right-0" : "left-0 hidden sm:block",
                      )}
                      style={{
                        bottom: `calc(${(s.participants / MAX) * 100}% + 4px)`,
                      }}
                    >
                      {s === last ? "4,28 сая" : "372 мянга"}
                    </span>
                  )}
                  <span
                    className={cn(
                      "pointer-events-none absolute bottom-full z-10 mb-2 hidden w-max max-w-[14rem] rounded-lg bg-ink px-3 py-2 text-sm text-paper group-hover:block",
                      rightHalf ? "right-0" : "left-0",
                    )}
                  >
                    {label}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        <div />
        <ol className="mt-1 flex gap-[2px] text-xs text-ink-soft sm:text-sm">
          {seasonStats.map((s, i) => (
            <li key={s.year} className="flex-1 text-center">
              {i % 2 === 0 ? `'${String(s.year).slice(2)}` : ""}
            </li>
          ))}
        </ol>
      </div>

      <p className="mt-3 text-base text-ink-soft">
        Он бүр тухайн жилийн 11-р сард эхэлсэн улирлыг заана. 2015 оноос хойшхи
        тоо «гаруй» гэсэн утгатай. Эх сурвалж: bebras.org/statistics.
      </p>

      <Disclosure summary="Хүснэгтээр харах" tone="plain" className="mt-4">
        <table className="w-full text-base">
          <thead>
            <tr className="text-left text-ink-soft">
              <th scope="col" className="py-2 pr-4 font-display font-semibold">
                Он
              </th>
              <th scope="col" className="py-2 pr-4 font-display font-semibold">
                Сурагч
              </th>
              <th scope="col" className="py-2 font-display font-semibold">
                Орон
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {seasonStats.map((s) => (
              <tr key={s.year}>
                <td className="py-2 pr-4">{s.year}</td>
                <td className="py-2 pr-4 tabular-nums">
                  {formatNumber(s.participants)}
                  {s.approx ? " гаруй" : ""}
                </td>
                <td className="py-2 tabular-nums">{s.countries}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Disclosure>
    </figure>
  );
}

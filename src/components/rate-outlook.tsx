import { formatWhen } from "@/lib/format";
import { POLICY_RULES, type ImpactSide, type PolicyOutlook } from "@/lib/funds/policy";
import { cn } from "@/lib/utils";

export function RateOutlook({ outlook }: { outlook: PolicyOutlook }) {
  const emphasized = outlook.skew === "cut" ? "cut" : "hike";
  return (
    <div className="flex flex-col gap-4">
      <section className="rounded-xl border border-line bg-surface p-4 md:p-6">
        <p className="text-xs font-medium tracking-wide text-accent">SBP policy rate</p>
        <h2 className="mt-2 font-display text-3xl text-fg">{outlook.headline}</h2>
        <p className="mt-3 max-w-3xl text-sm text-muted">{outlook.detail}</p>
        <p className="mt-3 max-w-3xl text-sm text-fg">{outlook.sleeveLine}</p>
        <p className="mt-4 text-sm tabular-nums text-muted">
          Score {outlook.score > 0 ? `+${outlook.score}` : outlook.score}. A hike needs +3. A cut needs −3. Anything between is a hold.
        </p>
      </section>

      <section className="rounded-xl border border-line bg-surface p-4">
        <h3 className="text-sm font-medium text-fg">What went into the score</h3>
        <ul className="mt-3 divide-y divide-line">
          {outlook.factors.map((factor) => (
            <li key={factor.label} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
              <div className="min-w-0">
                <p className="text-sm font-medium text-fg">{factor.label}</p>
                <p className="text-sm text-muted tabular-nums">{factor.reading}</p>
                <p className="text-xs text-subtle">{factor.note}</p>
              </div>
              <p className="shrink-0 text-sm font-medium tabular-nums text-fg">
                {factor.points > 0 ? `+${factor.points}` : factor.points} · {pointWord(factor.points)}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ImpactCard
          title="If rates increase"
          kicker={emphasized === "hike" ? "Closer to this path" : "If the call flips"}
          active={emphasized === "hike"}
          rows={outlook.ifHike}
        />
        <ImpactCard
          title="If rates are cut"
          kicker={emphasized === "cut" ? "Closer to this path" : "If the call flips"}
          active={emphasized === "cut"}
          rows={outlook.ifCut}
        />
      </div>

      <details className="rounded-xl border border-line bg-surface p-4">
        <summary className="cursor-pointer text-sm font-medium text-fg">How the score is calculated</summary>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">
          {POLICY_RULES.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </details>
    </div>
  );
}

function ImpactCard({
  title,
  kicker,
  active,
  rows,
}: {
  title: string;
  kicker: string;
  active: boolean;
  rows: PolicyOutlook["ifHike"];
}) {
  return (
    <section className={cn("rounded-xl border bg-surface p-4", active ? "border-accent" : "border-line")}>
      <p className="text-xs font-medium tracking-wide text-accent">{kicker}</p>
      <h3 className="mt-1 font-display text-2xl text-fg">{title}</h3>
      <ul className="mt-3 divide-y divide-line">
        {rows.map((row) => (
          <li key={row.sleeve} className="py-3">
            <div className="flex items-start justify-between gap-3">
              <p className="text-sm font-medium text-fg">{row.sleeve}</p>
              <ImpactTag impact={row.impact} />
            </div>
            <p className="mt-1 text-sm text-muted">{row.why}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ImpactTag({ impact }: { impact: ImpactSide }) {
  const label = impact === "benefit" ? "Benefits" : impact === "decline" ? "Declines" : "Mixed";
  return (
    <span
      className={cn(
        "shrink-0 rounded-full px-2 py-1 text-xs font-medium",
        impact === "benefit" && "bg-keep-bg text-up",
        impact === "decline" && "bg-move-bg text-down",
        impact === "mixed" && "bg-watch-bg text-watch",
      )}
    >
      {label}
    </span>
  );
}

export function policyContextLine(outlook: PolicyOutlook, meeting: string): string {
  return `Next listed MPC date ${formatWhen(meeting)}. ${outlook.sleeveLine}`;
}

function pointWord(points: number): string {
  if (points > 0) return "toward a hike";
  if (points < 0) return "toward a cut";
  return "neutral";
}

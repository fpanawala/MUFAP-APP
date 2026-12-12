import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  ArrowLeftRight,
  Gauge,
  Landmark,
  LayoutGrid,
  Moon,
  Plus,
  RefreshCw,
  Search,
  Sun,
  Wallet,
  X,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { AdSlot } from "@/components/ad-slot";
import { developer } from "@/lib/site";
import { RateOutlook } from "@/components/rate-outlook";
import { refreshMarketFn } from "@/lib/funds/api";
import { assessPolicy, MACRO_FALLBACK } from "@/lib/funds/policy";
import {
  ADVICE_RULES,
  BUCKETS,
  PERIODS,
  SIGNAL_RULES,
  bucketOf,
  isSuspect,
  isYieldBucket,
  matchesUniverse,
  metricLabel,
  primaryReturn,
  afterSaleLoad,
  rankFunds,
  recommend,
  riskOf,
  saleLoad,
  scoreSignals,
  screenGroup,
  shortAmc,
  topAlternatives,
} from "@/lib/funds/logic";
import type { Fund, Lens, MarketPayload, Period, SignalId, SignalResult, Universe } from "@/lib/funds/types";
import { formatNav, formatPkr, formatPct, formatPlainPct, formatWhen } from "@/lib/format";
import { useAppStore, type AutoRefresh } from "@/lib/app-store";
import { cn } from "@/lib/utils";

type ViewId = "rank" | "yield" | "rates" | "screen" | "compare" | "holdings";

const NAV: { id: ViewId; label: string; short: string; icon: typeof LayoutGrid }[] = [
  { id: "rank", label: "Rankings", short: "Rank", icon: LayoutGrid },
  { id: "yield", label: "Cash vs sovereign", short: "Yields", icon: Landmark },
  { id: "rates", label: "Rate outlook", short: "Rates", icon: Gauge },
  { id: "screen", label: "All funds", short: "Funds", icon: Search },
  { id: "compare", label: "Compare", short: "Compare", icon: ArrowLeftRight },
  { id: "holdings", label: "Holdings", short: "Mine", icon: Wallet },
];

const SIGNAL_LABEL: Record<SignalId, string> = {
  keep: "Keep",
  watch: "Watch",
  move: "Consider moving",
};

export function PakFundApp({ initial }: { initial: MarketPayload }) {
  const [data, setData] = useState(initial);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<ViewId>("rank");
  const [universe, setUniverse] = useState<Universe>("conventional");
  const [period, setPeriod] = useState<Period>("1m");
  const [lens, setLens] = useState<Lens>("return");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [groupFilter, setGroupFilter] = useState("all");
  const [amcFilter, setAmcFilter] = useState("all");
  const [riskFilter, setRiskFilter] = useState("all");
  const [minReturn, setMinReturn] = useState("");

  const hydrated = useAppStore((state) => state.hydrated);
  const theme = useAppStore((state) => state.theme);
  const auto = useAppStore((state) => state.auto);
  const setTheme = useAppStore((state) => state.setTheme);
  const setAuto = useAppStore((state) => state.setAuto);

  useEffect(() => {
    void Promise.resolve(useAppStore.persist.rehydrate()).then(() => {
      const next = useAppStore.getState().theme;
      document.documentElement.classList.toggle("dark", next === "dark");
      useAppStore.getState().setHydrated(true);
    });
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await refreshMarketFn());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed. The last figures are still on screen.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const mode = useAppStore.getState().auto;
    if (mode === "off") return;
    const age = Date.now() - new Date(data.fetchedAt).getTime();
    const limit = mode === "daily" ? 86_400_000 : 7 * 86_400_000;
    if (age > limit) void refresh();
  }, [hydrated, data.fetchedAt, refresh]);

  const signals = useMemo(() => scoreSignals(data.funds, data.asOf), [data.funds, data.asOf]);
  const advice = useMemo(() => recommend(data.funds, universe, data.asOf), [data.funds, universe, data.asOf]);
  const outlook = useMemo(() => assessPolicy(data.macro ?? MACRO_FALLBACK), [data.macro]);
  const selected = data.funds.find((fund) => fund.id === selectedId) ?? null;

  useEffect(() => {
    if (!selectedId) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedId(null);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedId]);

  function addCompare(fundId: string) {
    setCompareIds((current) => {
      if (current.includes(fundId)) return current;
      if (current.length >= 3) return current;
      return [...current, fundId];
    });
    setView("compare");
  }

  const universeLabel = universe === "islamic" ? "Islamic" : "Conventional";

  return (
    <div className="min-h-screen overflow-x-clip pb-24 md:pb-10">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex w-full min-w-0 max-w-6xl flex-col gap-4 px-4 py-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-display text-3xl leading-none text-fg">PakFund</p>
              <p className="mt-1 text-sm text-muted">Screener · open-end funds from MUFAP</p>
              <p className="mt-2 text-xs text-subtle tabular-nums">
                Data as of {formatWhen(data.asOf)} · checked {formatWhen(data.fetchedAt, true)}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => void refresh()}
                disabled={loading}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-4 text-sm font-semibold text-accent-fg transition-opacity duration-150 disabled:opacity-60"
              >
                <RefreshCw className={cn("size-4", loading && "animate-spin")} aria-hidden="true" />
                {loading ? "Updating" : "Update data"}
              </button>
              <button
                type="button"
                aria-label={theme === "dark" ? "Switch to light" : "Switch to dark"}
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface text-fg"
              >
                {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
              </button>
            </div>
          </div>

          <form
            className="flex gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              setView("screen");
            }}
          >
            <label className="relative min-w-0 flex-1">
              <span className="sr-only">Search funds</span>
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-subtle" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search a fund or AMC"
                className="h-11 w-full rounded-sm border border-line bg-bg pr-3 pl-9 text-sm text-fg placeholder:text-subtle"
              />
            </label>
            <button
              type="submit"
              className="hidden h-11 rounded-sm border border-line bg-surface px-4 text-sm font-medium text-fg sm:inline-flex"
            >
              Search
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-2 text-xs text-muted">
              Auto refresh
              <select
                value={auto}
                onChange={(event) => setAuto(event.target.value as AutoRefresh)}
                className="h-11 rounded-sm border border-line bg-surface px-2 text-sm text-fg"
              >
                <option value="off">Off</option>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
              </select>
            </label>
            <p className="text-xs text-subtle">
              {data.source === "live"
                ? "Pulled from the daily MUFAP dataset."
                : data.source === "cache"
                  ? "Served from a few-hour cache. Update forces a fresh pull."
                  : "Saved snapshot is on screen."}
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full min-w-0 max-w-6xl flex-col gap-4 px-4 py-4">
        {(error || data.warning) && (
          <div className="rounded-xl border border-line bg-move-bg px-4 py-3 text-sm text-fg" role="status">
            {error ?? data.warning}
          </div>
        )}

        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <nav className="hidden gap-1 md:flex" aria-label="Sections">
            {NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-current={view === item.id ? "page" : undefined}
                onClick={() => setView(item.id)}
                className={cn(
                  "min-h-11 rounded-full px-3 text-sm font-medium",
                  view === item.id ? "bg-accent text-accent-fg" : "text-muted",
                )}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <Segmented
            value={universe}
            onChange={setUniverse}
            options={[
              { id: "conventional" as const, label: "Conventional" },
              { id: "islamic" as const, label: "Islamic" },
            ]}
          />
        </div>

        {(view === "rank" || view === "screen") && (
          <div className="flex flex-col gap-3">
            <div className="flex min-w-0 gap-2 overflow-x-auto">
              {PERIODS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={period === item.id}
                  onClick={() => setPeriod(item.id)}
                  className={cn(
                    "h-11 shrink-0 rounded-full px-4 text-sm font-medium",
                    period === item.id ? "bg-fg text-bg" : "bg-surface text-muted",
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <Segmented
              value={lens}
              onChange={setLens}
              options={[
                { id: "return" as const, label: "Return" },
                { id: "fee" as const, label: "After fees" },
                { id: "consistency" as const, label: "Consistency" },
              ]}
            />
            <p className="text-xs text-subtle">
              Money market, income, sovereign and fixed-rate figures are annualized, the way MUFAP quotes them.
              Equity and allocation figures are cumulative total return with payouts reinvested.
            </p>
          </div>
        )}

        {view === "rank" && (
          <Rankings
            funds={data.funds}
            universe={universe}
            period={period}
            lens={lens}
            asOf={data.asOf}
            signals={signals}
            adviceHeadline={advice.headline}
            policyHeadline={outlook.headline}
            onOpen={setSelectedId}
            onYield={() => setView("yield")}
            onRates={() => setView("rates")}
          />
        )}
        {view === "yield" && (
          <YieldPanel
            funds={data.funds}
            universe={universe}
            asOf={data.asOf}
            advice={advice}
            signals={signals}
            onOpen={setSelectedId}
            policyLine={outlook.sleeveLine}
            onRates={() => setView("rates")}
          />
        )}
        {view === "rates" && (
          <div className="flex flex-col gap-4">
            <RateOutlook outlook={outlook} />
            <p className="text-xs text-subtle">
              Policy rate {data.macro?.policyRate.toFixed(2) ?? MACRO_FALLBACK.policyRate.toFixed(2)}% since the{" "}
              {formatWhen(data.macro?.lastDecisionDate ?? MACRO_FALLBACK.lastDecisionDate)} decision. CPI is the{" "}
              {data.macro?.cpiMonth ?? MACRO_FALLBACK.cpiMonth} print. Rupee{" "}
              {(data.macro ?? MACRO_FALLBACK).fxLive ? "refreshed" : "saved"} at{" "}
              {(data.macro ?? MACRO_FALLBACK).pkrPerUsd.toFixed(2)} per USD on{" "}
              {formatWhen((data.macro ?? MACRO_FALLBACK).fxAsOf)}. Next listed MPC date{" "}
              {formatWhen(data.macro?.nextMeeting ?? MACRO_FALLBACK.nextMeeting)}. Not an SBP forecast.
            </p>
          </div>
        )}
        {view === "screen" && (
          <FundScreen
            funds={data.funds}
            universe={universe}
            period={period}
            lens={lens}
            asOf={data.asOf}
            query={query}
            signals={signals}
            groupFilter={groupFilter}
            amcFilter={amcFilter}
            riskFilter={riskFilter}
            minReturn={minReturn}
            onGroup={setGroupFilter}
            onAmc={setAmcFilter}
            onRisk={setRiskFilter}
            onMin={setMinReturn}
            onOpen={setSelectedId}
            onSwitch={() => setUniverse(universe === "islamic" ? "conventional" : "islamic")}
          />
        )}
        {view === "compare" && (
          <CompareView
            funds={data.funds}
            ids={compareIds}
            signals={signals}
            asOf={data.asOf}
            onRemove={(id) => setCompareIds((current) => current.filter((item) => item !== id))}
            onAdd={addCompare}
          />
        )}
        {view === "holdings" && (
          <HoldingsView
            funds={data.funds}
            signals={signals}
            asOf={data.asOf}
            hydrated={hydrated}
            onOpen={setSelectedId}
          />
        )}

        <footer className="mt-4 border-t border-line pt-4 text-xs leading-relaxed text-subtle">
          <AdSlot />
          <p>
            Not investment advice. NAVs, offer prices, expense ratios and payout-adjusted returns follow MUFAP’s
            public tables. mufap.com.pk blocks automated reads, so Update pulls the same daily open dataset that
            mirrors those tables. Confirm a figure on{" "}
            <a className="text-accent underline-offset-2 hover:underline" href="https://www.mufap.com.pk/Industry/IndustryStatDaily?tab=1">
              MUFAP
            </a>{" "}
            before you act. {data.funds.length.toLocaleString("en-PK")} funds in this tape.
          </p>
          <nav className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm" aria-label="About this app">
            <Link to="/guide" className="text-accent">
              Guide
            </Link>
            <Link to="/about" className="text-accent">
              About
            </Link>
            <Link to="/privacy" className="text-accent">
              Privacy
            </Link>
            <Link to="/terms" className="text-accent">
              Terms
            </Link>
            <Link to="/contact" className="text-accent">
              Contact
            </Link>
          </nav>
          <p className="mt-3">
            Developed by{" "}
            <a className="text-accent" href={developer.linkedin} rel="noreferrer">
              {developer.name}
            </a>
            .
          </p>
        </footer>
      </div>

      <nav
        className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] md:hidden"
        aria-label="Sections"
      >
        <ul className="grid grid-cols-6">
          {NAV.map((item) => {
            const Icon = item.icon;
            const active = view === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setView(item.id)}
                  className={cn(
                    "flex min-h-14 w-full flex-col items-center justify-center gap-1 text-xs font-medium",
                    active ? "text-accent" : "text-muted",
                  )}
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {item.short}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {selected && (
        <FundDrawer
          fund={selected}
          signal={signals.get(selected.id)}
          asOf={data.asOf}
          funds={data.funds}
          signals={signals}
          compareFull={compareIds.length >= 3 && !compareIds.includes(selected.id)}
          onClose={() => setSelectedId(null)}
          onCompare={() => addCompare(selected.id)}
        />
      )}
      <p className="sr-only">{universeLabel}</p>
    </div>
  );
}

function Segmented<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (value: T) => void;
  options: { id: T; label: string }[];
}) {
  return (
    <div className="inline-flex max-w-full rounded-full bg-surface-2 p-1">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={value === option.id}
          onClick={() => onChange(option.id)}
          className={cn(
            "min-h-11 rounded-full px-3 text-sm font-medium",
            value === option.id ? "bg-surface text-fg" : "text-muted",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

function SignalPill({ signal }: { signal: SignalId }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full px-2 py-1 text-xs font-medium",
        signal === "keep" && "bg-keep-bg text-up",
        signal === "watch" && "bg-watch-bg text-watch",
        signal === "move" && "bg-move-bg text-down",
      )}
    >
      {SIGNAL_LABEL[signal]}
    </span>
  );
}

function Rankings({
  funds,
  universe,
  period,
  lens,
  asOf,
  signals,
  adviceHeadline,
  policyHeadline,
  onOpen,
  onYield,
  onRates,
}: {
  funds: Fund[];
  universe: Universe;
  period: Period;
  lens: Lens;
  asOf: string | null;
  signals: Map<string, SignalResult>;
  adviceHeadline: string;
  policyHeadline: string;
  onOpen: (id: string) => void;
  onYield: () => void;
  onRates: () => void;
}) {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <button
          type="button"
          onClick={onYield}
          className="rounded-xl border border-line bg-surface p-4 text-left"
        >
          <p className="text-xs font-medium tracking-wide text-accent">Cash vs sovereign</p>
          <p className="mt-1 font-display text-2xl text-fg">{adviceHeadline}</p>
          <p className="mt-1 text-sm text-muted">Open the yield panel for the medians and the rules behind this call.</p>
        </button>
        <button
          type="button"
          onClick={onRates}
          className="rounded-xl border border-line bg-surface p-4 text-left"
        >
          <p className="text-xs font-medium tracking-wide text-accent">SBP policy rate</p>
          <p className="mt-1 font-display text-2xl text-fg">{policyHeadline}</p>
          <p className="mt-1 text-sm text-muted">
            Scored from inflation, the real rate, and the rupee. Open it for which sleeves benefit or decline.
          </p>
        </button>
      </div>
      <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-2">
        {BUCKETS.map((bucket) => {
          const ranked = rankFunds(funds, bucket.id, universe, period, lens, asOf);
          const top = ranked.slice(0, 5);
          const mid = medianOf(ranked.map((row) => row.metric));
          return (
            <article key={bucket.id} className="min-w-0 rounded-xl border border-line bg-surface p-4">
              <header className="mb-3 flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-2xl text-fg">{bucket.label}</h2>
                  <p className="text-sm text-muted">
                    {bucket.hint}
                    {mid != null && (
                      <span className="tabular-nums">
                        {" "}
                        · median {lens === "consistency" ? `${Math.round(mid)}%` : formatPct(mid)}
                      </span>
                    )}
                  </p>
                </div>
                <p className="text-xs text-subtle tabular-nums">{ranked.length} ranked</p>
              </header>
              {top.length === 0 ? (
                <p className="text-sm text-muted">No clean print for this period.</p>
              ) : (
                <ol className="divide-y divide-line">
                  {top.map((row, index) => {
                    const signal = signals.get(row.fund.id)?.signal ?? "watch";
                    return (
                      <li key={row.fund.id}>
                        <button
                          type="button"
                          onClick={() => onOpen(row.fund.id)}
                          className="flex w-full min-w-0 items-center gap-3 py-2 text-left"
                        >
                          <span className="w-5 text-sm text-subtle tabular-nums">{index + 1}</span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-medium text-fg">{row.fund.name}</span>
                            <span className="block truncate text-xs text-muted">{shortAmc(row.fund.amc)}</span>
                          </span>
                          <span className="text-right">
                            <span
                              className={cn(
                                "block text-sm font-medium tabular-nums",
                                row.metric < 0 ? "text-down" : "text-up",
                              )}
                            >
                              {lens === "consistency" ? `${Math.round(row.metric)}%` : formatPct(row.metric)}
                            </span>
                            <span className="block text-xs text-subtle">{metricLabel(bucket.id, lens)}</span>
                          </span>
                          <SignalPill signal={signal} />
                        </button>
                      </li>
                    );
                  })}
                </ol>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

function YieldPanel({
  funds,
  universe,
  asOf,
  advice,
  signals,
  onOpen,
  policyLine,
  onRates,
}: {
  funds: Fund[];
  universe: Universe;
  asOf: string | null;
  advice: ReturnType<typeof recommend>;
  signals: Map<string, SignalResult>;
  onOpen: (id: string) => void;
  policyLine: string;
  onRates: () => void;
}) {
  const maxBar = Math.max(advice.cash.ann1m ?? 0, advice.sovereign.ann1m ?? 0, 1);
  const cashTop = rankFunds(funds, "cash", universe, "1m", "return", asOf).slice(0, 3);
  const sovTop = rankFunds(funds, "sovereign", universe, "1m", "return", asOf).slice(0, 3);
  return (
    <div className="flex flex-col gap-4">
      <section className="rounded-xl border border-line bg-surface p-4 md:p-6">
        <p className="text-xs font-medium tracking-wide text-accent">
          {universe === "islamic" ? "Islamic sleeve" : "Conventional sleeve"}
        </p>
        <h2 className="mt-2 font-display text-3xl text-fg">{advice.headline}</h2>
        <p className="mt-3 max-w-3xl text-sm text-muted">{advice.detail}</p>
        <button type="button" onClick={onRates} className="mt-3 max-w-3xl text-left text-sm text-fg">
          {policyLine} <span className="text-accent">See the rate score.</span>
        </button>
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <YieldMeter label="Cash, 1-month annualized" value={advice.cash.ann1m} max={maxBar} />
          <YieldMeter label="Sovereign, 1-month annualized" value={advice.sovereign.ann1m} max={maxBar} />
        </div>
        <dl className="mt-5 grid grid-cols-2 gap-3">
          <Stat label="Cash 3M ann." value={formatPct(advice.cash.ann3m)} />
          <Stat label="Sovereign 3M ann." value={formatPct(advice.sovereign.ann3m)} />
          <Stat label="Cash 1Y total" value={formatPct(advice.cash.y1)} />
          <Stat label="Sovereign 1Y total" value={formatPct(advice.sovereign.y1)} />
          <Stat label="Cash median TER" value={formatPlainPct(advice.cash.ter)} />
          <Stat label="Sovereign median TER" value={formatPlainPct(advice.sovereign.ter)} />
        </dl>
        <ul className="mt-4 space-y-1 text-sm text-muted">
          {advice.because.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>

      <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-2">
        <LeaderList title="Higher cash prints, latest month" rows={cashTop} signals={signals} onOpen={onOpen} />
        <LeaderList title="Higher sovereign prints, latest month" rows={sovTop} signals={signals} onOpen={onOpen} />
      </div>

      <details className="rounded-xl border border-line bg-surface p-4">
        <summary className="cursor-pointer text-sm font-medium text-fg">How this call is made</summary>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">
          {ADVICE_RULES.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </details>
      <p className="text-xs text-subtle">
        Universe counts: {advice.cash.count} cash funds, {advice.sovereign.count} sovereign funds. Figures use
        medians through {formatWhen(asOf)}.
      </p>
    </div>
  );
}

function FundScreen(props: {
  funds: Fund[];
  universe: Universe;
  period: Period;
  lens: Lens;
  asOf: string | null;
  query: string;
  signals: Map<string, SignalResult>;
  groupFilter: string;
  amcFilter: string;
  riskFilter: string;
  minReturn: string;
  onGroup: (value: string) => void;
  onAmc: (value: string) => void;
  onRisk: (value: string) => void;
  onMin: (value: string) => void;
  onOpen: (id: string) => void;
  onSwitch: () => void;
}) {
  const groups = ["all", ...BUCKETS.map((bucket) => bucket.label), "Pension", "ETF", "Other"];
  const amcs = useMemo(() => {
    const names = new Set<string>();
    for (const fund of props.funds) {
      if (matchesUniverse(fund, props.universe)) names.add(fund.amc);
    }
    return [...names].sort((a, b) => shortAmc(a).localeCompare(shortAmc(b)));
  }, [props.funds, props.universe]);

  const q = props.query.trim().toLowerCase();
  const min = props.minReturn.trim() === "" ? null : Number(props.minReturn);
  const rows = props.funds
    .filter((fund) => matchesUniverse(fund, props.universe))
    .filter((fund) => {
      if (!q) return true;
      return (
        fund.name.toLowerCase().includes(q) ||
        fund.amc.toLowerCase().includes(q) ||
        shortAmc(fund.amc).toLowerCase().includes(q)
      );
    })
    .filter((fund) => props.groupFilter === "all" || screenGroup(fund) === props.groupFilter)
    .filter((fund) => props.amcFilter === "all" || fund.amc === props.amcFilter)
    .filter((fund) => props.riskFilter === "all" || riskOf(bucketOf(fund)).label === props.riskFilter)
    .map((fund) => {
      const metric =
        props.lens === "consistency"
          ? (props.signals.get(fund.id)?.score ?? null)
          : primaryReturn(fund, props.period, props.asOf);
      return { fund, metric };
    })
    .filter((row) => min == null || Number.isNaN(min) || (row.metric != null && row.metric >= min))
    .sort((a, b) => (b.metric ?? -999) - (a.metric ?? -999) || a.fund.name.localeCompare(b.fund.name));

  const otherHits =
    q.length === 0
      ? 0
      : props.funds.filter(
          (fund) =>
            !matchesUniverse(fund, props.universe) &&
            (fund.name.toLowerCase().includes(q) || fund.amc.toLowerCase().includes(q)),
        ).length;

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        <Select label="Category" value={props.groupFilter} onChange={props.onGroup}>
          {groups.map((group) => (
            <option key={group} value={group}>
              {group === "all" ? "All categories" : group}
            </option>
          ))}
        </Select>
        <Select label="AMC" value={props.amcFilter} onChange={props.onAmc}>
          <option value="all">All AMCs</option>
          {amcs.map((amc) => (
            <option key={amc} value={amc}>
              {shortAmc(amc)}
            </option>
          ))}
        </Select>
        <Select label="Risk" value={props.riskFilter} onChange={props.onRisk}>
          {["all", "Low", "Low–Moderate", "Moderate", "Moderate–High", "High", "Varies"].map((risk) => (
            <option key={risk} value={risk}>
              {risk === "all" ? "Any risk" : risk}
            </option>
          ))}
        </Select>
        <label className="flex flex-col gap-1 text-xs text-muted">
          Min. return
          <input
            inputMode="decimal"
            value={props.minReturn}
            onChange={(event) => props.onMin(event.target.value)}
            placeholder={props.lens === "consistency" ? "Score" : "Percent"}
            className="h-11 rounded-sm border border-line bg-surface px-3 text-sm text-fg"
          />
        </label>
      </div>
      <p className="text-sm text-muted tabular-nums">{rows.length} funds</p>
      {rows.length === 0 && otherHits > 0 && (
        <button type="button" onClick={props.onSwitch} className="text-left text-sm text-accent">
          Nothing in this universe. {otherHits} matches on the other side — switch.
        </button>
      )}
      <div className="hidden overflow-x-auto rounded-xl border border-line bg-surface md:block">
        <table className="w-full text-left text-sm">
          <thead className="text-xs text-subtle">
            <tr className="border-b border-line">
              {["Fund", "NAV", "Offer", "YTD", "1Y", "TER", "Signal"].map((heading) => (
                <th key={heading} className="px-3 py-3 font-medium">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.slice(0, 80).map(({ fund }) => (
              <tr key={fund.id} className="border-b border-line last:border-0">
                <td className="px-3 py-2">
                  <button type="button" onClick={() => props.onOpen(fund.id)} className="text-left">
                    <span className="block font-medium text-fg">{fund.name}</span>
                    <span className="text-xs text-muted">
                      {shortAmc(fund.amc)} · {screenGroup(fund)}
                    </span>
                  </button>
                </td>
                <td className="px-3 py-2 tabular-nums">{formatNav(fund.nav)}</td>
                <td className="px-3 py-2 tabular-nums">{formatNav(fund.offer)}</td>
                <td className="px-3 py-2 tabular-nums">{formatPct(shownReturn(fund, "ytd", props.asOf))}</td>
                <td className="px-3 py-2 tabular-nums">{formatPct(shownReturn(fund, "1y", props.asOf))}</td>
                <td className="px-3 py-2 tabular-nums">{formatPlainPct(fund.ter)}</td>
                <td className="px-3 py-2">
                  <SignalPill signal={props.signals.get(fund.id)?.signal ?? "watch"} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="grid grid-cols-1 gap-3 md:hidden">
        {rows.slice(0, 40).map(({ fund }) => (
          <button
            key={fund.id}
            type="button"
            onClick={() => props.onOpen(fund.id)}
            className="rounded-xl border border-line bg-surface p-4 text-left"
          >
            <span className="flex items-start justify-between gap-2">
              <span>
                <span className="block font-medium text-fg">{fund.name}</span>
                <span className="text-xs text-muted">
                  {shortAmc(fund.amc)} · {screenGroup(fund)} · {riskOf(bucketOf(fund)).label}
                </span>
              </span>
              <SignalPill signal={props.signals.get(fund.id)?.signal ?? "watch"} />
            </span>
            <span className="mt-3 grid grid-cols-3 gap-2 text-sm">
              <Mini label="NAV" value={formatNav(fund.nav)} />
              <Mini label="Offer" value={formatNav(fund.offer)} />
              <Mini label="TER" value={formatPlainPct(fund.ter)} />
              <Mini label="YTD" value={formatPct(shownReturn(fund, "ytd", props.asOf))} />
              <Mini label="1Y" value={formatPct(shownReturn(fund, "1y", props.asOf))} />
              <Mini label={props.period.toUpperCase()} value={formatPct(shownReturn(fund, props.period, props.asOf))} />
            </span>
          </button>
        ))}
      </div>
      {rows.length > 80 && <p className="text-xs text-subtle">Showing the first 80. Narrow the filters to see the rest.</p>}
    </div>
  );
}

function CompareView({
  funds,
  ids,
  signals,
  asOf,
  onRemove,
  onAdd,
}: {
  funds: Fund[];
  ids: string[];
  signals: Map<string, SignalResult>;
  asOf: string | null;
  onRemove: (id: string) => void;
  onAdd: (id: string) => void;
}) {
  const chosen = ids.map((id) => funds.find((fund) => fund.id === id)).filter((fund): fund is Fund => Boolean(fund));
  const rows: { label: string; values: string[]; best?: number }[] = [
    { label: "Category", values: chosen.map((fund) => screenGroup(fund)) },
    { label: "Risk", values: chosen.map((fund) => riskOf(bucketOf(fund)).label) },
    { label: "NAV", values: chosen.map((fund) => formatNav(fund.nav)) },
    { label: "Offer", values: chosen.map((fund) => formatNav(fund.offer)) },
    { label: "Sale load", values: chosen.map((fund) => formatPlainPct(saleLoad(fund))) },
    { label: "Expense ratio", values: chosen.map((fund) => formatPlainPct(fund.ter)) },
    { label: "1M", values: chosen.map((fund) => formatPct(shownReturn(fund, "1m", asOf))) },
    { label: "3M", values: chosen.map((fund) => formatPct(shownReturn(fund, "3m", asOf))) },
    { label: "6M", values: chosen.map((fund) => formatPct(shownReturn(fund, "6m", asOf))) },
    { label: "YTD", values: chosen.map((fund) => formatPct(shownReturn(fund, "ytd", asOf))) },
    { label: "1Y", values: chosen.map((fund) => formatPct(shownReturn(fund, "1y", asOf))) },
    { label: "Signal", values: chosen.map((fund) => SIGNAL_LABEL[signals.get(fund.id)?.signal ?? "watch"]) },
  ];
  return (
    <div className="flex flex-col gap-4">
      <FundPicker
        funds={funds}
        exclude={ids}
        disabled={ids.length >= 3}
        placeholder={ids.length >= 3 ? "Three funds selected" : "Add a fund to compare"}
        onPick={(fund) => onAdd(fund.id)}
      />
      {chosen.length < 2 ? (
        <p className="rounded-xl border border-line bg-surface p-4 text-sm text-muted">
          Pick two or three funds. The columns line up NAV, offer price, fees and returns.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-line bg-surface">
          <table className="w-max min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line">
                <th className="px-3 py-3 text-xs font-medium text-subtle"> </th>
                {chosen.map((fund) => (
                  <th key={fund.id} className="px-3 py-3 font-medium text-fg">
                    <span className="block">{fund.name}</span>
                    <span className="block text-xs font-normal text-muted">{shortAmc(fund.amc)}</span>
                    <button type="button" onClick={() => onRemove(fund.id)} className="mt-1 text-xs text-accent">
                      Remove
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="border-b border-line last:border-0">
                  <th className="px-3 py-2 text-xs font-medium text-muted">{row.label}</th>
                  {row.values.map((value, index) => (
                    <td key={`${row.label}-${chosen[index]?.id}`} className="px-3 py-2 tabular-nums text-fg">
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function HoldingsView({
  funds,
  signals,
  asOf,
  hydrated,
  onOpen,
}: {
  funds: Fund[];
  signals: Map<string, SignalResult>;
  asOf: string | null;
  hydrated: boolean;
  onOpen: (id: string) => void;
}) {
  const holdings = useAppStore((state) => state.holdings);
  const addHolding = useAppStore((state) => state.addHolding);
  const removeHolding = useAppStore((state) => state.removeHolding);
  const [amount, setAmount] = useState("100000");
  const [note, setNote] = useState<string | null>(null);

  if (!hydrated) return <p className="text-sm text-muted">Loading saved holdings…</p>;

  const rows = holdings.map((holding) => ({
    holding,
    fund: funds.find((fund) => fund.id === holding.fundId) ?? null,
  }));
  const moveAmount = rows.reduce((sum, row) => {
    if (!row.fund) return sum;
    return signals.get(row.fund.id)?.signal === "move" ? sum + row.holding.amount : sum;
  }, 0);
  const moveCount = rows.filter((row) => row.fund && signals.get(row.fund.id)?.signal === "move").length;

  return (
    <div className="flex flex-col gap-4">
      <section className="rounded-xl border border-line bg-surface p-4">
        <h2 className="font-display text-2xl text-fg">Your holdings</h2>
        <p className="mt-1 text-sm text-muted">
          Saved on this device only. Each line is judged against its own category, not against a model portfolio.
        </p>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <div className="min-w-0 flex-1">
            <FundPicker
              funds={funds}
              exclude={[]}
              placeholder="Fund you already own"
              onPick={(fund) => {
                const value = Number(amount.replace(/,/g, ""));
                if (!Number.isFinite(value) || value <= 0) {
                  setNote("Enter an amount above zero.");
                  return;
                }
                addHolding(fund.id, value);
                setNote(`${fund.name} added.`);
              }}
            />
          </div>
          <label className="flex flex-col gap-1 text-xs text-muted">
            Amount (PKR)
            <input
              inputMode="decimal"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              className="h-11 w-full rounded-sm border border-line bg-bg px-3 text-sm text-fg sm:w-36"
            />
          </label>
        </div>
        {note && <p className="mt-2 text-sm text-muted">{note}</p>}
      </section>

      {rows.length > 0 && (
        <p className="text-sm text-fg">
          {moveCount === 0
            ? "Nothing is flagged as consider moving."
            : `${moveCount} holding${moveCount === 1 ? "" : "s"} flagged · ${formatPkr(moveAmount)} to review.`}
        </p>
      )}

      {rows.length === 0 ? (
        <p className="rounded-xl border border-line bg-surface p-4 text-sm text-muted">
          Add a fund and an approximate amount. You will get a keep, watch, or move read, plus peers that are
          currently rated keep.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {rows.map(({ holding, fund }) => {
            if (!fund) {
              return (
                <li key={holding.fundId} className="rounded-xl border border-line bg-surface p-4 text-sm">
                  This fund is no longer in the latest tape.
                  <button type="button" className="ml-3 text-accent" onClick={() => removeHolding(holding.fundId)}>
                    Remove
                  </button>
                </li>
              );
            }
            const signal = signals.get(fund.id);
            const alts = topAlternatives(funds, fund, signals, asOf);
            return (
              <li key={fund.id} className="rounded-xl border border-line bg-surface p-4">
                <div className="flex items-start justify-between gap-3">
                  <button type="button" onClick={() => onOpen(fund.id)} className="min-w-0 text-left">
                    <span className="block font-medium text-fg">{fund.name}</span>
                    <span className="text-sm text-muted tabular-nums">
                      {formatPkr(holding.amount)} · {screenGroup(fund)} · {formatPct(shownReturn(fund, "1y", asOf))} 1Y
                    </span>
                  </button>
                  <SignalPill signal={signal?.signal ?? "watch"} />
                </div>
                <ul className="mt-2 space-y-1 text-sm text-muted">
                  {(signal?.reasons ?? ["No peer read yet."]).map((reason) => (
                    <li key={reason}>{reason}</li>
                  ))}
                </ul>
                {signal?.signal === "move" && alts.length > 0 && (
                  <p className="mt-2 text-sm text-fg">
                    If you move, keep-rated peers: {alts.map((alt) => alt.name).join("; ")}.
                  </p>
                )}
                {signal?.signal === "keep" && <p className="mt-2 text-sm text-fg">No change suggested from this screen.</p>}
                <button type="button" onClick={() => removeHolding(fund.id)} className="mt-3 text-sm text-accent">
                  Remove holding
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function FundDrawer({
  fund,
  signal,
  asOf,
  funds,
  signals,
  compareFull,
  onClose,
  onCompare,
}: {
  fund: Fund;
  signal: SignalResult | undefined;
  asOf: string | null;
  funds: Fund[];
  signals: Map<string, SignalResult>;
  compareFull: boolean;
  onClose: () => void;
  onCompare: () => void;
}) {
  const addHolding = useAppStore((state) => state.addHolding);
  const [amount, setAmount] = useState("100000");
  const [saved, setSaved] = useState(false);
  const bucket = bucketOf(fund);
  const yieldLike = isYieldBucket(bucket);
  const alts = topAlternatives(funds, fund, signals, asOf);
  const load = saleLoad(fund);
  const parsedAmount = Number(amount.replace(/,/g, ""));
  const amountOk = Number.isFinite(parsedAmount) && parsedAmount > 0;
  const navSameDay =
    amountOk && fund.nav != null && fund.offer != null && fund.offer > 0
      ? (parsedAmount * fund.nav) / fund.offer
      : null;
  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      <button type="button" className="absolute inset-0 bg-overlay" aria-label="Close details" onClick={onClose} />
      <aside className="relative z-10 h-full w-full max-w-md overflow-y-auto border-l border-line bg-surface p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs text-accent">{fund.shariah ? "Islamic" : "Conventional"}</p>
            <h2 className="font-display text-3xl text-fg">{fund.name}</h2>
            <p className="mt-1 text-sm text-muted">
              {fund.amc} · {fund.category}
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="inline-flex size-11 items-center justify-center rounded-full border border-line">
            <X className="size-4" />
          </button>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <SignalPill signal={signal?.signal ?? "watch"} />
          <span className="text-xs text-muted">Score {signal?.score ?? "—"} / 100</span>
          <span className="text-xs text-muted">{riskOf(bucket).label} risk</span>
          {isSuspect(fund, "1m", asOf) && <span className="text-xs text-watch">Unverified 1M print</span>}
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-3">
          <Stat label="NAV" value={formatNav(fund.nav)} />
          <Stat label="Offer" value={formatNav(fund.offer)} />
          <Stat label="Sale load" value={formatPlainPct(saleLoad(fund))} />
          <Stat label="Expense ratio" value={formatPlainPct(fund.ter)} />
          <Stat label="Management fee" value={formatPlainPct(fund.fee)} />
          <Stat label="Inception" value={fund.inception ?? "—"} />
        </dl>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-80 text-sm">
            <thead>
              <tr className="text-left text-xs text-subtle">
                <th className="py-1 pr-3 font-medium">Window</th>
                <th className="py-1 pr-3 font-medium">Total</th>
                {yieldLike && <th className="py-1 pr-3 font-medium">Annualized</th>}
                <th className="py-1 font-medium">{yieldLike ? "Ann. after load" : "After load"}</th>
              </tr>
            </thead>
            <tbody>
              {PERIODS.map((item) => (
                <tr key={item.id} className="border-t border-line">
                  <td className="py-2 pr-3">{item.label}</td>
                  <td className="py-2 pr-3 tabular-nums">{formatPct(fund.returns[item.id])}</td>
                  {yieldLike && (
                    <td className="py-2 pr-3 tabular-nums">{formatPct(primaryReturn(fund, item.id, asOf))}</td>
                  )}
                  <td className="py-2 tabular-nums">{formatPct(afterSaleLoad(fund, item.id, asOf))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-sm text-muted">
          {yieldLike ? "Annualized" : "Total"} is already net of the expense ratio
          {fund.ter != null ? ` (${formatPlainPct(fund.ter)})` : ""}
          {fund.fee != null && fund.fee > 0 ? `, including the ${formatPlainPct(fund.fee)} management fee` : ""}.
          That cost is not taken off again.{" "}
          {yieldLike
            ? "Ann. after load is the annual return you keep after the sale load: the load comes off that window’s gain, then what is left is annualized. It is not the annualized figure minus the load."
            : "After load is the total return you keep after the sale load. Equity figures are not annualized."}{" "}
          This assumes you buy at the offer and redeem at NAV.
          {load != null && load > 0.05
            ? " A one-time load hits a short hold much harder than a one-year hold."
            : " This fund shows no sale load in the offer price."}{" "}
          No back-end load is in the MUFAP feed, so none is deducted.
        </p>
        {navSameDay != null && (
          <p className="mt-2 text-sm text-fg tabular-nums">
            On {formatPkr(parsedAmount)} at the offer, about {formatPkr(parsedAmount - navSameDay)} is the sale load and{" "}
            {formatPkr(navSameDay)} is invested at NAV the same day.
          </p>
        )}
        {fund.excess1y != null && bucket === "equity" && (
          <p className="mt-2 text-sm text-muted tabular-nums">
            1-year total return versus the benchmark index: {formatPct(fund.excess1y)}.
          </p>
        )}
        {signal?.rank1m != null && signal.rank1y != null && (
          <p className="mt-2 text-sm text-muted tabular-nums">
            Category rank {signal.rank1m} on 1 month, {signal.rank1y} on 1 year.
          </p>
        )}
        <ul className="mt-3 space-y-1 text-sm text-fg">
          {(signal?.reasons ?? []).map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>
        {alts.length > 0 && signal?.signal !== "keep" && (
          <p className="mt-3 text-sm text-muted">Keep-rated peers: {alts.map((alt) => alt.name).join("; ")}.</p>
        )}
        <div className="mt-4 flex flex-col gap-2">
          <button
            type="button"
            disabled={compareFull}
            onClick={onCompare}
            className="min-h-11 rounded-sm border border-line px-3 text-sm font-medium text-fg disabled:opacity-50"
          >
            {compareFull ? "Compare already has 3 funds" : "Add to compare"}
          </button>
          <div className="flex gap-2">
            <input
              inputMode="decimal"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              aria-label="Holding amount in PKR"
              className="h-11 w-32 rounded-sm border border-line bg-bg px-3 text-sm"
            />
            <button
              type="button"
              onClick={() => {
                const value = Number(amount.replace(/,/g, ""));
                if (!Number.isFinite(value) || value <= 0) return;
                addHolding(fund.id, value);
                setSaved(true);
              }}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-sm bg-accent px-3 text-sm font-semibold text-accent-fg"
            >
              <Plus className="size-4" aria-hidden="true" />
              {saved ? "Saved to holdings" : "Add holding"}
            </button>
          </div>
        </div>
        <details className="mt-5">
          <summary className="cursor-pointer text-sm font-medium">Signal rules</summary>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-muted">
            {SIGNAL_RULES.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </details>
        <a
          className="mt-4 inline-flex text-sm text-accent"
          href={`https://www.mufap.com.pk/Industry/IndustryStatDaily?tab=1&fundId=${fund.id}`}
        >
          Open on MUFAP
        </a>
        <p className="mt-2 text-xs text-subtle">NAV date {formatWhen(fund.asOf)}{fund.stale ? " · marked stale" : ""}.</p>
      </aside>
    </div>
  );
}

function FundPicker({
  funds,
  exclude,
  placeholder,
  disabled,
  onPick,
}: {
  funds: Fund[];
  exclude: string[];
  placeholder: string;
  disabled?: boolean;
  onPick: (fund: Fund) => void;
}) {
  const [text, setText] = useState("");
  const matches = useMemo(() => {
    const q = text.trim().toLowerCase();
    if (q.length < 2) return [];
    return funds
      .filter((fund) => !exclude.includes(fund.id))
      .filter(
        (fund) =>
          fund.name.toLowerCase().includes(q) ||
          fund.amc.toLowerCase().includes(q) ||
          shortAmc(fund.amc).toLowerCase().includes(q),
      )
      .slice(0, 8);
  }, [text, funds, exclude]);
  return (
    <div className="relative">
      <input
        disabled={disabled}
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder={placeholder}
        className="h-11 w-full rounded-sm border border-line bg-bg px-3 text-sm text-fg placeholder:text-subtle disabled:opacity-60"
      />
      {matches.length > 0 && (
        <ul className="absolute z-20 mt-1 max-h-64 w-full overflow-y-auto rounded-lg border border-line bg-surface">
          {matches.map((fund) => (
            <li key={fund.id}>
              <button
                type="button"
                onClick={() => {
                  onPick(fund);
                  setText("");
                }}
                className="flex min-h-11 w-full flex-col items-start px-3 py-2 text-left"
              >
                <span className="text-sm font-medium text-fg">{fund.name}</span>
                <span className="text-xs text-muted">
                  {shortAmc(fund.amc)} · {fund.shariah ? "Islamic" : "Conventional"}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function YieldMeter({ label, value, max }: { label: string; value: number | null; max: number }) {
  const width = value == null || value <= 0 ? 0 : Math.min(100, (value / max) * 100);
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between gap-3 text-sm">
        <span className="text-muted">{label}</span>
        <span className="font-medium tabular-nums text-fg">{formatPct(value)}</span>
      </div>
      <div className="h-2 rounded-full bg-surface-2">
        <div className="h-2 rounded-full bg-accent" style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}

function LeaderList({
  title,
  rows,
  signals,
  onOpen,
}: {
  title: string;
  rows: { fund: Fund; metric: number }[];
  signals: Map<string, SignalResult>;
  onOpen: (id: string) => void;
}) {
  return (
    <section className="rounded-xl border border-line bg-surface p-4">
      <h3 className="text-sm font-medium text-fg">{title}</h3>
      <ol className="mt-2 divide-y divide-line">
        {rows.map((row) => (
          <li key={row.fund.id}>
            <button type="button" onClick={() => onOpen(row.fund.id)} className="flex min-h-11 w-full items-center gap-3 py-2 text-left">
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">{row.fund.name}</span>
                <span className="text-xs text-muted">{shortAmc(row.fund.amc)}</span>
              </span>
              <span className="text-sm tabular-nums text-up">{formatPct(row.metric)}</span>
              <SignalPill signal={signals.get(row.fund.id)?.signal ?? "watch"} />
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-sm bg-surface-2 px-3 py-2">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="text-sm font-medium tabular-nums text-fg">{value}</dd>
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <span>
      <span className="block text-xs text-subtle">{label}</span>
      <span className="tabular-nums text-fg">{value}</span>
    </span>
  );
}

function Select({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1 text-xs text-muted">
      {label}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 w-full max-w-full rounded-sm border border-line bg-surface px-2 text-sm text-fg"
      >
        {children}
      </select>
    </label>
  );
}

function shownReturn(fund: Fund, period: Period, asOf: string | null): number | null {
  return primaryReturn(fund, period, asOf);
}

function medianOf(values: number[]): number | null {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 0) return ((sorted[mid - 1] ?? 0) + (sorted[mid] ?? 0)) / 2;
  return sorted[mid] ?? null;
}

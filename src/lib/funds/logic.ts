import type {
  BucketId,
  Fund,
  Lens,
  Period,
  SignalId,
  SignalResult,
  Universe,
} from "./types";

export const PERIODS: { id: Period; label: string; days: number }[] = [
  { id: "1m", label: "1M", days: 30 },
  { id: "3m", label: "3M", days: 91 },
  { id: "6m", label: "6M", days: 182 },
  { id: "1y", label: "1Y", days: 365 },
  { id: "ytd", label: "YTD", days: 0 },
];

export const BUCKETS: { id: BucketId; label: string; hint: string }[] = [
  { id: "cash", label: "Money Market", hint: "Cash and overnight funds" },
  { id: "sovereign", label: "Sovereign", hint: "Government securities" },
  { id: "income", label: "Income", hint: "Open-end income funds" },
  { id: "aggressive", label: "Aggressive Income", hint: "Higher-yielding debt" },
  { id: "fixed", label: "Fixed Rate", hint: "Fixed return plans" },
  { id: "allocation", label: "Allocation & Balanced", hint: "Mixed asset funds" },
  { id: "equity", label: "Equity", hint: "Stock funds" },
];

const WEIGHTS: Record<Exclude<Period, "ytd">, number> = {
  "1m": 0.34,
  "3m": 0.28,
  "6m": 0.2,
  "1y": 0.18,
};

const SIGNAL_PERIODS: Exclude<Period, "ytd">[] = ["1m", "3m", "6m", "1y"];

export function bucketOf(fund: Fund): BucketId {
  const category = fund.category;
  if (category.startsWith("VPS")) return "other";
  if (isSovereignName(fund.name) && !category.includes("Equity")) return "sovereign";
  if (category === "Money Market" || category === "Shariah Compliant Money Market") return "cash";
  if (category.includes("Aggressive Fixed Income")) return "aggressive";
  if (category === "Income" || category === "Shariah Compliant Income") return "income";
  if (category.includes("Fixed Rate")) return "fixed";
  if (category.includes("Equity") || category.includes("Index Tracker")) return "equity";
  if (category.includes("Asset Allocation") || category.includes("Balanced")) return "allocation";
  return "other";
}

function isSovereignName(name: string): boolean {
  const n = name.toLowerCase();
  if (n.includes("pension") || n.includes("gopb") || n.includes("kpk")) return false;
  return /sovereign|government securities|government bond|treasury/.test(n);
}

export function isYieldBucket(bucket: BucketId): boolean {
  return bucket === "cash" || bucket === "sovereign" || bucket === "income" || bucket === "aggressive" || bucket === "fixed";
}

export function matchesUniverse(fund: Fund, universe: Universe): boolean {
  return universe === "islamic" ? fund.shariah : !fund.shariah;
}

export function shortAmc(amc: string): string {
  return amc
    .replace(/\s+Asset Management Company Limited$/i, "")
    .replace(/\s+Asset Management Limited$/i, "")
    .replace(/\s+Investment Management Limited$/i, "")
    .replace(/\s+Investments Limited$/i, "")
    .replace(/\s+Limited$/i, "")
    .trim();
}

export function riskOf(bucket: BucketId): { label: string; level: number } {
  switch (bucket) {
    case "cash":
    case "fixed":
      return { label: "Low", level: 1 };
    case "sovereign":
    case "income":
      return { label: "Low–Moderate", level: 2 };
    case "aggressive":
      return { label: "Moderate", level: 3 };
    case "allocation":
      return { label: "Moderate–High", level: 4 };
    case "equity":
      return { label: "High", level: 5 };
    default:
      return { label: "Varies", level: 3 };
  }
}

export function screenGroup(fund: Fund): string {
  if (fund.category.startsWith("VPS")) return "Pension";
  if (fund.category.includes("Exchange Traded")) return "ETF";
  const bucket = bucketOf(fund);
  if (bucket === "other") return "Other";
  return BUCKETS.find((b) => b.id === bucket)?.label ?? "Other";
}

export function periodDays(period: Period, asOf: string | null): number {
  if (period !== "ytd") return PERIODS.find((p) => p.id === period)?.days ?? 365;
  const end = asOf ? new Date(`${asOf}T00:00:00Z`) : new Date();
  const start = Date.UTC(end.getUTCFullYear(), 0, 1);
  return Math.max(1, Math.round((end.getTime() - start) / 86_400_000));
}

export function annualize(pct: number | null, period: Period, asOf: string | null): number | null {
  if (pct == null || !Number.isFinite(pct) || pct <= -99.9) return null;
  const days = periodDays(period, asOf);
  const r = pct / 100;
  if (r <= -0.999) return null;
  return (Math.pow(1 + r, 365 / days) - 1) * 100;
}

export function primaryReturn(fund: Fund, period: Period, asOf: string | null): number | null {
  const cumulative = fund.returns[period];
  if (cumulative == null) return null;
  if (!isYieldBucket(bucketOf(fund))) return cumulative;
  return annualize(cumulative, period, asOf);
}

export function isSuspect(fund: Fund, period: Period, asOf: string | null): boolean {
  if (!isYieldBucket(bucketOf(fund))) return false;
  const value = primaryReturn(fund, period, asOf);
  if (value == null) return false;
  if (period === "1m" && value > 22) return true;
  if (period === "3m" && value > 20) return true;
  if ((period === "6m" || period === "1y" || period === "ytd") && value > 28) return true;
  return false;
}

export function saleLoad(fund: Fund): number | null {
  if (fund.nav == null || fund.offer == null || fund.nav === 0) return null;
  return ((fund.offer - fund.nav) / fund.nav) * 100;
}

/** Published return after paying the offer price and redeeming at NAV. Ongoing fees stay inside the published return. */
export function afterSaleLoad(fund: Fund, period: Period, asOf: string | null): number | null {
  const cumulative = fund.returns[period];
  const load = saleLoad(fund);
  if (cumulative == null || load == null || load < 0) return null;
  const net = ((1 + cumulative / 100) / (1 + load / 100) - 1) * 100;
  if (!Number.isFinite(net) || net <= -99.9) return null;
  if (!isYieldBucket(bucketOf(fund))) return net;
  return annualize(net, period, asOf);
}

function median(values: number[]): number | null {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 0) return ((sorted[mid - 1] ?? 0) + (sorted[mid] ?? 0)) / 2;
  return sorted[mid] ?? null;
}

function percentile(value: number, values: number[]): number {
  if (values.length === 0) return 50;
  const below = values.filter((v) => v < value).length;
  const equal = values.filter((v) => v === value).length;
  return ((below + equal * 0.5) / values.length) * 100;
}

function peerKey(fund: Fund): string {
  const bucket = bucketOf(fund);
  const side = fund.shariah ? "i" : "c";
  return bucket === "other" ? `other|${side}|${fund.category}` : `${bucket}|${side}`;
}

export function groupPeers(funds: Fund[]): Map<string, Fund[]> {
  const groups = new Map<string, Fund[]>();
  for (const fund of funds) {
    const key = peerKey(fund);
    const list = groups.get(key);
    if (list) list.push(fund);
    else groups.set(key, [fund]);
  }
  return groups;
}

function rankIn(fund: Fund, peers: Fund[], period: Period, asOf: string | null): number | null {
  const mine = primaryReturn(fund, period, asOf);
  if (mine == null || fund.stale || isSuspect(fund, period, asOf)) return null;
  let better = 0;
  for (const peer of peers) {
    if (peer.id === fund.id || peer.stale) continue;
    const value = primaryReturn(peer, period, asOf);
    if (value == null || isSuspect(peer, period, asOf)) continue;
    if (value > mine) better += 1;
  }
  return better + 1;
}

export function scoreSignals(funds: Fund[], asOf: string | null): Map<string, SignalResult> {
  const result = new Map<string, SignalResult>();
  for (const peers of groupPeers(funds).values()) {
    const live = peers.filter((fund) => !fund.stale);
    for (const fund of peers) {
      result.set(fund.id, scoreOne(fund, live.length >= 4 ? live : peers, asOf));
    }
  }
  return result;
}

function scoreOne(fund: Fund, peers: Fund[], asOf: string | null): SignalResult {
  const rank1m = rankIn(fund, peers, "1m", asOf);
  const rank1y = rankIn(fund, peers, "1y", asOf);
  if (fund.stale) {
    return {
      signal: "watch",
      score: 40,
      reasons: ["Last published NAV looks stale, so this is not ranked as a move."],
      rank1m,
      rank1y,
    };
  }

  const usable = peers.filter((peer) => !peer.stale);
  const pool = usable.length >= 4 ? usable : peers;
  if (pool.length < 4) {
    return {
      signal: "watch",
      score: 50,
      reasons: ["Too few peers in this category to call keep or move."],
      rank1m,
      rank1y,
    };
  }

  let weighted = 0;
  let weightSum = 0;
  let checks = 0;
  let beats = 0;
  for (const period of SIGNAL_PERIODS) {
    const mine = primaryReturn(fund, period, asOf);
    if (mine == null || isSuspect(fund, period, asOf)) continue;
    const values = pool
      .filter((peer) => !isSuspect(peer, period, asOf))
      .map((peer) => primaryReturn(peer, period, asOf))
      .filter((value): value is number => value != null);
    if (values.length < 4) continue;
    weighted += percentile(mine, values) * WEIGHTS[period];
    weightSum += WEIGHTS[period];
    const mid = median(values);
    if (mid != null) {
      checks += 1;
      if (mine >= mid) beats += 1;
    }
  }

  if (weightSum === 0) {
    return {
      signal: "watch",
      score: 45,
      reasons: ["Not enough return history to judge this fund against its peers."],
      rank1m,
      rank1y,
    };
  }

  const returnScore = weighted / weightSum;
  const consistency = checks > 0 ? beats / checks : 0.5;
  const knownTers = pool
    .map((peer) => peer.ter)
    .filter((ter): ter is number => ter != null && ter > 0);
  const terScore =
    fund.ter != null && fund.ter > 0 && knownTers.length >= 4
      ? percentile(-fund.ter, knownTers.map((ter) => -ter))
      : 50;

  let score = returnScore * 0.7 + consistency * 100 * 0.18 + terScore * 0.12;
  const reasons: string[] = [];

  if (returnScore >= 70) reasons.push("Ahead of most peers on recent returns.");
  else if (returnScore <= 38) reasons.push("Behind most peers on recent returns.");
  else reasons.push("Returns sit near the middle of the category.");

  if (checks >= 2 && consistency >= 0.75) reasons.push("Beat the category median in most windows from 1M to 1Y.");
  else if (checks >= 2 && consistency <= 0.25) reasons.push("Returns have been uneven versus the category median.");

  const terMid = median(knownTers);
  if (fund.ter != null && fund.ter > 0 && terMid != null) {
    if (fund.ter <= terMid * 0.85) reasons.push("Expense ratio is below the category median.");
    else if (fund.ter >= terMid * 1.25) reasons.push("Expense ratio is above the category median.");
  }

  if (rank1m != null && rank1y != null) {
    const band = Math.max(2, Math.round(pool.length * 0.2));
    const slip = rank1m - rank1y;
    if (slip >= band) {
      score -= 8;
      reasons.push(`1-month rank ${rank1m} has slipped from 1-year rank ${rank1y}.`);
    } else if (slip <= -band) {
      score += 5;
      reasons.push(`1-month rank ${rank1m} is ahead of 1-year rank ${rank1y}.`);
    }
  }

  if (isSuspect(fund, "1m", asOf)) {
    reasons.unshift("Latest month annualizes above 22% and is treated as an unverified print.");
  }

  score = Math.max(0, Math.min(100, score));
  let signal: SignalId = score >= 64 ? "keep" : score >= 42 ? "watch" : "move";
  if (weightSum < 0.5 || checks < 2 || isSuspect(fund, "1m", asOf)) {
    if (signal === "keep" || signal === "move") signal = "watch";
  }

  return {
    signal,
    score: Math.round(score),
    reasons: reasons.slice(0, 3),
    rank1m,
    rank1y,
  };
}

export type RankedFund = {
  fund: Fund;
  metric: number;
};

export function rankFunds(
  funds: Fund[],
  bucket: BucketId,
  universe: Universe,
  period: Period,
  lens: Lens,
  asOf: string | null,
): RankedFund[] {
  const peers = funds.filter(
    (fund) => bucketOf(fund) === bucket && matchesUniverse(fund, universe) && !fund.stale,
  );
  const ters = peers.map((fund) => fund.ter).filter((ter): ter is number => ter != null && ter > 0);
  const terMid = median(ters);

  const rows: RankedFund[] = [];
  for (const fund of peers) {
    if (isSuspect(fund, period, asOf)) continue;
    if (lens === "consistency") {
      const score = consistencyScore(fund, peers, asOf);
      if (score == null) continue;
      rows.push({ fund, metric: score });
      continue;
    }
    const base = primaryReturn(fund, period, asOf);
    if (base == null) continue;
    if (lens === "return") {
      rows.push({ fund, metric: base });
      continue;
    }
    const drag = ((fund.ter != null && fund.ter > 0 ? fund.ter : terMid) ?? 1) * (periodDays(period, asOf) / 365);
    rows.push({ fund, metric: base - drag });
  }

  rows.sort((a, b) => b.metric - a.metric || a.fund.name.localeCompare(b.fund.name));
  return rows;
}

function consistencyScore(fund: Fund, peers: Fund[], asOf: string | null): number | null {
  let checks = 0;
  let beats = 0;
  for (const period of SIGNAL_PERIODS) {
    const mine = primaryReturn(fund, period, asOf);
    if (mine == null || isSuspect(fund, period, asOf)) continue;
    const values = peers
      .filter((peer) => !isSuspect(peer, period, asOf))
      .map((peer) => primaryReturn(peer, period, asOf))
      .filter((value): value is number => value != null);
    const mid = median(values);
    if (mid == null || values.length < 4) continue;
    checks += 1;
    if (mine >= mid) beats += 1;
  }
  if (checks < 2) return null;
  return (beats / checks) * 100;
}

export function metricLabel(bucket: BucketId, lens: Lens): string {
  if (lens === "consistency") return "consistency";
  if (lens === "fee") return isYieldBucket(bucket) ? "ann. after fee haircut" : "after fee haircut";
  return isYieldBucket(bucket) ? "ann." : "total";
}

export type SideStats = {
  count: number;
  ann1m: number | null;
  ann3m: number | null;
  y1: number | null;
  ter: number | null;
};

export type Advice = {
  stance: "cash" | "sovereign" | "similar";
  headline: string;
  detail: string;
  trend: "rising" | "falling" | "stable";
  trendDelta: number | null;
  lead1: number | null;
  lead3: number | null;
  leadY: number | null;
  cash: SideStats;
  sovereign: SideStats;
  because: string[];
};

function cleanAnn(fund: Fund, period: Period, asOf: string | null): number | null {
  if (isSuspect(fund, period, asOf)) return null;
  return primaryReturn(fund, period, asOf);
}

function sideStats(funds: Fund[], bucket: "cash" | "sovereign", universe: Universe, asOf: string | null): SideStats {
  const list = funds.filter((fund) => bucketOf(fund) === bucket && matchesUniverse(fund, universe) && !fund.stale);
  const ann1m = list.map((fund) => cleanAnn(fund, "1m", asOf)).filter((v): v is number => v != null);
  const ann3m = list.map((fund) => cleanAnn(fund, "3m", asOf)).filter((v): v is number => v != null);
  const y1 = list
    .map((fund) => fund.returns["1y"])
    .filter((value): value is number => value != null && value < 40 && value > -20);
  const ters = list.map((fund) => fund.ter).filter((ter): ter is number => ter != null && ter > 0);
  return {
    count: list.length,
    ann1m: median(ann1m),
    ann3m: median(ann3m),
    y1: median(y1),
    ter: median(ters),
  };
}

export function recommend(funds: Fund[], universe: Universe, asOf: string | null): Advice {
  const cash = sideStats(funds, "cash", universe, asOf);
  const sovereign = sideStats(funds, "sovereign", universe, asOf);
  const similar = "Both are similar – choose based on risk preference";

  if (cash.ann1m == null || sovereign.ann1m == null || cash.ann3m == null || sovereign.ann3m == null) {
    return {
      stance: "similar",
      headline: similar,
      detail: "One side does not have enough clean yields in the latest tape to make a call.",
      trend: "stable",
      trendDelta: null,
      lead1: null,
      lead3: null,
      leadY: null,
      cash,
      sovereign,
      because: ["Need a 1-month and 3-month median on both cash and sovereign funds."],
    };
  }

  const lead1 = sovereign.ann1m - cash.ann1m;
  const lead3 = sovereign.ann3m - cash.ann3m;
  const leadY = sovereign.y1 != null && cash.y1 != null ? sovereign.y1 - cash.y1 : null;
  const trendDelta = cash.ann1m - cash.ann3m;
  const trend = trendDelta > 0.35 ? "rising" : trendDelta < -0.35 ? "falling" : "stable";
  const cashWins = (lead1 < -0.15 ? 1 : 0) + (lead3 < -0.25 ? 1 : 0) + (leadY != null && leadY < -0.4 ? 1 : 0);
  const sovWins = (lead1 > 0.25 ? 1 : 0) + (lead3 > 0.25 ? 1 : 0) + (leadY != null && leadY > 0.4 ? 1 : 0);

  let stance: Advice["stance"] = "similar";
  let headline = similar;
  let detail =
    "The two sleeves are mixed across horizons. Choose cash for a steadier NAV, or sovereign if you specifically want government paper.";

  if (trend === "falling" && lead1 >= -0.15 && lead3 > -1 && sovWins >= 1) {
    stance = "sovereign";
    headline = "Better to move to Sovereign Funds";
    detail =
      "The cash-yield proxy is softer than the prior quarter, and sovereign funds are keeping up. Longer government paper can gain if that easing continues. It will also move around more than cash.";
  } else if (cashWins >= 2 && !(trend === "falling" && lead1 > 0.8)) {
    stance = "cash";
    headline = "Better to stay in Cash Funds";
    detail =
      "Cash is ahead on the horizons that matter. A stronger sovereign month does not erase the gap, and cash resets faster if short rates stay firm, without the price swings of longer government paper.";
  } else if (sovWins >= 2 && trend !== "rising") {
    stance = "sovereign";
    headline = "Better to move to Sovereign Funds";
    detail =
      "Sovereign medians lead on more than one horizon, and the short-rate proxy is not rising. The extra yield looks like compensation rather than a one-month blip.";
  } else if (trend === "rising" && lead1 < 0.9) {
    stance = "cash";
    headline = "Better to stay in Cash Funds";
    detail =
      "Recent cash yields are running above the 3-month pace, which usually means short rates are firm. Sovereign funds are not paying enough extra to justify the rate risk.";
  } else if (Math.abs(lead1) < 0.3 && Math.abs(lead3) < 0.45) {
    stance = "similar";
    headline = similar;
    detail = "Latest yields are close. Pick cash if you want the steadiest NAV, or sovereign if you can hold through government-bond price moves.";
  } else if (lead1 > 0.4 && lead3 > -0.3) {
    stance = "sovereign";
    headline = "Better to move to Sovereign Funds";
    detail = "Sovereign funds are delivering the higher current yield without a large 3-month deficit.";
  } else if (lead3 < -0.5) {
    stance = "cash";
    headline = "Better to stay in Cash Funds";
    detail = "Over three months, cash medians are clearly ahead. A stronger sovereign month is not yet a trend.";
  }

  const because = [
    `Latest month: sovereign median ${lead1 >= 0 ? "leads" : "trails"} cash by ${Math.abs(lead1).toFixed(2)} percentage points, annualized.`,
    `Three months: sovereign ${lead3 >= 0 ? "leads" : "trails"} by ${Math.abs(lead3).toFixed(2)} pp, annualized.`,
    leadY == null
      ? "One-year medians are incomplete on one side."
      : `One year: sovereign ${leadY >= 0 ? "leads" : "trails"} by ${Math.abs(leadY).toFixed(2)} pp, total return.`,
    `Short-rate proxy (cash 1-month minus cash 3-month) is ${trendDelta >= 0 ? "+" : ""}${trendDelta.toFixed(2)} pp — read as ${trend === "rising" ? "firm to rising" : trend === "falling" ? "easing" : "stable"}.`,
  ];

  return { stance, headline, detail, trend, trendDelta, lead1, lead3, leadY, cash, sovereign, because };
}

export const SIGNAL_RULES = [
  "Peers are the same category bucket and the same conventional or Islamic universe. Pension funds are not used as peers for open-end rankings.",
  "Recent windows count more: 1 month 34%, 3 months 28%, 6 months 20%, 1 year 18%.",
  "Consistency is how often the fund beat its category median across those windows.",
  "A lower expense ratio helps the score. A higher one hurts it. Returns are already net of fees; the expense input is a relative penalty.",
  "If the 1-month rank has fallen well behind the 1-year rank, the score steps down.",
  "Keep is 64 or higher. Watch is 42 to 63. Consider moving is below 42.",
  "Stale NAVs, very short histories, and 1-month yields that annualize above 22% in cash, income, or sovereign stay on Watch and stay out of Top 5.",
];

export const ADVICE_RULES = [
  "Cash means open-end money market funds. Sovereign means open-end funds whose names are sovereign, government securities, government bond, or treasury. Pension mandates are excluded.",
  "Yields inside this panel are medians, not averages, so one wild NAV print cannot swing the call. Prints that annualize above 22% in a month are dropped.",
  "The short-rate proxy compares the cash 1-month annualized median with the cash 3-month annualized median. A higher recent month is read as firm or rising rates.",
  "Stay in cash when cash wins at least two of the 1-month, 3-month, and 1-year comparisons, or when rates look firm and sovereign is not paying a clear premium.",
  "Move toward sovereign when it leads on more than one horizon and the short-rate proxy is not rising, or when yields are easing and sovereign is keeping up.",
  "Otherwise the sleeves are treated as similar. Cash is the lower-volatility choice. Sovereign is for investors who want government paper and can accept price movement.",
];

export function topAlternatives(
  funds: Fund[],
  current: Fund,
  signals: Map<string, SignalResult>,
  asOf: string | null,
): Fund[] {
  const bucket = bucketOf(current);
  if (bucket === "other") return [];
  return rankFunds(funds, bucket, current.shariah ? "islamic" : "conventional", "3m", "return", asOf)
    .map((row) => row.fund)
    .filter((fund) => fund.id !== current.id && signals.get(fund.id)?.signal === "keep")
    .slice(0, 2);
}

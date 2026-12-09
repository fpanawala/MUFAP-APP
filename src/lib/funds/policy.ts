export type Macro = {
  policyRate: number;
  previousRate: number;
  lastDecisionDate: string;
  lastMove: "hike" | "hold" | "cut";
  nextMeeting: string;
  cpi: number;
  cpiMonth: string;
  cpiPrev: number;
  cpiPrevMonth: string;
  cpiEarlier: number;
  cpiEarlierMonth: string;
  targetLow: number;
  targetHigh: number;
  pkrPerUsd: number;
  /** Percent change in the USD/PKR pair. Negative means the rupee strengthened. */
  pkrMonthPct: number;
  pkrYearPct: number;
  fxAsOf: string;
  fxLive: boolean;
  referenceDate: string;
};

export const MACRO_FALLBACK: Macro = {
  policyRate: 12,
  previousRate: 11.5,
  lastDecisionDate: "2026-10-26",
  lastMove: "hike",
  nextMeeting: "2026-12-14",
  cpi: 9.74,
  cpiMonth: "Nov 2026",
  cpiPrev: 9.6,
  cpiPrevMonth: "Oct 2026",
  cpiEarlier: 11.1,
  cpiEarlierMonth: "Aug 2026",
  targetLow: 5,
  targetHigh: 7,
  pkrPerUsd: 276.26,
  pkrMonthPct: -0.19,
  pkrYearPct: -2.02,
  fxAsOf: "2026-12-05",
  fxLive: false,
  referenceDate: "2026-12-05",
};

export type PolicyFactor = {
  label: string;
  reading: string;
  points: number;
  note: string;
};

export type ImpactSide = "benefit" | "decline" | "mixed";

export type ImpactRow = {
  sleeve: string;
  impact: ImpactSide;
  why: string;
};

export type PolicyOutlook = {
  bias: "hike" | "hold" | "cut";
  skew: "hike" | "cut" | "balanced";
  score: number;
  headline: string;
  detail: string;
  sleeveLine: string;
  realRate: number;
  factors: PolicyFactor[];
  ifHike: ImpactRow[];
  ifCut: ImpactRow[];
};

const IF_HIKE: ImpactRow[] = [
  {
    sleeve: "Money market / cash",
    impact: "benefit",
    why: "Yields reset upward within days. The NAV itself barely moves.",
  },
  {
    sleeve: "Sovereign / government securities",
    impact: "decline",
    why: "Longer government paper falls in price when yields rise. The longer the maturity, the larger the drop.",
  },
  {
    sleeve: "Income",
    impact: "decline",
    why: "Same duration hit as sovereign, usually smaller if the fund stays in short paper.",
  },
  {
    sleeve: "Aggressive fixed income",
    impact: "decline",
    why: "Duration plus wider credit spreads. This is the sharpest fixed-income drawdown in a hike.",
  },
  {
    sleeve: "Fixed rate / return",
    impact: "decline",
    why: "A locked yield starts to lag new cash rates. Anything marked to market also falls.",
  },
  {
    sleeve: "Equity",
    impact: "decline",
    why: "A higher discount rate weighs on shares. Bank-heavy funds can be the exception, because margins widen.",
  },
  {
    sleeve: "Allocation & balanced",
    impact: "mixed",
    why: "The bond and equity sleeves both feel it. Cash inside the fund is the cushion.",
  },
];

const IF_CUT: ImpactRow[] = [
  {
    sleeve: "Money market / cash",
    impact: "decline",
    why: "The forward yield resets down. Cash was the right place before the cut, not after a series of them.",
  },
  {
    sleeve: "Sovereign / government securities",
    impact: "benefit",
    why: "Bond prices rise as yields fall. This is the sleeve that usually gains the most from a cut.",
  },
  {
    sleeve: "Income",
    impact: "benefit",
    why: "Duration works in your favour. Short income funds gain less than longer ones.",
  },
  {
    sleeve: "Aggressive fixed income",
    impact: "benefit",
    why: "Prices rise and credit spreads often tighten. The move is larger, and so is the swing if the cut does not come.",
  },
  {
    sleeve: "Fixed rate / return",
    impact: "benefit",
    why: "A locked coupon stays high while new cash rates fall. Mark-to-market bonds rally.",
  },
  {
    sleeve: "Equity",
    impact: "benefit",
    why: "Lower discount rates support shares. Banks can lag if their margins compress.",
  },
  {
    sleeve: "Allocation & balanced",
    impact: "mixed",
    why: "Both the bond and equity sleeves usually help. The cash sleeve starts earning less.",
  },
];

function daysBetween(from: string, to: string): number {
  const ms = Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`);
  if (!Number.isFinite(ms)) return 999;
  return Math.round(ms / 86_400_000);
}

export function assessPolicy(m: Macro): PolicyOutlook {
  const factors: PolicyFactor[] = [];
  const gap = m.cpi - m.targetHigh;
  const gapPts = gap > 2 ? 2 : gap > 0 ? 1 : m.cpi < m.targetLow ? -2 : 0;
  factors.push({
    label: "Inflation vs target",
    reading: `${m.cpi.toFixed(2)}% against the ${m.targetLow}–${m.targetHigh}% band`,
    points: gapPts,
    note:
      gapPts > 0
        ? "Still above the band, so a cut is hard to justify and policy stays tight."
        : "At or under the band, which is what lets SBP talk about easing.",
  });

  const mom = m.cpi - m.cpiPrev;
  const momPts = mom > 0.1 ? 1 : mom < -0.1 ? -1 : 0;
  factors.push({
    label: "Latest inflation print",
    reading: `${m.cpiMonth} ${m.cpi.toFixed(2)}% after ${m.cpiPrevMonth} ${m.cpiPrev.toFixed(2)}%`,
    points: momPts,
    note: momPts > 0 ? "The newest print ticked up." : momPts < 0 ? "The newest print cooled." : "The newest print was almost flat.",
  });

  const path = m.cpi - m.cpiEarlier;
  const pathPts = path < -0.5 ? -1 : path > 0.5 ? 1 : 0;
  factors.push({
    label: "Inflation over a few months",
    reading: `${m.cpiEarlierMonth} ${m.cpiEarlier.toFixed(1)}% to ${m.cpiMonth} ${m.cpi.toFixed(2)}%`,
    points: pathPts,
    note: pathPts < 0 ? "The broader path is still down from the recent high." : "The broader path is not clearly cooling.",
  });

  const real = m.policyRate - m.cpi;
  const realPts = real < 0 ? 2 : real < 1 ? 1 : real > 3 ? -1 : 0;
  factors.push({
    label: "Real policy rate",
    reading: `${m.policyRate.toFixed(2)}% minus ${m.cpi.toFixed(2)}% inflation = ${real >= 0 ? "+" : ""}${real.toFixed(2)} pp`,
    points: realPts,
    note:
      realPts > 0
        ? "The cushion over inflation is thin, which leans hawkish."
        : realPts < 0
          ? "The cushion is wide, which is where cuts get discussed."
          : "A cushion of roughly 1 to 3 points is a hold, not a fresh move.",
  });

  const monthPts = m.pkrMonthPct > 0.5 ? 1 : m.pkrMonthPct < -0.5 ? -1 : 0;
  const monthSide = m.pkrMonthPct < 0 ? "stronger" : m.pkrMonthPct > 0 ? "weaker" : "unchanged";
  factors.push({
    label: "Rupee, past month",
    reading: `${m.pkrPerUsd.toFixed(2)} PKR per USD · pair ${m.pkrMonthPct >= 0 ? "+" : ""}${m.pkrMonthPct.toFixed(2)}% (${monthSide})`,
    points: monthPts,
    note:
      monthPts > 0
        ? "A weaker rupee pushes SBP to stay tight."
        : monthPts < 0
          ? "A firmer rupee takes some pressure off a hike."
          : "The monthly move is too small to swing the call.",
  });

  const yearPts = m.pkrYearPct > 1 ? 1 : m.pkrYearPct < -1 ? -1 : 0;
  factors.push({
    label: "Rupee, past year",
    reading: `USD/PKR ${m.pkrYearPct >= 0 ? "+" : ""}${m.pkrYearPct.toFixed(2)}% over twelve months`,
    points: yearPts,
    note:
      yearPts < 0
        ? "The rupee is stronger than a year ago, which is mildly disinflationary."
        : yearPts > 0
          ? "The rupee is weaker than a year ago."
          : "The yearly currency move is small.",
  });

  const since = daysBetween(m.lastDecisionDate, m.referenceDate);
  const recentPts = m.lastMove === "hike" && since <= 90 && mom < 0.4 ? -1 : m.lastMove === "cut" && since <= 90 && mom > -0.2 ? 1 : 0;
  factors.push({
    label: "Last MPC move",
    reading: `${m.lastMove === "hike" ? "Hike" : m.lastMove === "cut" ? "Cut" : "Hold"} to ${m.policyRate.toFixed(2)}% from ${m.previousRate.toFixed(2)}% on ${m.lastDecisionDate}`,
    points: recentPts,
    note:
      recentPts < 0
        ? "A hike is already in the price of policy. Doing it again, without a hot inflation surprise, is a higher bar."
        : recentPts > 0
          ? "The last move was a cut, so another one needs inflation to keep falling."
          : "The last decision does not add extra pressure either way.",
  });

  const score = factors.reduce((sum, factor) => sum + factor.points, 0);
  const bias: PolicyOutlook["bias"] = score >= 3 ? "hike" : score <= -3 ? "cut" : "hold";
  let skew: PolicyOutlook["skew"] = "balanced";
  if (bias === "hike" || (bias === "hold" && m.cpi > m.targetHigh && score >= 0)) skew = "hike";
  else if (bias === "cut" || (bias === "hold" && score < 0)) skew = "cut";

  const headline =
    bias === "hike"
      ? "Next meeting leans toward a hike"
      : bias === "cut"
        ? "Next meeting leans toward a cut"
        : skew === "hike"
          ? "Next meeting leans toward a hold, with hike risk"
          : skew === "cut"
            ? "Next meeting leans toward a hold, with room to cut"
            : "Next meeting leans toward a hold";

  const detail =
    bias === "hold" && skew === "hike"
      ? "Inflation is still above the 5–7% band, so a cut is the unlikely outcome. It has cooled since late summer, the rupee is slightly firmer, and SBP already hiked in October. That combination is a hold unless the next CPI print runs hot."
      : bias === "hike"
        ? "Inflation, the real-rate cushion, or the rupee is pushing hard enough that another increase is the base case. Cash yields would reset up. Longer bonds would reprice down."
        : bias === "cut"
          ? "Inflation and the rupee are soft enough, and the real-rate cushion wide enough, that a cut is the base case. Longer government paper is the sleeve that usually gains. Cash yields would step down."
          : "The factors cancel. Treat the meeting as a hold and use the yield comparison, not this score, to choose between cash and sovereign.";

  const sleeveLine =
    skew === "hike"
      ? "If they hike, or even if they only stay tight: money-market and cash funds benefit, and sovereign, income, and aggressive fixed-income prices are the ones that decline. The reverse is true if they cut."
      : skew === "cut"
        ? "If they cut: sovereign and other longer fixed-income funds benefit, and cash yields decline from here. A hike would flip that."
        : "Neither a hike nor a cut is the base case, so no sleeve gets a policy tailwind from this score alone.";

  return {
    bias,
    skew,
    score,
    headline,
    detail,
    sleeveLine,
    realRate: real,
    factors,
    ifHike: IF_HIKE,
    ifCut: IF_CUT,
  };
}

export const POLICY_RULES = [
  "Positive points push toward a hike. Negative points push toward a cut. Zero is neutral.",
  "Inflation above the 5–7% band is worth +1, or +2 if it is more than 2 points above 7%. Under the band is −2.",
  "A latest CPI print that rises more than 0.1 point is +1. A fall of more than 0.1 point is −1.",
  "If CPI is at least 0.5 points below where it was a few months earlier, that is −1. A rise of 0.5 points is +1.",
  "The real policy rate is the policy rate minus CPI. Under 1 point is hawkish. Over 3 points leans toward a cut. Between them is a hold.",
  "The rupee is read from USD/PKR. A weaker rupee (the pair up more than 0.5% in a month, or 1% in a year) is hawkish. A firmer rupee is the opposite.",
  "A hike in the last 90 days counts −1 against doing it again, unless the newest CPI print jumped. A recent cut counts +1 against cutting again immediately.",
  "The call is a hike only at +3 or more, and a cut only at −3 or less. Anything in between is a hold. If it is a hold but inflation is still above target, the risk skew stays toward a hike rather than a cut.",
  "This is a transparent rules score for the next meeting. It is not the SBP’s own forecast and it is not a promise of a market move.",
];

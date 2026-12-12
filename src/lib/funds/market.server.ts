import { snapshotFunds, snapshotMeta } from "./snapshot";
import { MACRO_FALLBACK, type Macro } from "./policy";
import type { Fund, MarketPayload, Period } from "./types";

const FUNDS_URL =
  "https://raw.githubusercontent.com/saadsalmankhan/pakistan-mutual-funds-data/main/funds.json";
const PERFORMANCE_URL =
  "https://raw.githubusercontent.com/saadsalmankhan/pakistan-mutual-funds-data/main/performance.json";

const TTL_MS = 4 * 60 * 60 * 1000;
const PERIODS: Period[] = ["1m", "3m", "6m", "1y", "ytd"];

type Cache = { at: number; payload: MarketPayload };
let cache: Cache | null = null;

type RawReturn = { pct?: number | null; anomalies?: number | null; excessPct?: number | null } | null;

function num(value: unknown, digits: number): number | null {
  if (typeof value !== "number" || !Number.isFinite(value)) return null;
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

function periodPct(block: RawReturn): number | null {
  if (!block || typeof block !== "object") return null;
  if ((block.anomalies ?? 0) > 0) return null;
  return num(block.pct, 2);
}

function emptyReturns(): Record<Period, number | null> {
  return { "1m": null, "3m": null, "6m": null, "1y": null, ytd: null };
}

function normalize(rawFunds: unknown, rawPerf: unknown, datasetUpdatedAt: string | null): Fund[] {
  const fundList = Array.isArray((rawFunds as { funds?: unknown })?.funds)
    ? (rawFunds as { funds: Record<string, unknown>[] }).funds
    : [];
  const perfList = Array.isArray((rawPerf as { funds?: unknown })?.funds)
    ? (rawPerf as { funds: Record<string, unknown>[] }).funds
    : [];
  const perfById = new Map<string, Record<string, unknown>>();
  for (const row of perfList) {
    if (typeof row.fundId === "string") perfById.set(row.fundId, row);
  }

  const funds: Fund[] = [];
  for (const row of fundList) {
    if (typeof row.fundId !== "string" || typeof row.name !== "string") continue;
    const perf = perfById.get(row.fundId);
    const returnsRaw = (perf?.returns ?? {}) as Record<string, RawReturn>;
    const returns = emptyReturns();
    for (const period of PERIODS) returns[period] = periodPct(returnsRaw[period] ?? null);
    const year = returnsRaw["1y"];
    const excess1y = year && (year.anomalies ?? 0) === 0 ? num(year.excessPct, 2) : null;
    funds.push({
      id: row.fundId,
      name: row.name,
      amc: typeof row.amc === "string" ? row.amc : "Unknown AMC",
      category: typeof row.category === "string" ? row.category : "Uncategorized",
      shariah: Boolean(row.shariah),
      nav: num(row.nav, 4),
      offer: num(row.offerPrice, 4),
      ter: num(row.expenseRatio, 2),
      fee: num(row.managementFee, 2),
      inception: typeof row.inceptionDate === "string" ? row.inceptionDate : null,
      stale: Boolean(perf?.stale),
      asOf: typeof perf?.asOf === "string" ? perf.asOf : null,
      excess1y,
      returns,
    });
  }
  funds.sort((a, b) => a.name.localeCompare(b.name));
  void datasetUpdatedAt;
  return funds;
}

async function fetchJson(url: string): Promise<unknown> {
  const response = await fetch(url, {
    headers: { accept: "application/json", "user-agent": "PakFundScreener/1.0" },
    signal: AbortSignal.timeout(12_000),
  });
  if (!response.ok) throw new Error(`Upstream ${response.status}`);
  return response.json();
}

function fromSnapshot(warning: string, macro: Macro): MarketPayload {
  return {
    funds: snapshotFunds,
    asOf: snapshotMeta.asOf,
    datasetUpdatedAt: snapshotMeta.datasetUpdatedAt,
    fetchedAt: new Date().toISOString(),
    source: "snapshot",
    warning,
    macro,
  };
}

function shiftDate(iso: string, days: number): string {
  const date = new Date(`${iso}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

async function fxOn(tag: string): Promise<{ date: string; pkr: number }> {
  const body = (await fetchJson(
    `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${tag}/v1/currencies/usd.min.json`,
  )) as { date?: string; usd?: { pkr?: number } };
  const pkr = body.usd?.pkr;
  if (typeof pkr !== "number" || !Number.isFinite(pkr) || pkr < 50) throw new Error("FX print missing");
  return { date: typeof body.date === "string" ? body.date : tag, pkr };
}

async function loadMacro(): Promise<Macro> {
  try {
    return await Promise.race([
      loadMacroLive(),
      new Promise<Macro>((_resolve, reject) => {
        setTimeout(() => reject(new Error("fx timeout")), 6000);
      }),
    ]);
  } catch {
    return { ...MACRO_FALLBACK };
  }
}

async function loadMacroLive(): Promise<Macro> {
  try {
    const latest = await fxOn("latest");
    let monthPct = MACRO_FALLBACK.pkrMonthPct;
    let yearPct = MACRO_FALLBACK.pkrYearPct;
    try {
      const [month, year] = await Promise.all([
        fxOn(shiftDate(latest.date, -30)),
        fxOn(shiftDate(latest.date, -365)),
      ]);
      monthPct = ((latest.pkr - month.pkr) / month.pkr) * 100;
      yearPct = ((latest.pkr - year.pkr) / year.pkr) * 100;
    } catch {
      /* keep the saved rupee changes if a history print is missing */
    }
    const round = (value: number) => Math.round(value * 100) / 100;
    return {
      ...MACRO_FALLBACK,
      pkrPerUsd: round(latest.pkr),
      pkrMonthPct: round(monthPct),
      pkrYearPct: round(yearPct),
      fxAsOf: latest.date,
      fxLive: true,
      referenceDate: latest.date,
    };
  } catch {
    return { ...MACRO_FALLBACK };
  }
}

export async function loadMarket(force: boolean): Promise<MarketPayload> {
  if (!force && cache && cache.payload.macro && Date.now() - cache.at < TTL_MS) {
    return { ...cache.payload, source: "cache" };
  }
  const macro = await loadMacro();
  try {
    const [fundsDoc, perfDoc] = await Promise.all([fetchJson(FUNDS_URL), fetchJson(PERFORMANCE_URL)]);
    const updatedAt =
      typeof (fundsDoc as { updatedAt?: unknown }).updatedAt === "string"
        ? (fundsDoc as { updatedAt: string }).updatedAt
        : null;
    const asOf =
      typeof (perfDoc as { asOf?: unknown }).asOf === "string" ? (perfDoc as { asOf: string }).asOf : null;
    const payload: MarketPayload = {
      funds: normalize(fundsDoc, perfDoc, updatedAt),
      asOf,
      datasetUpdatedAt: updatedAt,
      fetchedAt: new Date().toISOString(),
      source: "live",
      warning: null,
      macro,
    };
    if (payload.funds.length < 50) throw new Error("Upstream payload was too small");
    cache = { at: Date.now(), payload };
    return payload;
  } catch (error) {
    const message = error instanceof Error ? error.message : "Live refresh failed";
    if (cache) {
      return {
        ...cache.payload,
        source: "cache",
        warning: `Live MUFAP refresh failed (${message}). Showing the last good fetch.`,
      };
    }
    return fromSnapshot(`Live MUFAP refresh failed (${message}). Showing the saved snapshot.`, macro);
  }
}

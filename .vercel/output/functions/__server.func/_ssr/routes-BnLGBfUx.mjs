import { i as __toESM } from "../_runtime.mjs";
import { b as require_jsx_runtime, q as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as POLICY_RULES, r as assessPolicy, t as MACRO_FALLBACK } from "./policy-BxDT9JU1.mjs";
import { a as Search, c as Moon, d as Gauge, f as ArrowLeftRight, i as Sun, l as LayoutGrid, n as Wallet, o as RefreshCw, s as Plus, t as X, u as Landmark } from "../_libs/lucide-react.mjs";
import { n as Route, r as refreshMarketFn } from "./router-VYnYAyZJ.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BnLGBfUx.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function formatWhen(iso, withTime = false) {
	if (!iso) return "—";
	const hasTime = withTime || iso.includes("T");
	const date = new Date(hasTime ? iso : `${iso}T12:00:00Z`);
	if (Number.isNaN(date.getTime())) return iso;
	return new Intl.DateTimeFormat("en-GB", {
		day: "2-digit",
		month: "short",
		year: "numeric",
		timeZone: "Asia/Karachi",
		...hasTime ? {
			hour: "numeric",
			minute: "2-digit",
			hour12: true
		} : {}
	}).format(date).replace(/\bam\b/i, "AM").replace(/\bpm\b/i, "PM");
}
function formatPct(value, digits = 2) {
	if (value == null || !Number.isFinite(value)) return "—";
	return `${value > 0 ? "+" : ""}${value.toFixed(digits)}%`;
}
function formatPlainPct(value, digits = 2) {
	if (value == null || !Number.isFinite(value)) return "—";
	return `${value.toFixed(digits)}%`;
}
function formatNav(value) {
	if (value == null || !Number.isFinite(value)) return "—";
	return value.toLocaleString("en-PK", {
		minimumFractionDigits: 2,
		maximumFractionDigits: 4
	});
}
function formatPkr(value) {
	return `PKR ${value.toLocaleString("en-PK", { maximumFractionDigits: 0 })}`;
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function RateOutlook({ outlook }) {
	const emphasized = outlook.skew === "cut" ? "cut" : "hike";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-xl border border-line bg-surface p-4 md:p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-wide text-accent",
						children: "SBP policy rate"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 font-display text-3xl text-fg",
						children: outlook.headline
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-3xl text-sm text-muted",
						children: outlook.detail
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-3xl text-sm text-fg",
						children: outlook.sleeveLine
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 text-sm tabular-nums text-muted",
						children: [
							"Score ",
							outlook.score > 0 ? `+${outlook.score}` : outlook.score,
							". A hike needs +3. A cut needs −3. Anything between is a hold."
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-xl border border-line bg-surface p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-sm font-medium text-fg",
					children: "What went into the score"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 divide-y divide-line",
					children: outlook.factors.map((factor) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-col gap-1 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium text-fg",
									children: factor.label
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted tabular-nums",
									children: factor.reading
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-subtle",
									children: factor.note
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "shrink-0 text-sm font-medium tabular-nums text-fg",
							children: [
								factor.points > 0 ? `+${factor.points}` : factor.points,
								" · ",
								pointWord(factor.points)
							]
						})]
					}, factor.label))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 gap-4 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImpactCard, {
					title: "If rates increase",
					kicker: emphasized === "hike" ? "Closer to this path" : "If the call flips",
					active: emphasized === "hike",
					rows: outlook.ifHike
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImpactCard, {
					title: "If rates are cut",
					kicker: emphasized === "cut" ? "Closer to this path" : "If the call flips",
					active: emphasized === "cut",
					rows: outlook.ifCut
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
				className: "rounded-xl border border-line bg-surface p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
					className: "cursor-pointer text-sm font-medium text-fg",
					children: "How the score is calculated"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 list-disc space-y-2 pl-5 text-sm text-muted",
					children: POLICY_RULES.map((rule) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: rule }, rule))
				})]
			})
		]
	});
}
function ImpactCard({ title, kicker, active, rows }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: cn("rounded-xl border bg-surface p-4", active ? "border-accent" : "border-line"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium tracking-wide text-accent",
				children: kicker
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-1 font-display text-2xl text-fg",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 divide-y divide-line",
				children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium text-fg",
							children: row.sleeve
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImpactTag, { impact: row.impact })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: row.why
					})]
				}, row.sleeve))
			})
		]
	});
}
function ImpactTag({ impact }) {
	const label = impact === "benefit" ? "Benefits" : impact === "decline" ? "Declines" : "Mixed";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("shrink-0 rounded-full px-2 py-1 text-xs font-medium", impact === "benefit" && "bg-keep-bg text-up", impact === "decline" && "bg-move-bg text-down", impact === "mixed" && "bg-watch-bg text-watch"),
		children: label
	});
}
function pointWord(points) {
	if (points > 0) return "toward a hike";
	if (points < 0) return "toward a cut";
	return "neutral";
}
var PERIODS = [
	{
		id: "1m",
		label: "1M",
		days: 30
	},
	{
		id: "3m",
		label: "3M",
		days: 91
	},
	{
		id: "6m",
		label: "6M",
		days: 182
	},
	{
		id: "1y",
		label: "1Y",
		days: 365
	},
	{
		id: "ytd",
		label: "YTD",
		days: 0
	}
];
var BUCKETS = [
	{
		id: "cash",
		label: "Money Market",
		hint: "Cash and overnight funds"
	},
	{
		id: "sovereign",
		label: "Sovereign",
		hint: "Government securities"
	},
	{
		id: "income",
		label: "Income",
		hint: "Open-end income funds"
	},
	{
		id: "aggressive",
		label: "Aggressive Income",
		hint: "Higher-yielding debt"
	},
	{
		id: "fixed",
		label: "Fixed Rate",
		hint: "Fixed return plans"
	},
	{
		id: "allocation",
		label: "Allocation & Balanced",
		hint: "Mixed asset funds"
	},
	{
		id: "equity",
		label: "Equity",
		hint: "Stock funds"
	}
];
var WEIGHTS = {
	"1m": .34,
	"3m": .28,
	"6m": .2,
	"1y": .18
};
var SIGNAL_PERIODS = [
	"1m",
	"3m",
	"6m",
	"1y"
];
function bucketOf(fund) {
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
function isSovereignName(name) {
	const n = name.toLowerCase();
	if (n.includes("pension") || n.includes("gopb") || n.includes("kpk")) return false;
	return /sovereign|government securities|government bond|treasury/.test(n);
}
function isYieldBucket(bucket) {
	return bucket === "cash" || bucket === "sovereign" || bucket === "income" || bucket === "aggressive" || bucket === "fixed";
}
function matchesUniverse(fund, universe) {
	return universe === "islamic" ? fund.shariah : !fund.shariah;
}
function shortAmc(amc) {
	return amc.replace(/\s+Asset Management Company Limited$/i, "").replace(/\s+Asset Management Limited$/i, "").replace(/\s+Investment Management Limited$/i, "").replace(/\s+Investments Limited$/i, "").replace(/\s+Limited$/i, "").trim();
}
function riskOf(bucket) {
	switch (bucket) {
		case "cash":
		case "fixed": return {
			label: "Low",
			level: 1
		};
		case "sovereign":
		case "income": return {
			label: "Low–Moderate",
			level: 2
		};
		case "aggressive": return {
			label: "Moderate",
			level: 3
		};
		case "allocation": return {
			label: "Moderate–High",
			level: 4
		};
		case "equity": return {
			label: "High",
			level: 5
		};
		default: return {
			label: "Varies",
			level: 3
		};
	}
}
function screenGroup(fund) {
	if (fund.category.startsWith("VPS")) return "Pension";
	if (fund.category.includes("Exchange Traded")) return "ETF";
	const bucket = bucketOf(fund);
	if (bucket === "other") return "Other";
	return BUCKETS.find((b) => b.id === bucket)?.label ?? "Other";
}
function periodDays(period, asOf) {
	if (period !== "ytd") return PERIODS.find((p) => p.id === period)?.days ?? 365;
	const end = asOf ? /* @__PURE__ */ new Date(`${asOf}T00:00:00Z`) : /* @__PURE__ */ new Date();
	const start = Date.UTC(end.getUTCFullYear(), 0, 1);
	return Math.max(1, Math.round((end.getTime() - start) / 864e5));
}
function annualize(pct, period, asOf) {
	if (pct == null || !Number.isFinite(pct) || pct <= -99.9) return null;
	const days = periodDays(period, asOf);
	const r = pct / 100;
	if (r <= -.999) return null;
	return (Math.pow(1 + r, 365 / days) - 1) * 100;
}
function primaryReturn(fund, period, asOf) {
	const cumulative = fund.returns[period];
	if (cumulative == null) return null;
	if (!isYieldBucket(bucketOf(fund))) return cumulative;
	return annualize(cumulative, period, asOf);
}
function isSuspect(fund, period, asOf) {
	if (!isYieldBucket(bucketOf(fund))) return false;
	const value = primaryReturn(fund, period, asOf);
	if (value == null) return false;
	if (period === "1m" && value > 22) return true;
	if (period === "3m" && value > 20) return true;
	if ((period === "6m" || period === "1y" || period === "ytd") && value > 28) return true;
	return false;
}
function saleLoad(fund) {
	if (fund.nav == null || fund.offer == null || fund.nav === 0) return null;
	return (fund.offer - fund.nav) / fund.nav * 100;
}
function median(values) {
	if (values.length === 0) return null;
	const sorted = [...values].sort((a, b) => a - b);
	const mid = Math.floor(sorted.length / 2);
	if (sorted.length % 2 === 0) return ((sorted[mid - 1] ?? 0) + (sorted[mid] ?? 0)) / 2;
	return sorted[mid] ?? null;
}
function percentile(value, values) {
	if (values.length === 0) return 50;
	return (values.filter((v) => v < value).length + values.filter((v) => v === value).length * .5) / values.length * 100;
}
function peerKey(fund) {
	const bucket = bucketOf(fund);
	const side = fund.shariah ? "i" : "c";
	return bucket === "other" ? `other|${side}|${fund.category}` : `${bucket}|${side}`;
}
function groupPeers(funds) {
	const groups = /* @__PURE__ */ new Map();
	for (const fund of funds) {
		const key = peerKey(fund);
		const list = groups.get(key);
		if (list) list.push(fund);
		else groups.set(key, [fund]);
	}
	return groups;
}
function rankIn(fund, peers, period, asOf) {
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
function scoreSignals(funds, asOf) {
	const result = /* @__PURE__ */ new Map();
	for (const peers of groupPeers(funds).values()) {
		const live = peers.filter((fund) => !fund.stale);
		for (const fund of peers) result.set(fund.id, scoreOne(fund, live.length >= 4 ? live : peers, asOf));
	}
	return result;
}
function scoreOne(fund, peers, asOf) {
	const rank1m = rankIn(fund, peers, "1m", asOf);
	const rank1y = rankIn(fund, peers, "1y", asOf);
	if (fund.stale) return {
		signal: "watch",
		score: 40,
		reasons: ["Last published NAV looks stale, so this is not ranked as a move."],
		rank1m,
		rank1y
	};
	const usable = peers.filter((peer) => !peer.stale);
	const pool = usable.length >= 4 ? usable : peers;
	if (pool.length < 4) return {
		signal: "watch",
		score: 50,
		reasons: ["Too few peers in this category to call keep or move."],
		rank1m,
		rank1y
	};
	let weighted = 0;
	let weightSum = 0;
	let checks = 0;
	let beats = 0;
	for (const period of SIGNAL_PERIODS) {
		const mine = primaryReturn(fund, period, asOf);
		if (mine == null || isSuspect(fund, period, asOf)) continue;
		const values = pool.filter((peer) => !isSuspect(peer, period, asOf)).map((peer) => primaryReturn(peer, period, asOf)).filter((value) => value != null);
		if (values.length < 4) continue;
		weighted += percentile(mine, values) * WEIGHTS[period];
		weightSum += WEIGHTS[period];
		const mid = median(values);
		if (mid != null) {
			checks += 1;
			if (mine >= mid) beats += 1;
		}
	}
	if (weightSum === 0) return {
		signal: "watch",
		score: 45,
		reasons: ["Not enough return history to judge this fund against its peers."],
		rank1m,
		rank1y
	};
	const returnScore = weighted / weightSum;
	const consistency = checks > 0 ? beats / checks : .5;
	const knownTers = pool.map((peer) => peer.ter).filter((ter) => ter != null && ter > 0);
	const terScore = fund.ter != null && fund.ter > 0 && knownTers.length >= 4 ? percentile(-fund.ter, knownTers.map((ter) => -ter)) : 50;
	let score = returnScore * .7 + consistency * 100 * .18 + terScore * .12;
	const reasons = [];
	if (returnScore >= 70) reasons.push("Ahead of most peers on recent returns.");
	else if (returnScore <= 38) reasons.push("Behind most peers on recent returns.");
	else reasons.push("Returns sit near the middle of the category.");
	if (checks >= 2 && consistency >= .75) reasons.push("Beat the category median in most windows from 1M to 1Y.");
	else if (checks >= 2 && consistency <= .25) reasons.push("Returns have been uneven versus the category median.");
	const terMid = median(knownTers);
	if (fund.ter != null && fund.ter > 0 && terMid != null) {
		if (fund.ter <= terMid * .85) reasons.push("Expense ratio is below the category median.");
		else if (fund.ter >= terMid * 1.25) reasons.push("Expense ratio is above the category median.");
	}
	if (rank1m != null && rank1y != null) {
		const band = Math.max(2, Math.round(pool.length * .2));
		const slip = rank1m - rank1y;
		if (slip >= band) {
			score -= 8;
			reasons.push(`1-month rank ${rank1m} has slipped from 1-year rank ${rank1y}.`);
		} else if (slip <= -band) {
			score += 5;
			reasons.push(`1-month rank ${rank1m} is ahead of 1-year rank ${rank1y}.`);
		}
	}
	if (isSuspect(fund, "1m", asOf)) reasons.unshift("Latest month annualizes above 22% and is treated as an unverified print.");
	score = Math.max(0, Math.min(100, score));
	let signal = score >= 64 ? "keep" : score >= 42 ? "watch" : "move";
	if (weightSum < .5 || checks < 2 || isSuspect(fund, "1m", asOf)) {
		if (signal === "keep" || signal === "move") signal = "watch";
	}
	return {
		signal,
		score: Math.round(score),
		reasons: reasons.slice(0, 3),
		rank1m,
		rank1y
	};
}
function rankFunds(funds, bucket, universe, period, lens, asOf) {
	const peers = funds.filter((fund) => bucketOf(fund) === bucket && matchesUniverse(fund, universe) && !fund.stale);
	const terMid = median(peers.map((fund) => fund.ter).filter((ter) => ter != null && ter > 0));
	const rows = [];
	for (const fund of peers) {
		if (isSuspect(fund, period, asOf)) continue;
		if (lens === "consistency") {
			const score = consistencyScore(fund, peers, asOf);
			if (score == null) continue;
			rows.push({
				fund,
				metric: score
			});
			continue;
		}
		const base = primaryReturn(fund, period, asOf);
		if (base == null) continue;
		if (lens === "return") {
			rows.push({
				fund,
				metric: base
			});
			continue;
		}
		const drag = ((fund.ter != null && fund.ter > 0 ? fund.ter : terMid) ?? 1) * (periodDays(period, asOf) / 365);
		rows.push({
			fund,
			metric: base - drag
		});
	}
	rows.sort((a, b) => b.metric - a.metric || a.fund.name.localeCompare(b.fund.name));
	return rows;
}
function consistencyScore(fund, peers, asOf) {
	let checks = 0;
	let beats = 0;
	for (const period of SIGNAL_PERIODS) {
		const mine = primaryReturn(fund, period, asOf);
		if (mine == null || isSuspect(fund, period, asOf)) continue;
		const values = peers.filter((peer) => !isSuspect(peer, period, asOf)).map((peer) => primaryReturn(peer, period, asOf)).filter((value) => value != null);
		const mid = median(values);
		if (mid == null || values.length < 4) continue;
		checks += 1;
		if (mine >= mid) beats += 1;
	}
	if (checks < 2) return null;
	return beats / checks * 100;
}
function metricLabel(bucket, lens) {
	if (lens === "consistency") return "consistency";
	if (lens === "fee") return isYieldBucket(bucket) ? "ann. after fee haircut" : "after fee haircut";
	return isYieldBucket(bucket) ? "ann." : "total";
}
function cleanAnn(fund, period, asOf) {
	if (isSuspect(fund, period, asOf)) return null;
	return primaryReturn(fund, period, asOf);
}
function sideStats(funds, bucket, universe, asOf) {
	const list = funds.filter((fund) => bucketOf(fund) === bucket && matchesUniverse(fund, universe) && !fund.stale);
	const ann1m = list.map((fund) => cleanAnn(fund, "1m", asOf)).filter((v) => v != null);
	const ann3m = list.map((fund) => cleanAnn(fund, "3m", asOf)).filter((v) => v != null);
	const y1 = list.map((fund) => fund.returns["1y"]).filter((value) => value != null && value < 40 && value > -20);
	const ters = list.map((fund) => fund.ter).filter((ter) => ter != null && ter > 0);
	return {
		count: list.length,
		ann1m: median(ann1m),
		ann3m: median(ann3m),
		y1: median(y1),
		ter: median(ters)
	};
}
function recommend(funds, universe, asOf) {
	const cash = sideStats(funds, "cash", universe, asOf);
	const sovereign = sideStats(funds, "sovereign", universe, asOf);
	const similar = "Both are similar – choose based on risk preference";
	if (cash.ann1m == null || sovereign.ann1m == null || cash.ann3m == null || sovereign.ann3m == null) return {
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
		because: ["Need a 1-month and 3-month median on both cash and sovereign funds."]
	};
	const lead1 = sovereign.ann1m - cash.ann1m;
	const lead3 = sovereign.ann3m - cash.ann3m;
	const leadY = sovereign.y1 != null && cash.y1 != null ? sovereign.y1 - cash.y1 : null;
	const trendDelta = cash.ann1m - cash.ann3m;
	const trend = trendDelta > .35 ? "rising" : trendDelta < -.35 ? "falling" : "stable";
	const cashWins = (lead1 < -.15 ? 1 : 0) + (lead3 < -.25 ? 1 : 0) + (leadY != null && leadY < -.4 ? 1 : 0);
	const sovWins = (lead1 > .25 ? 1 : 0) + (lead3 > .25 ? 1 : 0) + (leadY != null && leadY > .4 ? 1 : 0);
	let stance = "similar";
	let headline = similar;
	let detail = "The two sleeves are mixed across horizons. Choose cash for a steadier NAV, or sovereign if you specifically want government paper.";
	if (trend === "falling" && lead1 >= -.15 && lead3 > -1 && sovWins >= 1) {
		stance = "sovereign";
		headline = "Better to move to Sovereign Funds";
		detail = "The cash-yield proxy is softer than the prior quarter, and sovereign funds are keeping up. Longer government paper can gain if that easing continues. It will also move around more than cash.";
	} else if (cashWins >= 2 && !(trend === "falling" && lead1 > .8)) {
		stance = "cash";
		headline = "Better to stay in Cash Funds";
		detail = "Cash is ahead on the horizons that matter. A stronger sovereign month does not erase the gap, and cash resets faster if short rates stay firm, without the price swings of longer government paper.";
	} else if (sovWins >= 2 && trend !== "rising") {
		stance = "sovereign";
		headline = "Better to move to Sovereign Funds";
		detail = "Sovereign medians lead on more than one horizon, and the short-rate proxy is not rising. The extra yield looks like compensation rather than a one-month blip.";
	} else if (trend === "rising" && lead1 < .9) {
		stance = "cash";
		headline = "Better to stay in Cash Funds";
		detail = "Recent cash yields are running above the 3-month pace, which usually means short rates are firm. Sovereign funds are not paying enough extra to justify the rate risk.";
	} else if (Math.abs(lead1) < .3 && Math.abs(lead3) < .45) {
		stance = "similar";
		headline = similar;
		detail = "Latest yields are close. Pick cash if you want the steadiest NAV, or sovereign if you can hold through government-bond price moves.";
	} else if (lead1 > .4 && lead3 > -.3) {
		stance = "sovereign";
		headline = "Better to move to Sovereign Funds";
		detail = "Sovereign funds are delivering the higher current yield without a large 3-month deficit.";
	} else if (lead3 < -.5) {
		stance = "cash";
		headline = "Better to stay in Cash Funds";
		detail = "Over three months, cash medians are clearly ahead. A stronger sovereign month is not yet a trend.";
	}
	const because = [
		`Latest month: sovereign median ${lead1 >= 0 ? "leads" : "trails"} cash by ${Math.abs(lead1).toFixed(2)} percentage points, annualized.`,
		`Three months: sovereign ${lead3 >= 0 ? "leads" : "trails"} by ${Math.abs(lead3).toFixed(2)} pp, annualized.`,
		leadY == null ? "One-year medians are incomplete on one side." : `One year: sovereign ${leadY >= 0 ? "leads" : "trails"} by ${Math.abs(leadY).toFixed(2)} pp, total return.`,
		`Short-rate proxy (cash 1-month minus cash 3-month) is ${trendDelta >= 0 ? "+" : ""}${trendDelta.toFixed(2)} pp — read as ${trend === "rising" ? "firm to rising" : trend === "falling" ? "easing" : "stable"}.`
	];
	return {
		stance,
		headline,
		detail,
		trend,
		trendDelta,
		lead1,
		lead3,
		leadY,
		cash,
		sovereign,
		because
	};
}
var SIGNAL_RULES = [
	"Peers are the same category bucket and the same conventional or Islamic universe. Pension funds are not used as peers for open-end rankings.",
	"Recent windows count more: 1 month 34%, 3 months 28%, 6 months 20%, 1 year 18%.",
	"Consistency is how often the fund beat its category median across those windows.",
	"A lower expense ratio helps the score. A higher one hurts it. Returns are already net of fees; the expense input is a relative penalty.",
	"If the 1-month rank has fallen well behind the 1-year rank, the score steps down.",
	"Keep is 64 or higher. Watch is 42 to 63. Consider moving is below 42.",
	"Stale NAVs, very short histories, and 1-month yields that annualize above 22% in cash, income, or sovereign stay on Watch and stay out of Top 5."
];
var ADVICE_RULES = [
	"Cash means open-end money market funds. Sovereign means open-end funds whose names are sovereign, government securities, government bond, or treasury. Pension mandates are excluded.",
	"Yields inside this panel are medians, not averages, so one wild NAV print cannot swing the call. Prints that annualize above 22% in a month are dropped.",
	"The short-rate proxy compares the cash 1-month annualized median with the cash 3-month annualized median. A higher recent month is read as firm or rising rates.",
	"Stay in cash when cash wins at least two of the 1-month, 3-month, and 1-year comparisons, or when rates look firm and sovereign is not paying a clear premium.",
	"Move toward sovereign when it leads on more than one horizon and the short-rate proxy is not rising, or when yields are easing and sovereign is keeping up.",
	"Otherwise the sleeves are treated as similar. Cash is the lower-volatility choice. Sovereign is for investors who want government paper and can accept price movement."
];
function topAlternatives(funds, current, signals, asOf) {
	const bucket = bucketOf(current);
	if (bucket === "other") return [];
	return rankFunds(funds, bucket, current.shariah ? "islamic" : "conventional", "3m", "return", asOf).map((row) => row.fund).filter((fund) => fund.id !== current.id && signals.get(fund.id)?.signal === "keep").slice(0, 2);
}
var useAppStore = create()(persist((set) => ({
	holdings: [],
	auto: "off",
	theme: "light",
	hydrated: false,
	setHydrated: (hydrated) => set({ hydrated }),
	setAuto: (auto) => set({ auto }),
	setTheme: (theme) => {
		if (typeof document !== "undefined") {
			document.documentElement.classList.toggle("dark", theme === "dark");
			localStorage.setItem("pakfund-theme", theme);
		}
		set({ theme });
	},
	addHolding: (fundId, amount) => set((state) => {
		if (!state.holdings.find((row) => row.fundId === fundId)) return { holdings: [...state.holdings, {
			fundId,
			amount
		}] };
		return { holdings: state.holdings.map((row) => row.fundId === fundId ? {
			...row,
			amount: row.amount + amount
		} : row) };
	}),
	removeHolding: (fundId) => set((state) => ({ holdings: state.holdings.filter((row) => row.fundId !== fundId) }))
}), {
	name: "pakfund",
	skipHydration: true,
	partialize: (state) => ({
		holdings: state.holdings,
		auto: state.auto,
		theme: state.theme
	})
}));
var NAV = [
	{
		id: "rank",
		label: "Rankings",
		short: "Rank",
		icon: LayoutGrid
	},
	{
		id: "yield",
		label: "Cash vs sovereign",
		short: "Yields",
		icon: Landmark
	},
	{
		id: "rates",
		label: "Rate outlook",
		short: "Rates",
		icon: Gauge
	},
	{
		id: "screen",
		label: "All funds",
		short: "Funds",
		icon: Search
	},
	{
		id: "compare",
		label: "Compare",
		short: "Compare",
		icon: ArrowLeftRight
	},
	{
		id: "holdings",
		label: "Holdings",
		short: "Mine",
		icon: Wallet
	}
];
var SIGNAL_LABEL = {
	keep: "Keep",
	watch: "Watch",
	move: "Consider moving"
};
function PakFundApp({ initial }) {
	const [data, setData] = (0, import_react.useState)(initial);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [view, setView] = (0, import_react.useState)("rank");
	const [universe, setUniverse] = (0, import_react.useState)("conventional");
	const [period, setPeriod] = (0, import_react.useState)("1m");
	const [lens, setLens] = (0, import_react.useState)("return");
	const [query, setQuery] = (0, import_react.useState)("");
	const [selectedId, setSelectedId] = (0, import_react.useState)(null);
	const [compareIds, setCompareIds] = (0, import_react.useState)([]);
	const [groupFilter, setGroupFilter] = (0, import_react.useState)("all");
	const [amcFilter, setAmcFilter] = (0, import_react.useState)("all");
	const [riskFilter, setRiskFilter] = (0, import_react.useState)("all");
	const [minReturn, setMinReturn] = (0, import_react.useState)("");
	const hydrated = useAppStore((state) => state.hydrated);
	const theme = useAppStore((state) => state.theme);
	const auto = useAppStore((state) => state.auto);
	const setTheme = useAppStore((state) => state.setTheme);
	const setAuto = useAppStore((state) => state.setAuto);
	(0, import_react.useEffect)(() => {
		Promise.resolve(useAppStore.persist.rehydrate()).then(() => {
			const next = useAppStore.getState().theme;
			document.documentElement.classList.toggle("dark", next === "dark");
			useAppStore.getState().setHydrated(true);
		});
	}, []);
	const refresh = (0, import_react.useCallback)(async () => {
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
	(0, import_react.useEffect)(() => {
		if (!hydrated) return;
		const mode = useAppStore.getState().auto;
		if (mode === "off") return;
		if (Date.now() - new Date(data.fetchedAt).getTime() > (mode === "daily" ? 864e5 : 6048e5)) refresh();
	}, [
		hydrated,
		data.fetchedAt,
		refresh
	]);
	const signals = (0, import_react.useMemo)(() => scoreSignals(data.funds, data.asOf), [data.funds, data.asOf]);
	const advice = (0, import_react.useMemo)(() => recommend(data.funds, universe, data.asOf), [
		data.funds,
		universe,
		data.asOf
	]);
	const outlook = (0, import_react.useMemo)(() => assessPolicy(data.macro ?? MACRO_FALLBACK), [data.macro]);
	const selected = data.funds.find((fund) => fund.id === selectedId) ?? null;
	(0, import_react.useEffect)(() => {
		if (!selectedId) return;
		const onKey = (event) => {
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
	function addCompare(fundId) {
		setCompareIds((current) => {
			if (current.includes(fundId)) return current;
			if (current.length >= 3) return current;
			return [...current, fundId];
		});
		setView("compare");
	}
	const universeLabel = universe === "islamic" ? "Islamic" : "Conventional";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen overflow-x-clip pb-24 md:pb-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "border-b border-line bg-surface",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex w-full min-w-0 max-w-6xl flex-col gap-4 px-4 py-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-3xl leading-none text-fg",
										children: "PakFund"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-muted",
										children: "Screener · open-end funds from MUFAP"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 text-xs text-subtle tabular-nums",
										children: [
											"Data as of ",
											formatWhen(data.asOf),
											" · checked ",
											formatWhen(data.fetchedAt, true)
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex shrink-0 items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => void refresh(),
									disabled: loading,
									className: "inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-4 text-sm font-semibold text-accent-fg transition-opacity duration-150 disabled:opacity-60",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
										className: cn("size-4", loading && "animate-spin"),
										"aria-hidden": "true"
									}), loading ? "Updating" : "Update data"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": theme === "dark" ? "Switch to light" : "Switch to dark",
									onClick: () => setTheme(theme === "dark" ? "light" : "dark"),
									className: "inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface text-fg",
									children: theme === "dark" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "size-4" })
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							className: "flex gap-2",
							onSubmit: (event) => {
								event.preventDefault();
								setView("screen");
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "relative min-w-0 flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "sr-only",
										children: "Search funds"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-subtle" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: query,
										onChange: (event) => setQuery(event.target.value),
										placeholder: "Search a fund or AMC",
										className: "h-11 w-full rounded-sm border border-line bg-bg pr-3 pl-9 text-sm text-fg placeholder:text-subtle"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "hidden h-11 rounded-sm border border-line bg-surface px-4 text-sm font-medium text-fg sm:inline-flex",
								children: "Search"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-2 text-xs text-muted",
								children: ["Auto refresh", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: auto,
									onChange: (event) => setAuto(event.target.value),
									className: "h-11 rounded-sm border border-line bg-surface px-2 text-sm text-fg",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "off",
											children: "Off"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "daily",
											children: "Daily"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "weekly",
											children: "Weekly"
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-subtle",
								children: data.source === "live" ? "Pulled from the daily MUFAP dataset." : data.source === "cache" ? "Served from a few-hour cache. Update forces a fresh pull." : "Saved snapshot is on screen."
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex w-full min-w-0 max-w-6xl flex-col gap-4 px-4 py-4",
				children: [
					(error || data.warning) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-xl border border-line bg-move-bg px-4 py-3 text-sm text-fg",
						role: "status",
						children: error ?? data.warning
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3 md:flex-row md:items-center md:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "hidden gap-1 md:flex",
							"aria-label": "Sections",
							children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-current": view === item.id ? "page" : void 0,
								onClick: () => setView(item.id),
								className: cn("min-h-11 rounded-full px-3 text-sm font-medium", view === item.id ? "bg-accent text-accent-fg" : "text-muted"),
								children: item.label
							}, item.id))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segmented, {
							value: universe,
							onChange: setUniverse,
							options: [{
								id: "conventional",
								label: "Conventional"
							}, {
								id: "islamic",
								label: "Islamic"
							}]
						})]
					}),
					(view === "rank" || view === "screen") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex min-w-0 gap-2 overflow-x-auto",
								children: PERIODS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": period === item.id,
									onClick: () => setPeriod(item.id),
									className: cn("h-11 shrink-0 rounded-full px-4 text-sm font-medium", period === item.id ? "bg-fg text-bg" : "bg-surface text-muted"),
									children: item.label
								}, item.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segmented, {
								value: lens,
								onChange: setLens,
								options: [
									{
										id: "return",
										label: "Return"
									},
									{
										id: "fee",
										label: "After fees"
									},
									{
										id: "consistency",
										label: "Consistency"
									}
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-subtle",
								children: "Money market, income, sovereign and fixed-rate figures are annualized, the way MUFAP quotes them. Equity and allocation figures are cumulative total return with payouts reinvested."
							})
						]
					}),
					view === "rank" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rankings, {
						funds: data.funds,
						universe,
						period,
						lens,
						asOf: data.asOf,
						signals,
						adviceHeadline: advice.headline,
						policyHeadline: outlook.headline,
						onOpen: setSelectedId,
						onYield: () => setView("yield"),
						onRates: () => setView("rates")
					}),
					view === "yield" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(YieldPanel, {
						funds: data.funds,
						universe,
						asOf: data.asOf,
						advice,
						signals,
						onOpen: setSelectedId,
						policyLine: outlook.sleeveLine,
						onRates: () => setView("rates")
					}),
					view === "rates" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RateOutlook, { outlook }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-subtle",
							children: [
								"Policy rate ",
								data.macro?.policyRate.toFixed(2) ?? MACRO_FALLBACK.policyRate.toFixed(2),
								"% since the",
								" ",
								formatWhen(data.macro?.lastDecisionDate ?? MACRO_FALLBACK.lastDecisionDate),
								" decision. CPI is the",
								" ",
								data.macro?.cpiMonth ?? MACRO_FALLBACK.cpiMonth,
								" print. Rupee",
								" ",
								(data.macro ?? MACRO_FALLBACK).fxLive ? "refreshed" : "saved",
								" at",
								" ",
								(data.macro ?? MACRO_FALLBACK).pkrPerUsd.toFixed(2),
								" per USD on",
								" ",
								formatWhen((data.macro ?? MACRO_FALLBACK).fxAsOf),
								". Next listed MPC date",
								" ",
								formatWhen(data.macro?.nextMeeting ?? MACRO_FALLBACK.nextMeeting),
								". Not an SBP forecast."
							]
						})]
					}),
					view === "screen" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FundScreen, {
						funds: data.funds,
						universe,
						period,
						lens,
						asOf: data.asOf,
						query,
						signals,
						groupFilter,
						amcFilter,
						riskFilter,
						minReturn,
						onGroup: setGroupFilter,
						onAmc: setAmcFilter,
						onRisk: setRiskFilter,
						onMin: setMinReturn,
						onOpen: setSelectedId,
						onSwitch: () => setUniverse(universe === "islamic" ? "conventional" : "islamic")
					}),
					view === "compare" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompareView, {
						funds: data.funds,
						ids: compareIds,
						signals,
						asOf: data.asOf,
						onRemove: (id) => setCompareIds((current) => current.filter((item) => item !== id)),
						onAdd: addCompare
					}),
					view === "holdings" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HoldingsView, {
						funds: data.funds,
						signals,
						asOf: data.asOf,
						hydrated,
						onOpen: setSelectedId
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
						className: "mt-4 border-t border-line pt-4 text-xs leading-relaxed text-subtle",
						children: [
							"Not investment advice. NAVs, offer prices, expense ratios and payout-adjusted returns follow MUFAP’s public tables. mufap.com.pk blocks automated reads, so Update pulls the same daily open dataset that mirrors those tables. Confirm a figure on",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "text-accent underline-offset-2 hover:underline",
								href: "https://www.mufap.com.pk/Industry/IndustryStatDaily?tab=1",
								children: "MUFAP"
							}),
							" ",
							"before you act. ",
							data.funds.length.toLocaleString("en-PK"),
							" funds in this tape."
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] md:hidden",
				"aria-label": "Sections",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "grid grid-cols-6",
					children: NAV.map((item) => {
						const Icon = item.icon;
						const active = view === item.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setView(item.id),
							className: cn("flex min-h-14 w-full flex-col items-center justify-center gap-1 text-xs font-medium", active ? "text-accent" : "text-muted"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								className: "size-4",
								"aria-hidden": "true"
							}), item.short]
						}) }, item.id);
					})
				})
			}),
			selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FundDrawer, {
				fund: selected,
				signal: signals.get(selected.id),
				asOf: data.asOf,
				funds: data.funds,
				signals,
				compareFull: compareIds.length >= 3 && !compareIds.includes(selected.id),
				onClose: () => setSelectedId(null),
				onCompare: () => addCompare(selected.id)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "sr-only",
				children: universeLabel
			})
		]
	});
}
function Segmented({ value, onChange, options }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "inline-flex max-w-full rounded-full bg-surface-2 p-1",
		children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			"aria-pressed": value === option.id,
			onClick: () => onChange(option.id),
			className: cn("min-h-11 rounded-full px-3 text-sm font-medium", value === option.id ? "bg-surface text-fg" : "text-muted"),
			children: option.label
		}, option.id))
	});
}
function SignalPill({ signal }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex shrink-0 items-center rounded-full px-2 py-1 text-xs font-medium", signal === "keep" && "bg-keep-bg text-up", signal === "watch" && "bg-watch-bg text-watch", signal === "move" && "bg-move-bg text-down"),
		children: SIGNAL_LABEL[signal]
	});
}
function Rankings({ funds, universe, period, lens, asOf, signals, adviceHeadline, policyHeadline, onOpen, onYield, onRates }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-1 gap-4 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: onYield,
				className: "rounded-xl border border-line bg-surface p-4 text-left",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-wide text-accent",
						children: "Cash vs sovereign"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 font-display text-2xl text-fg",
						children: adviceHeadline
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: "Open the yield panel for the medians and the rules behind this call."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: onRates,
				className: "rounded-xl border border-line bg-surface p-4 text-left",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-wide text-accent",
						children: "SBP policy rate"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 font-display text-2xl text-fg",
						children: policyHeadline
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: "Scored from inflation, the real rate, and the rupee. Open it for which sleeves benefit or decline."
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-2",
			children: BUCKETS.map((bucket) => {
				const ranked = rankFunds(funds, bucket.id, universe, period, lens, asOf);
				const top = ranked.slice(0, 5);
				const mid = medianOf(ranked.map((row) => row.metric));
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "min-w-0 rounded-xl border border-line bg-surface p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "mb-3 flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl text-fg",
							children: bucket.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted",
							children: [bucket.hint, mid != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "tabular-nums",
								children: [
									" ",
									"· median ",
									lens === "consistency" ? `${Math.round(mid)}%` : formatPct(mid)
								]
							})]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-subtle tabular-nums",
							children: [ranked.length, " ranked"]
						})]
					}), top.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "No clean print for this period."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "divide-y divide-line",
						children: top.map((row, index) => {
							const signal = signals.get(row.fund.id)?.signal ?? "watch";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onOpen(row.fund.id),
								className: "flex w-full min-w-0 items-center gap-3 py-2 text-left",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "w-5 text-sm text-subtle tabular-nums",
										children: index + 1
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block truncate text-sm font-medium text-fg",
											children: row.fund.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block truncate text-xs text-muted",
											children: shortAmc(row.fund.amc)
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-right",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: cn("block text-sm font-medium tabular-nums", row.metric < 0 ? "text-down" : "text-up"),
											children: lens === "consistency" ? `${Math.round(row.metric)}%` : formatPct(row.metric)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-xs text-subtle",
											children: metricLabel(bucket.id, lens)
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignalPill, { signal })
								]
							}) }, row.fund.id);
						})
					})]
				}, bucket.id);
			})
		})]
	});
}
function YieldPanel({ funds, universe, asOf, advice, signals, onOpen, policyLine, onRates }) {
	const maxBar = Math.max(advice.cash.ann1m ?? 0, advice.sovereign.ann1m ?? 0, 1);
	const cashTop = rankFunds(funds, "cash", universe, "1m", "return", asOf).slice(0, 3);
	const sovTop = rankFunds(funds, "sovereign", universe, "1m", "return", asOf).slice(0, 3);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-xl border border-line bg-surface p-4 md:p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-wide text-accent",
						children: universe === "islamic" ? "Islamic sleeve" : "Conventional sleeve"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 font-display text-3xl text-fg",
						children: advice.headline
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-3xl text-sm text-muted",
						children: advice.detail
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onRates,
						className: "mt-3 max-w-3xl text-left text-sm text-fg",
						children: [
							policyLine,
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-accent",
								children: "See the rate score."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 grid grid-cols-1 gap-4 md:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YieldMeter, {
							label: "Cash, 1-month annualized",
							value: advice.cash.ann1m,
							max: maxBar
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(YieldMeter, {
							label: "Sovereign, 1-month annualized",
							value: advice.sovereign.ann1m,
							max: maxBar
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-5 grid grid-cols-2 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "Cash 3M ann.",
								value: formatPct(advice.cash.ann3m)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "Sovereign 3M ann.",
								value: formatPct(advice.sovereign.ann3m)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "Cash 1Y total",
								value: formatPct(advice.cash.y1)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "Sovereign 1Y total",
								value: formatPct(advice.sovereign.y1)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "Cash median TER",
								value: formatPlainPct(advice.cash.ter)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "Sovereign median TER",
								value: formatPlainPct(advice.sovereign.ter)
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 space-y-1 text-sm text-muted",
						children: advice.because.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: line }, line))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaderList, {
					title: "Higher cash prints, latest month",
					rows: cashTop,
					signals,
					onOpen
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaderList, {
					title: "Higher sovereign prints, latest month",
					rows: sovTop,
					signals,
					onOpen
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
				className: "rounded-xl border border-line bg-surface p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
					className: "cursor-pointer text-sm font-medium text-fg",
					children: "How this call is made"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 list-disc space-y-2 pl-5 text-sm text-muted",
					children: ADVICE_RULES.map((rule) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: rule }, rule))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs text-subtle",
				children: [
					"Universe counts: ",
					advice.cash.count,
					" cash funds, ",
					advice.sovereign.count,
					" sovereign funds. Figures use medians through ",
					formatWhen(asOf),
					"."
				]
			})
		]
	});
}
function FundScreen(props) {
	const groups = [
		"all",
		...BUCKETS.map((bucket) => bucket.label),
		"Pension",
		"ETF",
		"Other"
	];
	const amcs = (0, import_react.useMemo)(() => {
		const names = /* @__PURE__ */ new Set();
		for (const fund of props.funds) if (matchesUniverse(fund, props.universe)) names.add(fund.amc);
		return [...names].sort((a, b) => shortAmc(a).localeCompare(shortAmc(b)));
	}, [props.funds, props.universe]);
	const q = props.query.trim().toLowerCase();
	const min = props.minReturn.trim() === "" ? null : Number(props.minReturn);
	const rows = props.funds.filter((fund) => matchesUniverse(fund, props.universe)).filter((fund) => {
		if (!q) return true;
		return fund.name.toLowerCase().includes(q) || fund.amc.toLowerCase().includes(q) || shortAmc(fund.amc).toLowerCase().includes(q);
	}).filter((fund) => props.groupFilter === "all" || screenGroup(fund) === props.groupFilter).filter((fund) => props.amcFilter === "all" || fund.amc === props.amcFilter).filter((fund) => props.riskFilter === "all" || riskOf(bucketOf(fund)).label === props.riskFilter).map((fund) => {
		return {
			fund,
			metric: props.lens === "consistency" ? props.signals.get(fund.id)?.score ?? null : primaryReturn(fund, props.period, props.asOf)
		};
	}).filter((row) => min == null || Number.isNaN(min) || row.metric != null && row.metric >= min).sort((a, b) => (b.metric ?? -999) - (a.metric ?? -999) || a.fund.name.localeCompare(b.fund.name));
	const otherHits = q.length === 0 ? 0 : props.funds.filter((fund) => !matchesUniverse(fund, props.universe) && (fund.name.toLowerCase().includes(q) || fund.amc.toLowerCase().includes(q))).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
						label: "Category",
						value: props.groupFilter,
						onChange: props.onGroup,
						children: groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: group,
							children: group === "all" ? "All categories" : group
						}, group))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						label: "AMC",
						value: props.amcFilter,
						onChange: props.onAmc,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "all",
							children: "All AMCs"
						}), amcs.map((amc) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: amc,
							children: shortAmc(amc)
						}, amc))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
						label: "Risk",
						value: props.riskFilter,
						onChange: props.onRisk,
						children: [
							"all",
							"Low",
							"Low–Moderate",
							"Moderate",
							"Moderate–High",
							"High",
							"Varies"
						].map((risk) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: risk,
							children: risk === "all" ? "Any risk" : risk
						}, risk))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex flex-col gap-1 text-xs text-muted",
						children: ["Min. return", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							inputMode: "decimal",
							value: props.minReturn,
							onChange: (event) => props.onMin(event.target.value),
							placeholder: props.lens === "consistency" ? "Score" : "Percent",
							className: "h-11 rounded-sm border border-line bg-surface px-3 text-sm text-fg"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted tabular-nums",
				children: [rows.length, " funds"]
			}),
			rows.length === 0 && otherHits > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: props.onSwitch,
				className: "text-left text-sm text-accent",
				children: [
					"Nothing in this universe. ",
					otherHits,
					" matches on the other side — switch."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "hidden overflow-x-auto rounded-xl border border-line bg-surface md:block",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full text-left text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "text-xs text-subtle",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
							className: "border-b border-line",
							children: [
								"Fund",
								"NAV",
								"Offer",
								"YTD",
								"1Y",
								"TER",
								"Signal"
							].map((heading) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-3 font-medium",
								children: heading
							}, heading))
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.slice(0, 80).map(({ fund }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b border-line last:border-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => props.onOpen(fund.id),
									className: "text-left",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block font-medium text-fg",
										children: fund.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs text-muted",
										children: [
											shortAmc(fund.amc),
											" · ",
											screenGroup(fund)
										]
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-2 tabular-nums",
								children: formatNav(fund.nav)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-2 tabular-nums",
								children: formatNav(fund.offer)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-2 tabular-nums",
								children: formatPct(shownReturn(fund, "ytd", props.asOf))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-2 tabular-nums",
								children: formatPct(shownReturn(fund, "1y", props.asOf))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-2 tabular-nums",
								children: formatPlainPct(fund.ter)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignalPill, { signal: props.signals.get(fund.id)?.signal ?? "watch" })
							})
						]
					}, fund.id)) })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 gap-3 md:hidden",
				children: rows.slice(0, 40).map(({ fund }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => props.onOpen(fund.id),
					className: "rounded-xl border border-line bg-surface p-4 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-start justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-medium text-fg",
							children: fund.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs text-muted",
							children: [
								shortAmc(fund.amc),
								" · ",
								screenGroup(fund),
								" · ",
								riskOf(bucketOf(fund)).label
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignalPill, { signal: props.signals.get(fund.id)?.signal ?? "watch" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "mt-3 grid grid-cols-3 gap-2 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
								label: "NAV",
								value: formatNav(fund.nav)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
								label: "Offer",
								value: formatNav(fund.offer)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
								label: "TER",
								value: formatPlainPct(fund.ter)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
								label: "YTD",
								value: formatPct(shownReturn(fund, "ytd", props.asOf))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
								label: "1Y",
								value: formatPct(shownReturn(fund, "1y", props.asOf))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
								label: props.period.toUpperCase(),
								value: formatPct(shownReturn(fund, props.period, props.asOf))
							})
						]
					})]
				}, fund.id))
			}),
			rows.length > 80 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-subtle",
				children: "Showing the first 80. Narrow the filters to see the rest."
			})
		]
	});
}
function CompareView({ funds, ids, signals, asOf, onRemove, onAdd }) {
	const chosen = ids.map((id) => funds.find((fund) => fund.id === id)).filter((fund) => Boolean(fund));
	const rows = [
		{
			label: "Category",
			values: chosen.map((fund) => screenGroup(fund))
		},
		{
			label: "Risk",
			values: chosen.map((fund) => riskOf(bucketOf(fund)).label)
		},
		{
			label: "NAV",
			values: chosen.map((fund) => formatNav(fund.nav))
		},
		{
			label: "Offer",
			values: chosen.map((fund) => formatNav(fund.offer))
		},
		{
			label: "Sale load",
			values: chosen.map((fund) => formatPlainPct(saleLoad(fund)))
		},
		{
			label: "Expense ratio",
			values: chosen.map((fund) => formatPlainPct(fund.ter))
		},
		{
			label: "1M",
			values: chosen.map((fund) => formatPct(shownReturn(fund, "1m", asOf)))
		},
		{
			label: "3M",
			values: chosen.map((fund) => formatPct(shownReturn(fund, "3m", asOf)))
		},
		{
			label: "6M",
			values: chosen.map((fund) => formatPct(shownReturn(fund, "6m", asOf)))
		},
		{
			label: "YTD",
			values: chosen.map((fund) => formatPct(shownReturn(fund, "ytd", asOf)))
		},
		{
			label: "1Y",
			values: chosen.map((fund) => formatPct(shownReturn(fund, "1y", asOf)))
		},
		{
			label: "Signal",
			values: chosen.map((fund) => SIGNAL_LABEL[signals.get(fund.id)?.signal ?? "watch"])
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FundPicker, {
			funds,
			exclude: ids,
			disabled: ids.length >= 3,
			placeholder: ids.length >= 3 ? "Three funds selected" : "Add a fund to compare",
			onPick: (fund) => onAdd(fund.id)
		}), chosen.length < 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "rounded-xl border border-line bg-surface p-4 text-sm text-muted",
			children: "Pick two or three funds. The columns line up NAV, offer price, fees and returns."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto rounded-xl border border-line bg-surface",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-max min-w-full text-left text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-b border-line",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-3 py-3 text-xs font-medium text-subtle",
						children: " "
					}), chosen.map((fund) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", {
						className: "px-3 py-3 font-medium text-fg",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block",
								children: fund.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xs font-normal text-muted",
								children: shortAmc(fund.amc)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onRemove(fund.id),
								className: "mt-1 text-xs text-accent",
								children: "Remove"
							})
						]
					}, fund.id))]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-b border-line last:border-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-3 py-2 text-xs font-medium text-muted",
						children: row.label
					}), row.values.map((value, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "px-3 py-2 tabular-nums text-fg",
						children: value
					}, `${row.label}-${chosen[index]?.id}`))]
				}, row.label)) })]
			})
		})]
	});
}
function HoldingsView({ funds, signals, asOf, hydrated, onOpen }) {
	const holdings = useAppStore((state) => state.holdings);
	const addHolding = useAppStore((state) => state.addHolding);
	const removeHolding = useAppStore((state) => state.removeHolding);
	const [amount, setAmount] = (0, import_react.useState)("100000");
	const [note, setNote] = (0, import_react.useState)(null);
	if (!hydrated) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted",
		children: "Loading saved holdings…"
	});
	const rows = holdings.map((holding) => ({
		holding,
		fund: funds.find((fund) => fund.id === holding.fundId) ?? null
	}));
	const moveAmount = rows.reduce((sum, row) => {
		if (!row.fund) return sum;
		return signals.get(row.fund.id)?.signal === "move" ? sum + row.holding.amount : sum;
	}, 0);
	const moveCount = rows.filter((row) => row.fund && signals.get(row.fund.id)?.signal === "move").length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-xl border border-line bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl text-fg",
						children: "Your holdings"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: "Saved on this device only. Each line is judged against its own category, not against a model portfolio."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-col gap-2 sm:flex-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "min-w-0 flex-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FundPicker, {
								funds,
								exclude: [],
								placeholder: "Fund you already own",
								onPick: (fund) => {
									const value = Number(amount.replace(/,/g, ""));
									if (!Number.isFinite(value) || value <= 0) {
										setNote("Enter an amount above zero.");
										return;
									}
									addHolding(fund.id, value);
									setNote(`${fund.name} added.`);
								}
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex flex-col gap-1 text-xs text-muted",
							children: ["Amount (PKR)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								inputMode: "decimal",
								value: amount,
								onChange: (event) => setAmount(event.target.value),
								className: "h-11 w-full rounded-sm border border-line bg-bg px-3 text-sm text-fg sm:w-36"
							})]
						})]
					}),
					note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: note
					})
				]
			}),
			rows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-fg",
				children: moveCount === 0 ? "Nothing is flagged as consider moving." : `${moveCount} holding${moveCount === 1 ? "" : "s"} flagged · ${formatPkr(moveAmount)} to review.`
			}),
			rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-xl border border-line bg-surface p-4 text-sm text-muted",
				children: "Add a fund and an approximate amount. You will get a keep, watch, or move read, plus peers that are currently rated keep."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-col gap-3",
				children: rows.map(({ holding, fund }) => {
					if (!fund) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-xl border border-line bg-surface p-4 text-sm",
						children: ["This fund is no longer in the latest tape.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "ml-3 text-accent",
							onClick: () => removeHolding(holding.fundId),
							children: "Remove"
						})]
					}, holding.fundId);
					const signal = signals.get(fund.id);
					const alts = topAlternatives(funds, fund, signals, asOf);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-xl border border-line bg-surface p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onOpen(fund.id),
									className: "min-w-0 text-left",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block font-medium text-fg",
										children: fund.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-sm text-muted tabular-nums",
										children: [
											formatPkr(holding.amount),
											" · ",
											screenGroup(fund),
											" · ",
											formatPct(shownReturn(fund, "1y", asOf)),
											" 1Y"
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignalPill, { signal: signal?.signal ?? "watch" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-2 space-y-1 text-sm text-muted",
								children: (signal?.reasons ?? ["No peer read yet."]).map((reason) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: reason }, reason))
							}),
							signal?.signal === "move" && alts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-sm text-fg",
								children: [
									"If you move, keep-rated peers: ",
									alts.map((alt) => alt.name).join("; "),
									"."
								]
							}),
							signal?.signal === "keep" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-fg",
								children: "No change suggested from this screen."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => removeHolding(fund.id),
								className: "mt-3 text-sm text-accent",
								children: "Remove holding"
							})
						]
					}, fund.id);
				})
			})
		]
	});
}
function FundDrawer({ fund, signal, asOf, funds, signals, compareFull, onClose, onCompare }) {
	const addHolding = useAppStore((state) => state.addHolding);
	const [amount, setAmount] = (0, import_react.useState)("100000");
	const [saved, setSaved] = (0, import_react.useState)(false);
	const bucket = bucketOf(fund);
	const yieldLike = isYieldBucket(bucket);
	const alts = topAlternatives(funds, fund, signals, asOf);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-40 flex justify-end",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "absolute inset-0 bg-overlay",
			"aria-label": "Close details",
			onClick: onClose
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "relative z-10 h-full w-full max-w-md overflow-y-auto border-l border-line bg-surface p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-accent",
							children: fund.shariah ? "Islamic" : "Conventional"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-3xl text-fg",
							children: fund.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-muted",
							children: [
								fund.amc,
								" · ",
								fund.category
							]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Close",
						className: "inline-flex size-11 items-center justify-center rounded-full border border-line",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignalPill, { signal: signal?.signal ?? "watch" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs text-muted",
							children: [
								"Score ",
								signal?.score ?? "—",
								" / 100"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs text-muted",
							children: [riskOf(bucket).label, " risk"]
						}),
						isSuspect(fund, "1m", asOf) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-watch",
							children: "Unverified 1M print"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-4 grid grid-cols-2 gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "NAV",
							value: formatNav(fund.nav)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "Offer",
							value: formatNav(fund.offer)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "Sale load",
							value: formatPlainPct(saleLoad(fund))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "Expense ratio",
							value: formatPlainPct(fund.ter)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "Management fee",
							value: formatPlainPct(fund.fee)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "Inception",
							value: fund.inception ?? "—"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "mt-4 w-full text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "text-left text-xs text-subtle",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-1 font-medium",
								children: "Window"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-1 font-medium",
								children: "Total"
							}),
							yieldLike && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-1 font-medium",
								children: "Annualized"
							})
						]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: PERIODS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-t border-line",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-2",
								children: item.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-2 tabular-nums",
								children: formatPct(fund.returns[item.id])
							}),
							yieldLike && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-2 tabular-nums",
								children: formatPct(primaryReturn(fund, item.id, asOf))
							})
						]
					}, item.id)) })]
				}),
				fund.excess1y != null && bucket === "equity" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm text-muted tabular-nums",
					children: [
						"1-year total return versus the benchmark index: ",
						formatPct(fund.excess1y),
						"."
					]
				}),
				signal?.rank1m != null && signal.rank1y != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm text-muted tabular-nums",
					children: [
						"Category rank ",
						signal.rank1m,
						" on 1 month, ",
						signal.rank1y,
						" on 1 year."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 space-y-1 text-sm text-fg",
					children: (signal?.reasons ?? []).map((reason) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: reason }, reason))
				}),
				alts.length > 0 && signal?.signal !== "keep" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm text-muted",
					children: [
						"Keep-rated peers: ",
						alts.map((alt) => alt.name).join("; "),
						"."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-col gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: compareFull,
						onClick: onCompare,
						className: "min-h-11 rounded-sm border border-line px-3 text-sm font-medium text-fg disabled:opacity-50",
						children: compareFull ? "Compare already has 3 funds" : "Add to compare"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							inputMode: "decimal",
							value: amount,
							onChange: (event) => setAmount(event.target.value),
							"aria-label": "Holding amount in PKR",
							className: "h-11 w-32 rounded-sm border border-line bg-bg px-3 text-sm"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								const value = Number(amount.replace(/,/g, ""));
								if (!Number.isFinite(value) || value <= 0) return;
								addHolding(fund.id, value);
								setSaved(true);
							},
							className: "inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-sm bg-accent px-3 text-sm font-semibold text-accent-fg",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
								className: "size-4",
								"aria-hidden": "true"
							}), saved ? "Saved to holdings" : "Add holding"]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
					className: "mt-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
						className: "cursor-pointer text-sm font-medium",
						children: "Signal rules"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 list-disc space-y-2 pl-5 text-sm text-muted",
						children: SIGNAL_RULES.map((rule) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: rule }, rule))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					className: "mt-4 inline-flex text-sm text-accent",
					href: `https://www.mufap.com.pk/Industry/IndustryStatDaily?tab=1&fundId=${fund.id}`,
					children: "Open on MUFAP"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-xs text-subtle",
					children: [
						"NAV date ",
						formatWhen(fund.asOf),
						fund.stale ? " · marked stale" : "",
						"."
					]
				})
			]
		})]
	});
}
function FundPicker({ funds, exclude, placeholder, disabled, onPick }) {
	const [text, setText] = (0, import_react.useState)("");
	const matches = (0, import_react.useMemo)(() => {
		const q = text.trim().toLowerCase();
		if (q.length < 2) return [];
		return funds.filter((fund) => !exclude.includes(fund.id)).filter((fund) => fund.name.toLowerCase().includes(q) || fund.amc.toLowerCase().includes(q) || shortAmc(fund.amc).toLowerCase().includes(q)).slice(0, 8);
	}, [
		text,
		funds,
		exclude
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			disabled,
			value: text,
			onChange: (event) => setText(event.target.value),
			placeholder,
			className: "h-11 w-full rounded-sm border border-line bg-bg px-3 text-sm text-fg placeholder:text-subtle disabled:opacity-60"
		}), matches.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "absolute z-20 mt-1 max-h-64 w-full overflow-y-auto rounded-lg border border-line bg-surface",
			children: matches.map((fund) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => {
					onPick(fund);
					setText("");
				},
				className: "flex min-h-11 w-full flex-col items-start px-3 py-2 text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm font-medium text-fg",
					children: fund.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-xs text-muted",
					children: [
						shortAmc(fund.amc),
						" · ",
						fund.shariah ? "Islamic" : "Conventional"
					]
				})]
			}) }, fund.id))
		})]
	});
}
function YieldMeter({ label, value, max }) {
	const width = value == null || value <= 0 ? 0 : Math.min(100, value / max * 100);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-1 flex items-baseline justify-between gap-3 text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-medium tabular-nums text-fg",
			children: formatPct(value)
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-2 rounded-full bg-surface-2",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-2 rounded-full bg-accent",
			style: { width: `${width}%` }
		})
	})] });
}
function LeaderList({ title, rows, signals, onOpen }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-xl border border-line bg-surface p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "text-sm font-medium text-fg",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "mt-2 divide-y divide-line",
			children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => onOpen(row.fund.id),
				className: "flex min-h-11 w-full items-center gap-3 py-2 text-left",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block truncate text-sm font-medium",
							children: row.fund.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-muted",
							children: shortAmc(row.fund.amc)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm tabular-nums text-up",
						children: formatPct(row.metric)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignalPill, { signal: signals.get(row.fund.id)?.signal ?? "watch" })
				]
			}) }, row.fund.id))
		})]
	});
}
function Stat({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-sm bg-surface-2 px-3 py-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-xs text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "text-sm font-medium tabular-nums text-fg",
			children: value
		})]
	});
}
function Mini({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "block text-xs text-subtle",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "tabular-nums text-fg",
		children: value
	})] });
}
function Select({ label, value, onChange, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "flex flex-col gap-1 text-xs text-muted",
		children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
			value,
			onChange: (event) => onChange(event.target.value),
			className: "h-11 w-full max-w-full rounded-sm border border-line bg-surface px-2 text-sm text-fg",
			children
		})]
	});
}
function shownReturn(fund, period, asOf) {
	return primaryReturn(fund, period, asOf);
}
function medianOf(values) {
	if (values.length === 0) return null;
	const sorted = [...values].sort((a, b) => a - b);
	const mid = Math.floor(sorted.length / 2);
	if (sorted.length % 2 === 0) return ((sorted[mid - 1] ?? 0) + (sorted[mid] ?? 0)) / 2;
	return sorted[mid] ?? null;
}
function Home() {
	const data = Route.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PakFundApp, { initial: data });
}
//#endregion
export { Home as component };

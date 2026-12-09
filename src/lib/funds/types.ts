import type { Macro } from "./policy";

export type { Macro };

export type Period = "1m" | "3m" | "6m" | "1y" | "ytd";

export type Fund = {
  id: string;
  name: string;
  amc: string;
  category: string;
  shariah: boolean;
  nav: number | null;
  offer: number | null;
  ter: number | null;
  fee: number | null;
  inception: string | null;
  stale: boolean;
  asOf: string | null;
  excess1y: number | null;
  returns: Record<Period, number | null>;
};

export type MarketPayload = {
  funds: Fund[];
  asOf: string | null;
  datasetUpdatedAt: string | null;
  fetchedAt: string;
  source: "live" | "cache" | "snapshot";
  warning: string | null;
  macro: Macro;
};

export type Universe = "conventional" | "islamic";

export type Lens = "return" | "fee" | "consistency";

export type BucketId =
  | "cash"
  | "sovereign"
  | "income"
  | "aggressive"
  | "fixed"
  | "allocation"
  | "equity"
  | "other";

export type SignalId = "keep" | "watch" | "move";

export type SignalResult = {
  signal: SignalId;
  score: number;
  reasons: string[];
  rank1m: number | null;
  rank1y: number | null;
};

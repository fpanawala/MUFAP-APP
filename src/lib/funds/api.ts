import { createServerFn } from "@tanstack/react-start";

export const loadMarketFn = createServerFn({ method: "GET" }).handler(async () => {
  const { loadMarket } = await import("./market.server");
  return loadMarket(false);
});

export const refreshMarketFn = createServerFn({ method: "POST" }).handler(async () => {
  const { loadMarket } = await import("./market.server");
  return loadMarket(true);
});

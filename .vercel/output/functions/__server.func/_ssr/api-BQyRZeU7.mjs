import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/api-BQyRZeU7.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var loadMarketFn_createServerFn_handler = createServerRpc({
	id: "33aa816c335657337dc63c2a7fb20c282aa9904a60134af108357cfa3f3e91a3",
	name: "loadMarketFn",
	filename: "src/lib/funds/api.ts"
}, (opts) => loadMarketFn.__executeServer(opts));
var loadMarketFn = createServerFn({ method: "GET" }).handler(loadMarketFn_createServerFn_handler, async () => {
	const { loadMarket } = await import("./market.server-cGuS4WqU.mjs");
	return loadMarket(false);
});
var refreshMarketFn_createServerFn_handler = createServerRpc({
	id: "d9dc402bee40104457edb32f0f8309b1099fa450cb114374cc19017b3b348a75",
	name: "refreshMarketFn",
	filename: "src/lib/funds/api.ts"
}, (opts) => refreshMarketFn.__executeServer(opts));
var refreshMarketFn = createServerFn({ method: "POST" }).handler(refreshMarketFn_createServerFn_handler, async () => {
	const { loadMarket } = await import("./market.server-cGuS4WqU.mjs");
	return loadMarket(true);
});
//#endregion
export { loadMarketFn_createServerFn_handler, refreshMarketFn_createServerFn_handler };

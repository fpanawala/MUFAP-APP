import { createFileRoute } from "@tanstack/react-router";
import { PakFundApp } from "@/components/pakfund-app";
import { loadMarketFn } from "@/lib/funds/api";

export const Route = createFileRoute("/")({
  loader: () => loadMarketFn(),
  pendingComponent: PendingHome,
  pendingMs: 200,
  component: Home,
});

function Home() {
  const data = Route.useLoaderData();
  return <PakFundApp initial={data} />;
}

function PendingHome() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-4 px-4 py-8">
      <p className="font-display text-3xl text-fg">PakFund</p>
      <p className="text-sm text-muted">Loading the latest MUFAP figures…</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="h-40 rounded-xl bg-surface-2" />
        <div className="h-40 rounded-xl bg-surface-2" />
        <div className="h-40 rounded-xl bg-surface-2" />
        <div className="h-40 rounded-xl bg-surface-2" />
      </div>
    </main>
  );
}

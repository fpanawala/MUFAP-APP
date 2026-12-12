import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, InfoSection } from "@/components/info-page";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms · PakFund Screener" },
      {
        name: "description",
        content: "Terms for using PakFund Screener. Not investment advice. Figures can be delayed.",
      },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <InfoPage kicker="Legal" title="Terms and conditions">
      <p>These terms apply to the PakFund Screener website and the Android app. They were last updated on 10 Dec 2026. Using the app means you accept them.</p>

      <InfoSection title="Not investment advice">
        <p>
          Rankings, keep or move signals, the cash-versus-sovereign line, and the policy-rate score are
          calculations on published numbers. They are not a recommendation from an adviser, not an offer of
          units, and not a research report under the securities laws. Past return is not a forecast. You decide,
          or you ask a licensed person.
        </p>
      </InfoSection>

      <InfoSection title="Figures can be wrong or late">
        <p>
          NAVs, offers, expense ratios, and returns follow MUFAP’s public tables by way of a daily open dataset,
          because the MUFAP site often blocks automated reads. A number can be stale, mis-classified, or
          annualized in a way that flatters a short window. Confirm the live figure on MUFAP, and the offering
          document, before you act. The policy-rate page uses published inflation and policy prints plus a rupee
          reference. It is a rules score, not the State Bank’s decision.
        </p>
      </InfoSection>

      <InfoSection title="No dealing">
        <p>
          PakFund does not accept subscriptions, redemptions, or payments. Nothing here creates a client
          relationship with an asset management company, with MUFAP, or with the State Bank of Pakistan. Those
          names are used only to describe public sources.
        </p>
      </InfoSection>

      <InfoSection title="Your holdings">
        <p>
          Amounts you type stay on your device. We do not promise that a saved list will survive a new phone, a
          cleared browser, or a reinstall.
        </p>
      </InfoSection>

      <InfoSection title="Acceptable use">
        <p>
          Do not scrape the app in a way that degrades it, and do not present its output as an official MUFAP or
          SBP release. The interface and the explanatory text are ours. The underlying fund figures remain the
          publishers’.
        </p>
      </InfoSection>

      <InfoSection title="Liability">
        <p>
          The app is provided as-is. To the extent the law allows, we are not liable for a dealing loss, a missed
          price, or a decision you take from a screen. Nothing in these terms limits a right that Pakistani law
          does not let us limit.
        </p>
      </InfoSection>
    </InfoPage>
  );
}

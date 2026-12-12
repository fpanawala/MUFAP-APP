import { createFileRoute, Link } from "@tanstack/react-router";
import { InfoPage, InfoSection } from "@/components/info-page";
import { developer } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About · PakFund Screener" },
      {
        name: "description",
        content: "What PakFund Screener is, where the figures come from, and what it refuses to do.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <InfoPage kicker="About" title="About PakFund Screener">
      <p>
        PakFund Screener is an independent reader for Pakistan’s open-end mutual funds. It ranks conventional and
        Islamic funds, compares cash with sovereign, and writes the fee and load math in plain language.
      </p>

      <InfoSection title="Who made it">
        <p>
          Developed by {developer.name}. The public profile is on{" "}
          <a className="text-accent" href={developer.linkedin} rel="noreferrer">
            LinkedIn
          </a>
          . This is not a company, and it does not publish a personal email address.
        </p>
      </InfoSection>

      <InfoSection title="What it is not">
        <p>
          It is not MUFAP, not an asset management company, not a bank, and not the State Bank of Pakistan. It
          does not sell units and it does not hold your money. A signal that says “keep” is a comparison with
          peer funds, not a personal recommendation.
        </p>
      </InfoSection>

      <InfoSection title="Where the numbers come from">
        <p>
          Daily NAVs, offer prices, expense ratios, and payout-adjusted returns follow MUFAP’s published industry
          summary. The MUFAP website often blocks automated reads, so the Update button pulls a public daily
          dataset that mirrors those tables, then falls back to a saved snapshot if the pull fails. The rate page
          uses the latest published policy rate and CPI we have checked, plus a live rupee reference when the
          refresh succeeds. Each screen shows the date on the figures.
        </p>
      </InfoSection>

      <InfoSection title="How to read it">
        <p>
          The <Link to="/guide" className="text-accent">guide</Link> explains NAV, the sale load, the expense
          ratio, and why a one-month number should not be treated as a yearly yield. The{" "}
          <Link to="/terms" className="text-accent">terms</Link> say the same thing as a limit: check MUFAP
          before you act.
        </p>
      </InfoSection>

      <InfoSection title="The Android app">
        <p>
          The Play package is this website installed as an app. It uses the same pages. Advertising slots, if the
          website has any, are switched off inside the installed app. Privacy details are on the{" "}
          <Link to="/privacy" className="text-accent">privacy policy</Link>.
        </p>
      </InfoSection>
    </InfoPage>
  );
}

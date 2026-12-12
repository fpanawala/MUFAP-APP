import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, InfoSection } from "@/components/info-page";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy policy · PakFund Screener" },
      {
        name: "description",
        content: "What PakFund Screener stores on your device, and what it does not collect.",
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <InfoPage kicker="Legal" title="Privacy policy">
      <p>This policy describes the PakFund Screener site and the Android app wrapped around it. It was last updated on 10 Dec 2026.</p>

      <InfoSection title="What this app is">
        <p>
          PakFund is a reader of publicly published mutual-fund figures. It does not open accounts, take
          investments, or connect to your bank. You do not sign in to use the screener.
        </p>
      </InfoSection>

      <InfoSection title="What stays on your device">
        <p>
          Holdings you type, the light or dark theme, and the auto-refresh choice are saved in local storage in
          your browser. They are not sent to a PakFund account, because there is no account. Clearing the site
          data deletes them. A “source=app” flag may be stored for the browser session so the installed app can
          hide advertising slots. That flag is not a profile.
        </p>
      </InfoSection>

      <InfoSection title="What the server receives">
        <p>
          Opening the screener loads fund tables from a public daily dataset that mirrors MUFAP’s published
          numbers, and a public rupee reference for the policy-rate page. Those requests contain ordinary
          connection data such as an IP address, which the host and the data source may log for security. PakFund
          does not add your name, phone number, or a list of your holdings to those requests.
        </p>
        <p>
          The contact form does not upload your message to PakFund. It opens a GitHub issue in your own browser,
          or sends you to the LinkedIn profile if that issue list is not connected yet. Nothing is emailed.
        </p>
      </InfoSection>

      <InfoSection title="Advertising">
        <p>
          If an AdSense unit is ever placed on the public website, it is not rendered when the app is installed:
          standalone display, a Trusted Web Activity, or a launch with ?source=app. AdSense, on the website only,
          would use Google’s own cookies and would be governed by Google’s policy. The Android app is built so
          those slots do not run.
        </p>
      </InfoSection>

      <InfoSection title="What we do not do">
        <p>
          We do not sell personal information. We do not ask for CNIC, bank details, or a portfolio statement.
          The app is not directed at children.
        </p>
      </InfoSection>

      <InfoSection title="Your choices">
        <p>
          You can withhold holdings by not using the Mine tab. You can delete saved holdings inside the app, or
          clear site data in the browser. Questions about this policy go through the contact page.
        </p>
      </InfoSection>
    </InfoPage>
  );
}

import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, InfoSection } from "@/components/info-page";
import { contactRepo, developer } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact · PakFund Screener" },
      {
        name: "description",
        content: "Contact PakFund Screener through a GitHub issue. No personal email is published.",
      },
    ],
  }),
  component: ContactPage,
});

function issueUrl(name: string, email: string, message: string): string | null {
  if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(contactRepo)) return null;
  const title = `PakFund · ${name}`;
  const reply = email ? `Reply email (only if wanted): ${email}` : "No reply email was given.";
  const body = `${message}\n\nFrom: ${name}\n${reply}`;
  return `https://github.com/${contactRepo}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
}

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [note, setNote] = useState<string | null>(null);
  const ready = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(contactRepo);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();
    if (cleanName.length < 2 || cleanMessage.length < 10) {
      setNote("Add your name and at least a short message.");
      return;
    }
    if (cleanEmail && !cleanEmail.includes("@")) {
      setNote("Leave the email blank, or type a real one.");
      return;
    }
    const url = issueUrl(cleanName, cleanEmail, cleanMessage);
    if (!url) {
      setNote("The GitHub issue list is not connected yet, so nothing was sent. Use the LinkedIn profile instead.");
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
    setNote("GitHub should open with a new issue. Submit it there if it looks right. Nothing was emailed.");
  }

  return (
    <InfoPage kicker="Contact" title="Contact">
      <p>
        Developed by {developer.name}. There is no personal email on this app. Notes wait as{" "}
        {ready ? (
          <a className="text-accent" href={`https://github.com/${contactRepo}/issues`} rel="noreferrer">
            GitHub issues
          </a>
        ) : (
          "GitHub issues"
        )}{" "}
        until they are read. For a direct hello, use{" "}
        <a className="text-accent" href={developer.linkedin} rel="noreferrer">
          LinkedIn
        </a>
        .
      </p>
      <InfoSection title="Write">
        <form onSubmit={onSubmit} className="flex flex-col gap-3">
          <label className="flex flex-col gap-1 text-sm text-fg">
            Name
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoComplete="name"
              className="h-11 rounded-sm border border-line bg-surface px-3 text-sm text-fg"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm text-fg">
            Email, only if you want a reply
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              className="h-11 rounded-sm border border-line bg-surface px-3 text-sm text-fg"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm text-fg">
            Message
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              rows={5}
              className="rounded-sm border border-line bg-surface px-3 py-2 text-sm text-fg"
            />
          </label>
          <button type="submit" className="h-11 rounded-sm bg-accent px-4 text-sm font-semibold text-accent-fg">
            {ready ? "Open a GitHub issue" : "Send"}
          </button>
          {note && <p className="text-sm text-fg">{note}</p>}
        </form>
      </InfoSection>
      <InfoSection title="What to include">
        <p>
          For a wrong NAV, name the fund and the date on the screen. MUFAP and the AMC remain the source of
          record. PakFund cannot change a unit price.
        </p>
      </InfoSection>
    </InfoPage>
  );
}

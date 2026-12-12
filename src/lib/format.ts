export function formatWhen(iso: string | null, withTime = false): string {
  if (!iso) return "—";
  const hasTime = withTime || iso.includes("T");
  const date = new Date(hasTime ? iso : `${iso}T12:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  const formatted = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Karachi",
    ...(hasTime ? { hour: "numeric", minute: "2-digit", hour12: true } : {}),
  }).format(date);
  return formatted.replace(/\bam\b/i, "AM").replace(/\bpm\b/i, "PM");
}

export function formatPct(value: number | null, digits = 2): string {
  if (value == null || !Number.isFinite(value)) return "—";
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(digits)}%`;
}

export function formatPlainPct(value: number | null, digits = 2): string {
  if (value == null || !Number.isFinite(value)) return "—";
  return `${value.toFixed(digits)}%`;
}

export function formatNav(value: number | null): string {
  if (value == null || !Number.isFinite(value)) return "—";
  return value.toLocaleString("en-PK", { minimumFractionDigits: 2, maximumFractionDigits: 4 });
}

export function formatPkr(value: number): string {
  return `PKR ${value.toLocaleString("en-PK", { maximumFractionDigits: 0 })}`;
}

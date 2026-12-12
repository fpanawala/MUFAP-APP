const SHELL_KEY = "pakfund-shell";

function querySource(): string {
  try {
    return new URLSearchParams(window.location.search).get("source")?.toLowerCase() ?? "";
  } catch {
    return "";
  }
}

/** True inside an installed PWA, a Trusted Web Activity, or a ?source=app launch. */
export function isAppShell(): boolean {
  if (typeof window === "undefined") return false;
  try {
    if (document.documentElement.dataset.appShell === "app") return true;
    if (sessionStorage.getItem(SHELL_KEY) === "1") return true;
  } catch {
    /* private mode */
  }
  const source = querySource();
  if (source === "app" || source === "twa") return true;
  const modes = ["standalone", "fullscreen", "minimal-ui", "window-controls-overlay"];
  if (modes.some((mode) => window.matchMedia(`(display-mode: ${mode})`).matches)) return true;
  if ("standalone" in navigator && (navigator as Navigator & { standalone?: boolean }).standalone === true) {
    return true;
  }
  if (document.referrer.startsWith("android-app://")) return true;
  return false;
}

export function markAppShell(): void {
  if (!isAppShell()) return;
  try {
    sessionStorage.setItem(SHELL_KEY, "1");
    document.documentElement.dataset.appShell = "app";
  } catch {
    /* ignore */
  }
}

import { useEffect } from "react";
import { isAppShell, markAppShell } from "@/lib/app-shell";

function stripAds() {
  document
    .querySelectorAll(
      "ins.adsbygoogle, iframe[src*='googlesyndication'], iframe[id^='google_ads'], script[src*='pagead2.googlesyndication']",
    )
    .forEach((node) => node.remove());
}

function registerWorker() {
  if (!("serviceWorker" in navigator)) return;
  if (window.self !== window.top) return;
  const host = window.location.hostname;
  if (host === "localhost" || host === "127.0.0.1") return;
  navigator.serviceWorker.register("/sw.js").catch(() => undefined);
}

/** Marks the Android/PWA shell, blocks AdSense there, and registers the service worker on the public site. */
export function ShellGuard() {
  useEffect(() => {
    markAppShell();
    registerWorker();
    if (!isAppShell()) return;
    stripAds();
    const observer = new MutationObserver(stripAds);
    observer.observe(document.documentElement, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);
  return null;
}

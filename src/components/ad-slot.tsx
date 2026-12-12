import { useEffect, useState } from "react";
import { isAppShell } from "@/lib/app-shell";
import { cn } from "@/lib/utils";

/**
 * The only place an AdSense unit may be rendered.
 * It stays unmounted in a PWA, Trusted Web Activity, or ?source=app launch.
 */
export function AdSlot({
  client,
  slot,
  className,
}: {
  client?: string;
  slot?: string;
  className?: string;
}) {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    setAllowed(Boolean(client && slot) && !isAppShell());
  }, [client, slot]);

  if (!allowed || !client || !slot) return null;

  return (
    <ins
      className={cn("adsbygoogle", className)}
      style={{ display: "block" }}
      data-ad-client={client}
      data-ad-slot={slot}
    />
  );
}

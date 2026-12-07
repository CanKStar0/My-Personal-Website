"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const SplashCursor = dynamic(() => import("@/components/SplashCursor"), {
  ssr: false,
});

export function SiteEffects() {
  const pathname = usePathname();
  const isDemoRoute = pathname?.startsWith("/demo") ?? false;
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (isDemoRoute) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const enable = () => setEnabled(true);
    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const idleId = idleWindow.requestIdleCallback?.(enable, { timeout: 1500 });
    const timeoutId = idleId === undefined ? window.setTimeout(enable, 1500) : undefined;

    window.addEventListener("pointermove", enable, { once: true, passive: true });
    window.addEventListener("touchstart", enable, { once: true, passive: true });

    return () => {
      if (idleId !== undefined) idleWindow.cancelIdleCallback?.(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      window.removeEventListener("pointermove", enable);
      window.removeEventListener("touchstart", enable);
    };
  }, [isDemoRoute]);

  if (isDemoRoute || !enabled) return null;

  return (
    <SplashCursor
      SIM_RESOLUTION={96}
      DYE_RESOLUTION={512}
      DENSITY_DISSIPATION={1.8}
      PRESSURE={0.2}
      PRESSURE_ITERATIONS={8}
      CURL={8}
      SPLAT_RADIUS={0.22}
      SPLAT_FORCE={5500}
      SHADING={false}
      COLOR_UPDATE_SPEED={11}
      MAX_DEVICE_PIXEL_RATIO={1}
      IDLE_FPS={20}
      IDLE_TIMEOUT={4000}
      COLOR="#9e0a2b"
    />
  );
}

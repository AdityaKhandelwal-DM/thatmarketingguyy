"use client";

import { useEffect, useRef } from "react";

// DesignRush "Review us" badge (agency 140385). Their official embed script only runs on
// DOMContentLoaded, which misses client-side navigations, so this fetches the same widget
// HTML from their public API after the page is idle. The space is reserved up front
// (188×74) so nothing shifts when it loads. Without JS, the plain link below still works.
const PROFILE_URL = "https://www.designrush.com/agency/profile/that-marketing-guyy#reviews";
const WIDGET_URL = "https://www.designrush.com/api/widgets/agency-reviews?agency_id=140385&style=dark";

export default function DesignRushBadge() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || el.dataset.loaded) return;
    el.dataset.loaded = "true";
    const ctrl = new AbortController();
    const load = () =>
      fetch(WIDGET_URL, { signal: ctrl.signal })
        .then((r) => (r.ok ? r.text() : Promise.reject(r.status)))
        .then((html) => {
          if (ref.current) ref.current.innerHTML = html;
        })
        .catch(() => {});
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(load);
    else setTimeout(load, 1500);
    return () => ctrl.abort();
  }, []);

  return (
    <div ref={ref} className="w-[188px] h-[74px]" aria-label="DesignRush agency reviews">
      <a
        href={PROFILE_URL}
        target="_blank"
        rel="noopener"
        className="flex h-full w-full items-center justify-center rounded border border-white/20 text-[12px] font-semibold tracking-wide text-white/80 hover:text-white"
      >
        Review us on DesignRush
      </a>
    </div>
  );
}

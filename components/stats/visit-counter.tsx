"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { COUNTED_FILTERS } from "@/lib/stats/events";
import { enableTracking, track } from "@/lib/stats/track";

/** Set when someone gets here from outside the site, rather than by reloading or following our own links. */
function getArrival(params: URLSearchParams) {
  const [navigation] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  if (navigation && navigation.type !== "navigate") return undefined;
  const referrer = document.referrer ? new URL(document.referrer).hostname : "";
  if (referrer === location.hostname) return undefined;
  return { referrer, campaign: params.get("utm_source") ?? "" };
}

/** Counts pages, searches and official links without cookies or anything stored in the browser. */
export function VisitCounter() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastPath = useRef<string>(undefined);
  const seenFilters = useRef(new Set<string>());

  useEffect(() => {
    enableTracking();
    if (lastPath.current === pathname) return;
    const arrival = lastPath.current === undefined ? getArrival(new URLSearchParams(location.search)) : undefined;
    lastPath.current = pathname;
    track({ type: "pagina", path: pathname, arrival });
  }, [pathname]);

  useEffect(() => {
    const filters: string[] = [];
    for (const [param, name] of Object.entries(COUNTED_FILTERS)) {
      const value = searchParams.get(param);
      const filter = `${name}:${value}`;
      // Once per page load, so trying filters on and off doesn't inflate them.
      if (!value || seenFilters.current.has(filter)) continue;
      seenFilters.current.add(filter);
      filters.push(filter);
    }
    if (filters.length > 0) track({ type: "busqueda", filters });
  }, [searchParams]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.button > 1 || !(event.target instanceof Element)) return;
      const slug = event.target.closest<HTMLElement>("a[data-official]")?.dataset.official;
      if (slug) track({ type: "oficial", slug });
    }
    document.addEventListener("click", onClick);
    document.addEventListener("auxclick", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("auxclick", onClick);
    };
  }, []);

  return null;
}

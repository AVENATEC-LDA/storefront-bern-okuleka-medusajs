"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { regionCookieName, regionStorageKey } from "@/lib/storefront/region-storage";
import type { StoreRegion } from "@/types/storefront";

type RegionContextValue = {
  region: StoreRegion | null;
  regionId?: string;
  setRegion: (region: StoreRegion) => void;
};

const RegionContext = createContext<RegionContextValue | null>(null);

function persistRegionId(regionId: string) {
  try {
    window.localStorage.setItem(regionStorageKey, regionId);
  } catch {
    // Storage can be blocked in private mode.
  }

  document.cookie = `${regionCookieName}=${encodeURIComponent(regionId)}; path=/; max-age=31536000; samesite=lax`;
}

export function RegionProvider({ children, initialRegion }: { children: React.ReactNode; initialRegion: StoreRegion | null }) {
  const [region, setRegionState] = useState<StoreRegion | null>(initialRegion);

  useEffect(() => {
    if (initialRegion?.id) persistRegionId(initialRegion.id);
  }, [initialRegion]);

  const value = useMemo<RegionContextValue>(
    () => ({
      region,
      regionId: region?.id,
      setRegion: (nextRegion) => {
        setRegionState(nextRegion);
        persistRegionId(nextRegion.id);
      }
    }),
    [region]
  );

  return <RegionContext.Provider value={value}>{children}</RegionContext.Provider>;
}

export function useRegion() {
  const context = useContext(RegionContext);
  if (!context) throw new Error("useRegion must be used within RegionProvider");
  return context;
}

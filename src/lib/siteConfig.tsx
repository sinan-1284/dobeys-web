import { useSyncExternalStore } from "react";

export type NewsItem = { date: string; tag: string; title: string; desc: string };
export type SiteConfig = {
  ip: string;
  discord: string;
  news: NewsItem[];
};

export const DEFAULT_CONFIG: SiteConfig = {
  ip: "165.101.250.161:7007",
  discord: "https://discord.gg/z5MkNyTDW",
  news: [
    { date: "May 05, 2026", tag: "Update", title: "RGC is formed", desc: "The Roleplay Governance Council (RGC) has officially been established to oversee community decisions." },
    { date: "May 05, 2026", tag: "Launch", title: "New V2 is launched", desc: "Dobeys RolePlay V2 is now live with massive improvements, new systems and a fresh economy." },
  ],
};

const KEY = "dobeys.siteConfig";
const listeners = new Set<() => void>();

function read(): SiteConfig {
  if (typeof window === "undefined") return DEFAULT_CONFIG;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULT_CONFIG;
    return { ...DEFAULT_CONFIG, ...JSON.parse(raw) };
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_CONFIG,
      ...parsed,
      // Ensure we have a valid array even if storage was corrupted
      news: Array.isArray(parsed.news) ? parsed.news : DEFAULT_CONFIG.news,
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export function setSiteConfig(cfg: SiteConfig) {
  localStorage.setItem(KEY, JSON.stringify(cfg));
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => { if (e.key === KEY) cb(); };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useSiteConfig(): SiteConfig {
  return useSyncExternalStore(subscribe, read, () => DEFAULT_CONFIG);
}

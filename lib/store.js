"use client";

// Tiny localStorage store shared by studio / history / billing screens.
// Replace with your API calls — the shape of the records is what the UI reads.

const KEY = "vaani.renders";

export function getRenders() {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(window.localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveRender(render) {
  if (typeof window === "undefined") return [];
  const all = [render, ...getRenders()].slice(0, 60);
  try {
    window.localStorage.setItem(KEY, JSON.stringify(all));
  } catch {}
  return all;
}

export function deleteRender(id) {
  if (typeof window === "undefined") return [];
  const all = getRenders().filter((r) => r.id !== id);
  try {
    window.localStorage.setItem(KEY, JSON.stringify(all));
  } catch {}
  return all;
}

export function clearRenders() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(KEY);
  } catch {}
}

export function formatDuration(chars) {
  const seconds = Math.max(2, Math.round(chars / 14));
  return `0:${String(seconds).padStart(2, "0")}`;
}

export function timeAgo(iso) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.round(diff / 60000);
  if (mins < 1) return "abhi abhi";
  if (mins < 60) return `${mins} min pehle`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs} ghante pehle`;
  return `${Math.round(hrs / 24)} din pehle`;
}

// Simple wrapper around localStorage with namespace + fallbacks
const NS = "ptp_v1";

export function save(key, value) {
  try {
    localStorage.setItem(`${NS}:${key}`, JSON.stringify(value));
  } catch (e) {
    console.warn("save failed", e);
  }
}

export function load(key, fallback) {
  try {
    const raw = localStorage.getItem(`${NS}:${key}`);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (e) {
    console.warn("load failed", e);
    return fallback;
  }
}

export function reset() {
  Object.keys(localStorage)
    .filter((k) => k.startsWith(NS + ":"))
    .forEach((k) => localStorage.removeItem(k));
}

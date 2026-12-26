import data from "./course.json" with { type: "json" };
export const skills = [
    "Grammar",
    "Vocabulary",
    "Pronunciation",
    "Listening",
    "Speaking",
    "Reading",
    "Writing",
  ],
  mins = [10, 8, 7, 10, 10, 8, 7];
export const days = data.map((d) => ({
  ...d,
  activities: skills.map((name, i) => ({ name, time: mins[i] })),
}));
export const norm = (x) => x.toLowerCase().replace(/[^a-z0-9']/g, "");
export const date = (t = Date.now()) =>
  new Date(t - new Date(t).getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
export function schedule(card, ok, now = Date.now()) {
  const step = ok ? Math.min((card?.step || 0) + 1, 5) : 0;
  return { step, due: now + [1, 1, 3, 7, 14, 30][step] * 86400000 };
}
export const count = (s, n) =>
  skills.filter((_, i) => s.done[n + "-" + i]).length;
export const stamp = (n) =>
  [Math.floor(n / 60), n % 60].map((v) => String(v).padStart(2, "0")).join(":");

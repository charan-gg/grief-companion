// src/utils/quotes.js
const QUOTES = [
  "Every emotion is valid — let yourself feel it fully.",
  "Healing takes time — be patient with yourself.",
  "You are doing your best, and that is enough.",
  "Even small steps forward are progress.",
  "Storms make trees take deeper roots.",
  "Be gentle with yourself — you're growing every day.",
  "Peace begins when expectation ends.",
  "Sometimes rest is the most productive thing you can do.",
  "You’ve survived 100% of your hardest days so far.",
  "Breathe. You’re exactly where you need to be right now."
];

export function randomQuote() {
  const i = Math.floor(Math.random() * QUOTES.length);
  return QUOTES[i];
}

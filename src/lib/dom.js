// Shared DOM helpers with no dependencies, so every engine module can
// bind its handlers at load time regardless of import order.
export const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export let started = false;
export function setStarted(v) { started = v; }
export const $ = function (id) { return document.getElementById(id); };
export function fmt(n) { return Math.round(n).toLocaleString("en-US"); }

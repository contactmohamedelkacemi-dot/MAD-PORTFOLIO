// Canvas sizing: logical game coordinates stay exactly as in the artifact,
// while the backing store scales with devicePixelRatio for sharp phone rendering.
export function fitCanvas(canvas, logicalWidth, logicalHeight) {
  const dpr = Math.min(1.5, window.devicePixelRatio || 1);
  canvas.width = Math.round(logicalWidth * dpr);
  canvas.height = Math.round(logicalHeight * dpr);
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

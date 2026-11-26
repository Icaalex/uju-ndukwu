import { useEffect, useRef } from "react";

// Dot-matrix portrait. Reads /me.jpg from the public folder; if it is missing,
// a soft silhouette is drawn instead. Characters brighten near the cursor.
const COLS = 76, ROWS = 64, CW = 6, CH = 10;
const RAMP = " .:-=+*#%@";
const LEVELS = 12;
const INVERT = false; // set true if your photo has a LIGHT background
const DIM = "rgba(255,178,36,0.10)";
const HOT = "rgb(255,243,214)";
const AMBER = Array.from({ length: LEVELS }, (_, i) =>
  `rgba(255,178,36,${(0.2 + 0.8 * (i / (LEVELS - 1))).toFixed(2)})`);

function sample(img) {
  const c = document.createElement("canvas");
  c.width = COLS; c.height = ROWS;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.fillStyle = "#000"; g.fillRect(0, 0, COLS, ROWS);
  if (img) {
    // cover-fit in physical pixels (cells are taller than wide), anchored near the top
    const s = Math.max((COLS * CW) / img.width, (ROWS * CH) / img.height);
    const gw = (s * img.width) / CW, gh = (s * img.height) / CH;
    g.drawImage(img, (COLS - gw) / 2, (ROWS - gh) * 0.12, gw, gh);
  } else {
    const blob = (cx, cy, rx, ry, a) => {
      g.save(); g.translate(cx * COLS, cy * ROWS); g.scale(rx * COLS, ry * ROWS);
      const r = g.createRadialGradient(0, 0, 0, 0, 0, 1);
      r.addColorStop(0, `rgba(255,255,255,${a})`); r.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = r; g.beginPath(); g.arc(0, 0, 1, 0, Math.PI * 2); g.fill(); g.restore();
    };
    blob(0.5, 0.36, 0.2, 0.24, 0.95); blob(0.5, 1.0, 0.46, 0.4, 0.8);
  }
  const d = g.getImageData(0, 0, COLS, ROWS).data;
  const out = new Float32Array(COLS * ROWS);
  for (let i = 0; i < out.length; i++) {
    let l = (0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2]) / 255;
    if (INVERT) l = 1 - l;
    out[i] = Math.min(1, Math.max(0, (l - 0.12) * 1.35));
  }
  return out;
}

export default function Ascii({ src = "/me.jpg" }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current, ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = COLS * CW * dpr; canvas.height = ROWS * CH * dpr;
    ctx.scale(dpr, dpr);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let field = null, rows = reduce ? ROWS : 0, ptr = null, raf = 0, queued = false, alive = true;

    const draw = () => {
      ctx.clearRect(0, 0, COLS * CW, ROWS * CH);
      ctx.font = `${CH}px "IBM Plex Mono", monospace`;
      ctx.textBaseline = "top";
      const R = 10, lim = Math.min(rows, ROWS);
      for (let y = 0; y < lim; y++) for (let x = 0; x < COLS; x++) {
        let b = field[y * COLS + x], hot = false;
        if (ptr) {
          const d = Math.hypot(x - ptr.x, (y - ptr.y) * (CH / CW));
          if (d < R) { const k = 1 - d / R; b = Math.min(1, b + k * 0.55); hot = k > 0.55; }
        }
        if (b < 0.05) { ctx.fillStyle = DIM; ctx.fillText(".", x * CW, y * CH); continue; }
        ctx.fillStyle = hot ? HOT : AMBER[Math.round(b * (LEVELS - 1))];
        ctx.fillText(RAMP[Math.round(b * (RAMP.length - 1))], x * CW, y * CH);
      }
    };
    const redraw = () => {
      if (queued || !field) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; draw(); });
    };
    // the one load-in moment: the portrait scans in from the top
    const scan = () => { rows += 2.4; draw(); if (rows < ROWS) raf = requestAnimationFrame(scan); };
    const start = (img) => {
      if (!alive) return;
      field = sample(img);
      reduce ? draw() : scan();
    };

    const move = (e) => {
      const r = canvas.getBoundingClientRect();
      ptr = { x: ((e.clientX - r.left) / r.width) * COLS, y: ((e.clientY - r.top) / r.height) * ROWS };
      redraw();
    };
    const leave = () => { ptr = null; redraw(); };
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);

    const img = new Image();
    img.onload = () => start(img);
    img.onerror = () => start(null);
    const fontReady = document.fonts ? document.fonts.load(`${CH}px "IBM Plex Mono"`) : Promise.resolve();
    fontReady.catch(() => {}).then(() => { img.src = src; });

    return () => {
      alive = false; cancelAnimationFrame(raf);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, [src]);

  return <canvas ref={ref} className="ascii" role="img" aria-label="Dot-matrix portrait of Uju Ndukwu" />;
}

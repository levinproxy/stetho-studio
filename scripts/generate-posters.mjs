/**
 * Generates cinematic SVG poster placeholders for the portfolio.
 *
 * Deterministic (no randomness) so posters are stable across runs.
 * Run: node scripts/generate-posters.mjs
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "images", "posters");
mkdirSync(outDir, { recursive: true });

const BLUE_SOFT = "#6e76ff";
const BLUE_CORE = "#1717f2";
const RED = "#f70101";

/** Each motif is a subtle, stroke-based composition — never loud. */
function motif(kind, w, h) {
  switch (kind) {
    case "ecg": {
      const y = h * 0.62;
      const beat = (offset, opacity, width) => `
  <path d="M ${w * 0.06} ${y + offset} H ${w * 0.32} l ${w * 0.022} ${-h * 0.055} l ${w * 0.028} ${h * 0.11} l ${w * 0.026} ${-h * 0.085} l ${w * 0.018} ${h * 0.03} H ${w * 0.6} l ${w * 0.016} ${-h * 0.035} l ${w * 0.022} ${h * 0.07} l ${w * 0.02} ${-h * 0.05} H ${w * 0.94}"
        stroke="${BLUE_SOFT}" stroke-opacity="${opacity}" stroke-width="${width}"
        fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
      return beat(0, 0.55, 4) + beat(38, 0.15, 3);
    }
    case "rings": {
      const cx = w * 0.72;
      const cy = h * 0.4;
      const radii = [90, 150, 210, 280, 360];
      const circles = radii
        .map(
          (r, i) => `
  <circle cx="${cx}" cy="${cy}" r="${r}" stroke="#ffffff" stroke-opacity="${0.13 - i * 0.02}" stroke-width="2" fill="none" ${i === 2 ? 'stroke-dasharray="4 12"' : ""}/>`,
        )
        .join("");
      return (
        circles +
        `
  <circle cx="${cx}" cy="${cy}" r="120" stroke="${BLUE_SOFT}" stroke-opacity="0.5" stroke-width="3" fill="none" stroke-dasharray="220 533" stroke-linecap="round"/>`
      );
    }
    case "wave": {
      const cy = h * 0.5;
      const amp = h * 0.055;
      const line = (phase, opacity, width, color) => {
        let d = "";
        const x0 = w * 0.06;
        const x1 = w * 0.94;
        const step = (x1 - x0) / 140;
        for (let x = x0; x <= x1; x += step) {
          const y = cy + Math.sin(phase + (x / w) * Math.PI * 5) * amp;
          d += x === x0 ? `M ${x.toFixed(1)} ${y.toFixed(1)}` : ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
        }
        return `
  <path d="${d}" stroke="${color}" stroke-opacity="${opacity}" stroke-width="${width}" fill="none" stroke-linecap="round"/>`;
      };
      return line(0, 0.16, 3, "#ffffff") + line(1.1, 0.5, 4, BLUE_SOFT);
    }
    case "beam": {
      const cx = w * 0.55;
      const cy = h * 0.42;
      return `
  <g transform="rotate(-28 ${cx} ${cy})">
    <rect x="${cx - 34}" y="${cy - h}" width="68" height="${h * 2.2}" fill="url(#beamg)" opacity="0.5"/>
    <rect x="${cx + 52}" y="${cy - h}" width="22" height="${h * 2.2}" fill="url(#beamg)" opacity="0.3"/>
  </g>`;
    }
    case "grid": {
      const horizon = h * 0.42;
      const cx = w * 0.5;
      const bottom = h * 0.98;
      let out = "";
      for (let k = 0; k <= 12; k++) {
        const xb = (k / 12) * w;
        const xt = cx + (xb - cx) * 0.1;
        out += `
  <line x1="${xb.toFixed(1)}" y1="${bottom}" x2="${xt.toFixed(1)}" y2="${horizon}" stroke="#ffffff" stroke-opacity="0.08" stroke-width="2"/>`;
      }
      for (const t of [0.12, 0.26, 0.42, 0.6, 0.8, 1.0]) {
        const y = horizon + (bottom - horizon) * t;
        out += `
  <line x1="${w * 0.02}" y1="${y.toFixed(1)}" x2="${w * 0.98}" y2="${y.toFixed(1)}" stroke="#ffffff" stroke-opacity="${(0.05 + t * 0.05).toFixed(3)}" stroke-width="2"/>`;
      }
      return (
        out +
        `
  <line x1="${w * 0.02}" y1="${horizon}" x2="${w * 0.98}" y2="${horizon}" stroke="${BLUE_SOFT}" stroke-opacity="0.4" stroke-width="2.5"/>`
      );
    }
    case "bars": {
      const base = h * 0.82;
      const heights = [0.25, 0.45, 0.7, 0.5, 0.85, 0.6, 0.35, 0.75, 0.5, 0.3, 0.65, 0.4];
      const bw = 26;
      const gap = 18;
      const total = heights.length * bw + (heights.length - 1) * gap;
      let x = (w - total) / 2;
      let out = "";
      heights.forEach((v, i) => {
        const bh = v * h * 0.24;
        out += `
  <rect x="${x.toFixed(1)}" y="${(base - bh).toFixed(1)}" width="${bw}" height="${bh.toFixed(1)}" rx="13" fill="url(#barg)" opacity="${i === 4 ? 1 : 0.45}"/>`;
        x += bw + gap;
      });
      return out;
    }
    case "waveform": {
      let out = "";
      const gaps = [
        [60, 40, 120, 30, 200, 60, 90],
        [120, 30, 60, 90, 40, 160, 80],
        [200, 80, 60, 120, 40, 80, 60],
        [80, 60, 140, 30, 60, 100, 90],
        [40, 120, 60, 80, 140, 40, 100],
      ];
      gaps.forEach((pattern, row) => {
        const y = h * 0.5 + (row - 2) * 34;
        const accent = row === 2;
        out += `
  <line x1="${w * 0.08}" y1="${y}" x2="${w * 0.92}" y2="${y}" stroke="${accent ? BLUE_SOFT : "#ffffff"}" stroke-opacity="${accent ? 0.55 : 0.14}" stroke-width="${accent ? 3.5 : 2.5}" stroke-linecap="round" stroke-dasharray="${pattern.join(" ")}"/>`;
      });
      return out;
    }
    default:
      return "";
  }
}

function poster({ id, motif: kind, orientation }) {
  const portrait = orientation === "portrait";
  const w = portrait ? 900 : 1440;
  const h = portrait ? 1200 : 810;
  const glow =
    kind === "rings"
      ? { cx: "0.75", cy: "0.35" }
      : kind === "waveform"
        ? { cx: "0.3", cy: "0.25" }
        : kind === "grid"
          ? { cx: "0.5", cy: "0.45" }
          : { cx: "0.35", cy: "0.3" };

  const r = portrait ? 70 : 64;
  const playCy = portrait ? h * 0.46 : h * 0.5;
  const cx = w / 2;

  // Play triangle — back edge left of center, optical centering shift.
  const tri = `M ${(cx - r * 0.22).toFixed(1)} ${(playCy - r * 0.34).toFixed(1)} V ${(playCy + r * 0.34).toFixed(1)} L ${(cx + r * 0.42).toFixed(1)} ${playCy.toFixed(1)} Z`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#060814"/>
      <stop offset="1" stop-color="#0d1226"/>
    </linearGradient>
    <radialGradient id="glow" cx="${glow.cx}" cy="${glow.cy}" r="0.75">
      <stop offset="0" stop-color="${BLUE_CORE}" stop-opacity="0.5"/>
      <stop offset="0.5" stop-color="${BLUE_CORE}" stop-opacity="0.16"/>
      <stop offset="1" stop-color="${BLUE_CORE}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="beamg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0"/>
      <stop offset="0.5" stop-color="#ffffff" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="barg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${BLUE_SOFT}"/>
      <stop offset="1" stop-color="${BLUE_CORE}" stop-opacity="0.15"/>
    </linearGradient>
    <radialGradient id="play" cx="0.35" cy="0.3" r="1">
      <stop offset="0" stop-color="#2a2aff"/>
      <stop offset="1" stop-color="#0000c0"/>
    </radialGradient>
    <linearGradient id="vig" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.55" stop-color="#000000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000000" stop-opacity="0.55"/>
    </linearGradient>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
  </defs>

  <rect width="${w}" height="${h}" fill="url(#bg)"/>
  <rect width="${w}" height="${h}" fill="url(#glow)"/>
${motif(kind, w, h)}
  <rect width="${w}" height="${h}" fill="url(#vig)"/>

  <!-- viewfinder corner brackets -->
  <g stroke="#ffffff" stroke-opacity="0.3" stroke-width="3" fill="none" stroke-linecap="round">
    <path d="M 44 92 V 62 a 18 18 0 0 1 18 -18 H 92"/>
    <path d="M ${w - 44} 92 V 62 a 18 18 0 0 0 -18 -18 H ${w - 92}"/>
    <path d="M 44 ${h - 92} V ${h - 62} a 18 18 0 0 0 18 18 H 92"/>
    <path d="M ${w - 44} ${h - 92} V ${h - 62} a 18 18 0 0 1 -18 18 H ${w - 92}"/>
  </g>

  <!-- REC dot -->
  <circle cx="76" cy="110" r="8" fill="${RED}"/>
  <text x="94" y="117" font-family="ui-sans-serif, system-ui, sans-serif" font-size="19" font-weight="600" letter-spacing="6" fill="#ffffff" fill-opacity="0.65">REC</text>

  <!-- play button -->
  <circle cx="${cx}" cy="${playCy}" r="${r + 46}" fill="${BLUE_CORE}" opacity="0.12"/>
  <circle cx="${cx}" cy="${playCy}" r="${r + 20}" stroke="#ffffff" stroke-opacity="0.16" stroke-width="2" stroke-dasharray="2 8" fill="none"/>
  <circle cx="${cx}" cy="${playCy}" r="${r}" fill="url(#play)" stroke="#ffffff" stroke-opacity="0.2" stroke-width="1.5"/>
  <path d="${tri}" fill="#ffffff"/>

  <!-- film grain -->
  <rect width="${w}" height="${h}" filter="url(#grain)" opacity="0.05"/>
</svg>
`;
  writeFileSync(join(outDir, `${id}.svg`), svg, "utf8");
  console.log(`✓ ${id}.svg (${orientation})`);
}

const items = [
  { id: "cardiology", motif: "ecg", orientation: "portrait" },
  { id: "dermatology", motif: "rings", orientation: "portrait" },
  { id: "pediatrics", motif: "wave", orientation: "landscape" },
  { id: "dental", motif: "beam", orientation: "portrait" },
  { id: "gynecology", motif: "grid", orientation: "landscape" },
  { id: "orthopedics", motif: "bars", orientation: "portrait" },
  { id: "ent", motif: "waveform", orientation: "portrait" },
  { id: "general-medicine", motif: "grid", orientation: "landscape" },
  { id: "neurology", motif: "rings", orientation: "portrait" },
];

for (const item of items) poster(item);
console.log(`\nDone — ${items.length} posters in public/images/posters/`);

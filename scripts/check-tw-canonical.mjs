/**
 * Scans .ts/.tsx files for Tailwind arbitrary values that have a native shorthand.
 * Does not flag legitimate arbitrary values (shadows, colors, calc, clamp, CSS vars).
 * Exit 1 if any violations found — used as a pre-push gate.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join, extname, relative } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const IGNORE = new Set(["node_modules", ".next", ".git", "dist", "out"]);

// Tailwind v4 spacing scale in pixels.
// Full 4px steps (0, 4, 8 … 1600px) + half-steps (2, 6, 10 … i.e. N×4-2).
const SPACING_PX = new Set();
for (let i = 0; i <= 400; i++) {
  SPACING_PX.add(i * 4);       // 0, 4, 8 … 1600
  if (i > 0) SPACING_PX.add(i * 4 - 2); // 2, 6, 10, 14 … (half-steps)
}

function spacingScale(px) {
  const n = parseInt(px, 10);
  if (n % 4 === 2) return `${(n - 2) / 4}.5`; // 2→0.5, 6→1.5, 10→2.5, 22→5.5 …
  return String(n / 4);
}

const SPACING_PROPS = [
  "min-w", "min-h", "max-w", "max-h", "w", "h", "size",
  "p", "px", "py", "pt", "pr", "pb", "pl",
  "m", "mx", "my", "mt", "mr", "mb", "ml",
  "gap", "gap-x", "gap-y",
  "inset", "inset-x", "inset-y",
  "top", "right", "bottom", "left",
].join("|");

// rounded shorthand map — Tailwind v4 default border-radius scale
const ROUNDED_MAP = { 2: "xs", 4: "sm", 6: "md", 8: "lg", 12: "xl", 16: "2xl", 24: "3xl" };

const RULES = [
  {
    re: /hover:\[animation-play-state:paused\]/g,
    suggest: () => "hover:paused",
  },
  {
    re: /\baspect-\[(\d+)\/(\d+)\]/g,
    suggest: (_, n, d) => `aspect-${n}/${d}`,
  },
  {
    re: /\btracking-\[0\.1em\]/g,
    suggest: () => "tracking-widest",
  },
  // Spacing properties with [Npx] → canonical scale class
  {
    re: new RegExp(`\\b(${SPACING_PROPS})-\\[(\\d+)px\\]`, "g"),
    suggest: (_, prop, px) => {
      const n = parseInt(px, 10);
      return SPACING_PX.has(n) ? `${prop}-${spacingScale(n)}` : null;
    },
  },
  // rounded[-variant]-[Npx] → rounded[-variant]-{xs|sm|md|lg|xl|2xl|3xl}
  {
    re: /\brounded(?:-(?:tl|tr|bl|br|t|r|b|l|s|e|ss|se|es|ee))?\-\[(\d+)px\]/g,
    suggest: (m, px) => {
      const val = ROUNDED_MAP[parseInt(px, 10)];
      return val ? m.replace(`[${px}px]`, val) : null;
    },
  },
];

function* walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!IGNORE.has(entry.name)) yield* walk(join(dir, entry.name));
    } else if ([".ts", ".tsx"].includes(extname(entry.name))) {
      yield join(dir, entry.name);
    }
  }
}

let count = 0;

for (const file of walk(ROOT)) {
  const lines = readFileSync(file, "utf8").split("\n");
  for (let i = 0; i < lines.length; i++) {
    for (const { re, suggest } of RULES) {
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(lines[i])) !== null) {
        const tip = suggest(...m);
        if (!tip) continue;
        console.error(`  ${relative(ROOT, file)}:${i + 1}  "${m[0]}"  →  "${tip}"`);
        count++;
      }
    }
  }
}

if (count > 0) {
  console.error(`\n${count} canonical Tailwind violation${count > 1 ? "s" : ""}. Fix before pushing.\n`);
  process.exit(1);
}

console.log("✓ No canonical Tailwind violations.");

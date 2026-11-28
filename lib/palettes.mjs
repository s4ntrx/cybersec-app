/**
 * Single source of truth for every colour theme.
 * `scripts/generate-themes.mjs` turns this into app/themes.css, the picker reads it for names and swatches,
 * and scripts/themes.test.mjs checks the contrast of every palette (WCAG AA).
 *
 * Token names are historical: `cyan` is the theme's PRIMARY accent (links, buttons, focus) in every theme,
 * and the other accent tokens colour the six category icons and status badges.
 */

export const DEFAULT_THEME_ID = "operator";

const sans = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
const mono = 'ui-monospace, SFMono-Regular, "JetBrains Mono", Menlo, Consolas, "Liberation Mono", monospace';
const serif = 'ui-serif, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, "Times New Roman", serif';

export const palettes = {
  operator: {
    name: "Operator",
    mode: "dark",
    description: "The current look: near-black with a cyan accent. Familiar to anyone who lives in a terminal.",
    vars: {
      bg: "#05090d", surface: "#0a1219", "surface-2": "#0f1b25", line: "#17323f", ink: "#c7dbe6", strong: "#f3fbff", muted: "#8cabba",
      cyan: "#22d3ee", green: "#34f5a8", amber: "#fbbf24", red: "#fb4b6d", sky: "#5eb8ff", orange: "#fb923c",
      "code-bg": "#070e14", "line-number": "#4b7080", "on-accent": "#031014", "hero-grid": "0.5",
      "font-heading": sans, "font-prose": sans,
    },
  },
  daylight: {
    name: "Daylight",
    mode: "light",
    description: "A clean cool-white version of Operator. Good in bright rooms and for printing.",
    vars: {
      bg: "#f5f9fb", surface: "#ffffff", "surface-2": "#edf4f8", line: "#d2e0e8", ink: "#284252", strong: "#07171f", muted: "#4d6b7a",
      cyan: "#0a7690", green: "#0b7a4d", amber: "#8a5a00", red: "#c0234a", sky: "#1f6fb4", orange: "#b4560b",
      "code-bg": "#eff5f8", "line-number": "#6c8795", "on-accent": "#ffffff", "hero-grid": "0.5",
      "font-heading": sans, "font-prose": sans,
    },
  },
  paper: {
    name: "Paper",
    mode: "light",
    description: "Warm off-white with serif headings and a crimson accent, like a security journal. Best for long reading.",
    vars: {
      bg: "#f7f3ea", surface: "#fffdf8", "surface-2": "#f0eadc", line: "#ddd3bd", ink: "#3b3a36", strong: "#14130f", muted: "#645f53",
      cyan: "#9b1c31", green: "#2f6b3a", amber: "#8a5a00", red: "#b3261e", sky: "#1f5f8b", orange: "#a84a12",
      "code-bg": "#f1ebdd", "line-number": "#7d7766", "on-accent": "#fffdf8", "hero-grid": "0.35",
      "font-heading": serif, "font-prose": serif,
    },
  },
  blueprint: {
    name: "Blueprint",
    mode: "dark",
    description: "Deep drafting-table blue with a visible grid and a pale-blue accent. Technical without the hacker cliche.",
    vars: {
      bg: "#0b1d3a", surface: "#10284d", "surface-2": "#153260", line: "#2c4d85", ink: "#d4e2f7", strong: "#ffffff", muted: "#9db6d9",
      cyan: "#8ad4ff", green: "#6ee7b7", amber: "#ffc857", red: "#ff8a8a", sky: "#9ec1ff", orange: "#ffa45c",
      "code-bg": "#0a1830", "line-number": "#6f8dc0", "on-accent": "#06162f", "hero-grid": "0.9",
      "font-heading": sans, "font-prose": sans,
    },
  },
  graphite: {
    name: "Graphite",
    mode: "dark",
    description: "Neutral charcoal with one orange accent. Calm, professional, and easy on the eyes for hours.",
    vars: {
      bg: "#111315", surface: "#181b1f", "surface-2": "#1f2328", line: "#2f353d", ink: "#c9d1d9", strong: "#f5f7fa", muted: "#8f98a3",
      cyan: "#ff8a3d", green: "#3fb950", amber: "#d9a62b", red: "#f85149", sky: "#58a6ff", orange: "#d4a373",
      "code-bg": "#0d1013", "line-number": "#59626d", "on-accent": "#1a0d02", "hero-grid": "0.3",
      "font-heading": sans, "font-prose": sans,
    },
  },
  phosphor: {
    name: "Phosphor",
    mode: "dark",
    description: "Green-on-black like an old monochrome monitor, with monospace headings. Muted, not neon.",
    vars: {
      bg: "#030a05", surface: "#07120a", "surface-2": "#0b1b0f", line: "#1d3d25", ink: "#b6e8c4", strong: "#eafff0", muted: "#7fb48f",
      cyan: "#4ade80", green: "#86efac", amber: "#e5c07b", red: "#f87171", sky: "#7dd3c0", orange: "#fbbf77",
      "code-bg": "#020804", "line-number": "#4a7a58", "on-accent": "#03140a", "hero-grid": "0.55",
      "font-heading": mono, "font-prose": sans,
    },
  },
  amber: {
    name: "Amber",
    mode: "dark",
    description: "Warm amber on near-black, the other classic terminal colour, with monospace headings.",
    vars: {
      bg: "#0c0904", surface: "#15100a", "surface-2": "#1d160d", line: "#3d2e19", ink: "#e6d3b0", strong: "#fff4db", muted: "#b39a6b",
      cyan: "#ffb000", green: "#a3c96a", amber: "#ffd36b", red: "#ff7b5c", sky: "#8fc4d6", orange: "#ff9a3d",
      "code-bg": "#080602", "line-number": "#7a6234", "on-accent": "#1a1000", "hero-grid": "0.5",
      "font-heading": mono, "font-prose": sans,
    },
  },
  redteam: {
    name: "Red Team",
    mode: "dark",
    description: "Charcoal black with a crimson accent. Aggressive and high-contrast; suits an offensive-security feel.",
    vars: {
      bg: "#0b0b0d", surface: "#141416", "surface-2": "#1b1b1e", line: "#303036", ink: "#d6d6da", strong: "#ffffff", muted: "#9d9da6",
      cyan: "#ff5566", green: "#4ade80", amber: "#fbbf24", red: "#ff7a7a", sky: "#6cb6ff", orange: "#ff9f43",
      "code-bg": "#09090a", "line-number": "#62626c", "on-accent": "#1c0206", "hero-grid": "0.35",
      "font-heading": sans, "font-prose": sans,
    },
  },
};

export const themeIds = Object.keys(palettes);

/** WCAG relative luminance and contrast ratio. */
const channel = (v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
export function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => channel(parseInt(hex.slice(i, i + 2), 16) / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Every pairing the interface actually uses: [foreground token, background token, minimum ratio, what it is]. */
export const contrastChecks = [
  ["ink", "bg", 7, "body text on the page"],
  ["ink", "surface", 7, "body text on cards"],
  ["strong", "bg", 7, "headings on the page"],
  ["muted", "bg", 4.5, "secondary text on the page"],
  ["muted", "surface", 4.5, "secondary text on cards"],
  ["muted", "surface-2", 4.5, "secondary text on raised areas"],
  ["cyan", "bg", 4.5, "links and accent text on the page"],
  ["cyan", "surface", 4.5, "links and accent text on cards"],
  ["on-accent", "cyan", 4.5, "button label on the primary accent"],
  ["green", "surface-2", 4.5, "inline code text"],
  ["green", "code-bg", 4.5, "strings in code blocks"],
  ["ink", "code-bg", 7, "code text"],
  ["amber", "surface", 4.5, "warning text"],
  ["red", "bg", 4.5, "error text"],
  ["sky", "code-bg", 4.5, "variables in code blocks"],
  ["line-number", "code-bg", 3, "line numbers (decorative)"],
];

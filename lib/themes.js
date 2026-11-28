import { DEFAULT_THEME_ID, palettes, themeIds } from "./palettes.mjs";

export { palettes, themeIds };

/**
 * Which theme a first-time visitor sees. Set NEXT_PUBLIC_DEFAULT_THEME to one of the ids in lib/palettes.mjs
 * (for example "paper") in Vercel, or leave it unset for "auto": Operator in a dark system, Daylight in a light one.
 * Visitors can always switch with the theme picker and their choice is remembered.
 */
const requested = process.env.NEXT_PUBLIC_DEFAULT_THEME;
export const defaultTheme = themeIds.includes(requested) ? requested : "auto";
export const initialTheme = defaultTheme === "auto" ? DEFAULT_THEME_ID : defaultTheme;

/** Inline script that runs before first paint, so the chosen theme never flashes. */
export const themeScript = `try{var ids=${JSON.stringify(themeIds)},t=localStorage.getItem("theme");if(ids.indexOf(t)<0){t=${JSON.stringify(defaultTheme)};if(t==="auto")t=matchMedia("(prefers-color-scheme: light)").matches?"daylight":"${DEFAULT_THEME_ID}"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="${DEFAULT_THEME_ID}"}`;

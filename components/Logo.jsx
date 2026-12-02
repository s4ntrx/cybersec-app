import { emblemBox, emblemPath, lockupBox, sublinePath, wordmarkPath } from "@/lib/logo-paths";

/** S4NTRX emblem only. Uses currentColor so it follows the theme. */
export function LogoMark({ className = "size-9" }) {
  return (
    <svg viewBox={`0 0 ${emblemBox[0]} ${emblemBox[1]}`} className={className} role="img" aria-label="S4NTRX emblem" fill="currentColor">
      <path fillRule="evenodd" d={emblemPath} />
    </svg>
  );
}

/** Horizontal lockup: emblem, S4NTRX wordmark and subline, all outlined paths. */
export default function Logo({ className = "h-9" }) {
  return (
    <svg viewBox={`0 0 ${lockupBox[0]} ${lockupBox[1]}`} className={`${className} w-auto`} role="img" aria-label="S4NTRX Cybersecurity Academy" fill="currentColor">
      <path fillRule="evenodd" d={emblemPath} />
      <path d={wordmarkPath} />
      <path d={sublinePath} />
    </svg>
  );
}

import "./globals.css";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { siteUrl } from "@/lib/content";

const description = "Learn how common cyber attacks work and how to detect and prevent them, with working Python scripts for every topic. Built directly from the open-source repository.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Cybersecurity Threats Guide", template: "%s | Cybersecurity Threats Guide" },
  description,
  openGraph: { title: "Cybersecurity Threats Guide", description, type: "website", siteName: "Cybersecurity Threats Guide" },
  twitter: { card: "summary_large_image", title: "Cybersecurity Threats Guide", description },
};

export const viewport = {
  themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#05090d" }, { media: "(prefers-color-scheme: light)", color: "#f5f9fb" }],
};

/** Runs before first paint so the saved theme never flashes. */
const themeScript = `try{var t=localStorage.getItem("theme");if(!t){t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="dark"}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-cyan focus:px-3 focus:py-2 focus:text-on-accent">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

import "@fontsource-variable/inter";
import "./globals.css";
import SidebarNav from "@/components/SidebarNav";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { siteUrl } from "@/lib/content";
import { buildNav } from "@/lib/nav";
import { siteDescription, siteName } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${siteName} | Cybersecurity Threats Guide`, template: `%s | ${siteName}` },
  description: siteDescription,
  openGraph: { title: siteName, description: siteDescription, type: "website", siteName },
  twitter: { card: "summary_large_image", title: siteName, description: siteDescription },
};

const themeScript = `try{var t=localStorage.getItem("theme");if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}`;

export const viewport = { themeColor: "#142d4e", colorScheme: "light" };

export default function RootLayout({ children }) {
  const navItems = buildNav();
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-canvas font-sans text-ink antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-action focus:px-3 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <SiteHeader navItems={navItems} />
        <div className="lg:flex">
          <aside className="hidden w-64 shrink-0 border-r border-line bg-surface lg:block">
            <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto p-4 pb-8"><SidebarNav items={navItems} /></div>
          </aside>
          <div className="min-w-0 flex-1">
            <main id="main">{children}</main>
            <SiteFooter />
          </div>
        </div>
      </body>
    </html>
  );
}

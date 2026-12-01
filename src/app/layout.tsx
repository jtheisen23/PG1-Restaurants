import type { Metadata } from "next";
import { Source_Serif_4 } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { company } from "@/content/site";
import "./globals.css";

/**
 * Headings only. Self-hosted by next/font at build time, so there is no
 * third-party request and no layout shift.
 *
 * Source Serif 4 replaced Fraunces, whose J has a heavy ball terminal that
 * drops below the baseline — distracting in a brand name like "Jersey Mike's",
 * which is exactly where it appeared most.
 */
const displayFont = Source_Serif_4({
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
  variable: "--font-display-face",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.pg1restaurants.com"),
  title: {
    default: "PG1 Restaurants — Building brands by developing people",
    template: "%s | PG1 Restaurants",
  },
  description:
    "PG1 Restaurants is a multi-concept restaurant group operating Jersey Mike's Subs, Dave's Hot Chicken, MÓGŪ Modern Chinese Kitchen and Dog Haus, headquartered in Charlottesville, Virginia.",
  openGraph: {
    type: "website",
    siteName: company.name,
    title: "PG1 Restaurants — Building brands by developing people",
    description:
      "A multi-concept restaurant group built on mentoring the next generation of restaurant leaders.",
  },
  robots: { index: true, follow: true },
};

/** Applies the stored theme before paint so there is no flash. */
const themeScript = `
(function(){
  try {
    var t = localStorage.getItem('pg1-theme');
    if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={displayFont.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:px-4 focus:py-2"
          style={{ backgroundColor: "var(--accent)", color: "var(--accent-fg)" }}
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}

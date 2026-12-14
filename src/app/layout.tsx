import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { FloatingActions } from "@/components/FloatingActions";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";
import "./globals.css";

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
});
const montserrat = localFont({
  src: "../../node_modules/@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-montserrat",
});
const jakarta = localFont({
  src: "../../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-jakarta",
});

const homeTitle = `Billing Software, Mobile Apps & Websites | ${site.name}`;
const homeDescription =
  "Niyosoft Technologies builds billing and inventory software, mobile apps, websites, online ordering and payments for businesses, and provides IT support.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: homeTitle, template: `%s | ${site.name}` },
  description: homeDescription,
  keywords: [
    "Niyosoft Technologies",
    "software company Pollachi",
    "mobile app development Coimbatore",
    "website development Pollachi",
    "online ordering app",
    "payment gateway integration",
    "IT support Pollachi",
  ],
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_IN", siteName: site.name, url: "/", title: homeTitle, description: homeDescription },
  twitter: { card: "summary_large_image", title: homeTitle, description: homeDescription },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#0b1a5c" };

/**
 * Runs before the page renders. Marks JS as available, stops the browser restoring the
 * old scroll position, and on a reload drops any #section from the address so the page
 * starts at the top instead of jumping to that section. First visits to a #section link
 * still go to that section.
 */
const RELOAD_SCRIPT = [
  "document.documentElement.classList.add('js');",
  "history.scrollRestoration='manual';",
  "var n=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];",
  "if(n&&n.type==='reload'&&location.hash)history.replaceState(history.state,'',location.pathname+location.search);",
].join("");

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${montserrat.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: RELOAD_SCRIPT }} />
      </head>
      <body className="font-sans">
        <JsonLd />
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}

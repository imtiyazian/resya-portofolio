import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Providers } from "@/components/providers";
import { portfolio } from "@/content/portfolio";
import { absoluteUrl, siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-playfair", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl ?? "http://localhost:3000"),
  title: `${portfolio.name} | Finance, Accounting & Auditing`,
  description: portfolio.introduction,
  applicationName: `${portfolio.name} — Portfolio`,
  authors: [{ name: portfolio.name, url: portfolio.linkedin }],
  keywords: [portfolio.name, "Finance", "Accounting", "Accounts Receivable", "Auditing", "Universitas Budi Luhur"],
  alternates: siteUrl ? { canonical: absoluteUrl("/") } : undefined,
  openGraph: {
    type: "website",
    locale: "en_US",
    title: `${portfolio.name} | Finance & Accounting`,
    description: portfolio.tagline,
    siteName: `${portfolio.name} — Portfolio`,
    url: absoluteUrl("/"),
  },
  twitter: { card: "summary_large_image", title: `${portfolio.name} | Finance & Accounting`, description: portfolio.tagline },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f8f7f3" }, { media: "(prefers-color-scheme: dark)", color: "#101d27" }],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body className={`${inter.variable} ${playfair.variable}`}><Providers>{children}</Providers></body></html>;
}

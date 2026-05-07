import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import LayoutChrome from "./components/LayoutChrome";
import { getSiteHeaderSession } from "@/lib/site-header-session";
import "./globals.css";

const bodyFont = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const displayFont = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "JP Mission Control Rentals",
    template: "%s · JP Mission Control Rentals",
  },
  description:
    "Mission-control style rental orchestration with live fleet visibility, secure booking, and account operations.",
  openGraph: {
    title: "JP Mission Control Rentals",
    description:
      "Hard-pivot redesign: data-rich rental control room powered by Supabase + Xendit booking flows.",
    type: "website",
    siteName: "JP Mission Control Rentals",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headerSession = await getSiteHeaderSession();

  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${displayFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LayoutChrome headerSession={headerSession}>{children}</LayoutChrome>
      </body>
    </html>
  );
}

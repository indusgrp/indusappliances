import type { Metadata } from "next";
import { Mona_Sans, Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import ImageGuard from "@/components/ImageGuard";
import { SpeedInsights } from "@vercel/speed-insights/next";

const LINKEDIN_PARTNER_ID = "10346948";

const monaSans = Mona_Sans({
  subsets: ["latin"],
  variable: "--font-mona",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Indus Appliances | OEM & ODM Appliance Manufacturer, India",
  description:
    "India's trusted OEM & ODM partner since 2004. Water heaters, kitchen hoods, washing machines, air coolers, fans, motors and air fryers. 50 million products supplied to 50+ global brands.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${monaSans.variable} ${geist.variable} ${geistMono.variable}`}
      >
        <ImageGuard />
        {children}
        <SpeedInsights />
        {/* LinkedIn Insight Tag */}
        <Script id="linkedin-insight-init" strategy="afterInteractive">
          {`_linkedin_partner_id = "${LINKEDIN_PARTNER_ID}";
window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
window._linkedin_data_partner_ids.push(_linkedin_partner_id);
window.lintrk = window.lintrk || function (a, b) { (window.lintrk.q = window.lintrk.q || []).push([a, b]); };`}
        </Script>
        <Script
          id="linkedin-insight"
          strategy="afterInteractive"
          src="https://snap.licdn.com/li.lms-analytics/insight.min.js"
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src={`https://px.ads.linkedin.com/collect/?pid=${LINKEDIN_PARTNER_ID}&fmt=gif`}
          />
        </noscript>
      </body>
    </html>
  );
}

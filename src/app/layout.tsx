import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JobScout - AI-Powered Job Search for Finance Professionals",
  description:
    "JobScout scans LinkedIn, Indeed, Glassdoor, and ZipRecruiter daily, scores every job against your profile, and delivers only the matches worth your time.",
  keywords: [
    "job search",
    "finance jobs",
    "AI job matching",
    "CFA jobs",
    "investment banking jobs",
    "job board aggregator",
  ],
  openGraph: {
    title: "JobScout - AI-Powered Job Search for Finance Professionals",
    description:
      "Stop scrolling job boards. Let AI find your next role in finance.",
    type: "website",
    url: "https://jobscout.ai",
    siteName: "JobScout",
  },
  twitter: {
    card: "summary_large_image",
    title: "JobScout - AI-Powered Job Search for Finance Professionals",
    description:
      "Stop scrolling job boards. Let AI find your next role in finance.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id="REPLACE_WITH_SITE_ID"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "JobScout",
              description:
                "AI-powered job search tool for finance professionals",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              offers: [
                {
                  "@type": "Offer",
                  price: "0",
                  priceCurrency: "USD",
                  name: "Weekly Scout",
                },
                {
                  "@type": "Offer",
                  price: "29",
                  priceCurrency: "USD",
                  name: "Pro",
                },
              ],
            }),
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}

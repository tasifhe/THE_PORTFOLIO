import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";
import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION } from "../data/site";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../styles/redesign.css";
import "../styles/minimal.css";
import "./globals.css";

// One family for everything; hierarchy comes from size and weight.
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: "THE Portfolio",
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  keywords: ["game designer", "lead game designer", "level designer", "Unity developer", "GRANDFLEET", "portfolio", "Bangladesh"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESCRIPTION },
};

export const viewport: Viewport = {
  themeColor: "#0D0F12",
  colorScheme: "dark",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  url: SITE_URL,
  jobTitle: "Lead Game Designer",
  worksFor: [
    { "@type": "Organization", name: "GRANDFLEET", url: "https://grandfleet.studio" },
    { "@type": "Organization", name: "Ghost Interactive" },
  ],
  address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
  sameAs: ["https://www.linkedin.com/in/tasif-hossain-emon-70b372202/", "https://github.com/tasifHE"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="index-page">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}

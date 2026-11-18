import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import JsonLd from "@/components/JsonLd";

const manrope = Manrope({ subsets: ["latin"] });

const siteUrl = "https://devkotaaasutosh.com.np";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Aasutosh Devkota | Freelance Full-Stack Developer in Nepal",
    template: "%s | Aasutosh Devkota",
  },
  description:
    "Aasutosh Devkota is a freelance full-stack developer and designer in Nepal, building web apps with Next.js and Supabase for clients in Kathmandu and remotely.",
  applicationName: "Aasutosh Devkota",
  authors: [{ name: "Aasutosh Devkota", url: siteUrl }],
  creator: "Aasutosh Devkota",
  keywords: [
    "freelance developer Nepal",
    "full-stack developer Kathmandu",
    "Next.js developer",
    "Supabase developer",
    "web developer Palungtar",
    "web developer Kirtipur",
    "web developer Machhegaun",
    "remote freelancer Nepal",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Aasutosh Devkota",
    title: "Aasutosh Devkota | Freelance Full-Stack Developer in Nepal",
    description:
      "Freelance full-stack developer and designer in Nepal. Websites, apps and interfaces carried from first sketch to launch.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aasutosh Devkota | Freelance Full-Stack Developer in Nepal",
    description:
      "Freelance full-stack developer and designer in Nepal, building with Next.js and React.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={manrope.className}>
        <JsonLd />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
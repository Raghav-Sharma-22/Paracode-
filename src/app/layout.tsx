import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ClientProviders } from "./client-providers";
import { SkipToContent } from "@/components/shared/SkipToContent";
import { ErrorBoundary } from "@/components/shared/ErrorBoundary";
import { ScreenReaderAnnouncer } from "@/components/shared/ScreenReaderAnnouncer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "ParaCode — Coding Accessible For Every Child",
    template: "%s | ParaCode",
  },
  description:
    "No child suffering from any disability should be left behind in education. ParaCode makes coding accessible for children with dyslexia, ADHD, autism, and visual impairments through visual blocks, voice commands, and audio narration.",
  keywords: [
    "inclusive coding",
    "accessible programming",
    "dyslexia coding",
    "ADHD learning",
    "autism education",
    "visual impairment coding",
    "kids coding",
    "special needs education",
    "text to speech",
    "voice coding",
    "children education",
    "learn to code",
    "visual programming",
    "python for kids",
    "javascript for kids",
  ],
  authors: [{ name: "ParaCode Team" }],
  creator: "ParaCode",
  openGraph: {
    title: "ParaCode — No Child Left Behind In Education",
    description:
      "Making coding accessible for children with dyslexia, ADHD, autism, and visual impairments. Because every child deserves to learn.",
    type: "website",
    locale: "en_GB",
    siteName: "ParaCode",
  },
  twitter: {
    card: "summary_large_image",
    title: "ParaCode — Coding For Every Child",
    description:
      "Inclusive coding platform for children with dyslexia, ADHD, autism, and visual impairments.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <SkipToContent />
        <ScreenReaderAnnouncer />
        <ErrorBoundary>
          <ClientProviders>{children}</ClientProviders>
        </ErrorBoundary>
      </body>
    </html>
  );
}
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Python Automation Hub | Official Script Portal",
  description: "Securely download automation tools and script packages for your productivity needs.",
  openGraph: {
    title: "Python Automation Hub",
    description: "Get the latest official Python automation scripts for free. Secure & Verified.",
    type: "website",
    url: "https://python-automation-hub.vercel.app", // User will update this
  },
  twitter: {
    card: "summary_large_image",
    title: "Python Automation Hub",
    description: "Download verified Python automation scripts and tools.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

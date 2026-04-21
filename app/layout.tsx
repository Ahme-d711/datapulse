import { Inter, Space_Grotesk, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DataPulse | Advanced Data Analytics",
  description: "A premium monolithic platform for professional statistical analysis and smart data visualization.",
  icons: {
    icon: "/logo.svg",
  },
};

import { TooltipProvider } from "@/components/ui/tooltip";
import { AnalyticsProvider } from "@/context/AnalyticsContext";
import { Metadata } from "next";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col">
        <AnalyticsProvider>
          <TooltipProvider>{children}</TooltipProvider>
        </AnalyticsProvider>
      </body>
    </html>
  );
}

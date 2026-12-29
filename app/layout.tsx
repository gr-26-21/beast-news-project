import { Geist_Mono, Nunito_Sans, Noto_Sans } from "next/font/google";

import MainNavbar from "@/components/main-navbar";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { cn } from "@/lib/utils";
import MainFooter from "@/components/mainFooter";
import TrafficBanner from "@/components/traffic-banner";

const notoSansHeading = Noto_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "antialiased",
          fontMono.variable,
          "font-sans",
          nunitoSans.variable,
          notoSansHeading.variable
        )}
      >
        <ThemeProvider>
          <MainNavbar />
          <TrafficBanner />
          {children}
          <MainFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}

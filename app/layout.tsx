import { Geist_Mono, Nunito_Sans, Noto_Sans } from "next/font/google"
import Script from "next/script"

import "./globals.css"
import { CookieNotice } from "@/components/cookie-notice"
import { cn } from "@/lib/utils";

const notoSansHeading = Noto_Sans({subsets:['latin'],variable:'--font-heading'});

const nunitoSans = Nunito_Sans({subsets:['latin'],variable:'--font-sans'})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", nunitoSans.variable, notoSansHeading.variable)}
    >
      <body>
        <Script src="/theme.js" strategy="beforeInteractive" />
        <CookieNotice>{children}</CookieNotice>
      </body>
    </html>
  )
}

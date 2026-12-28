"use client"

import Link from "next/link"

export default function MainFooter() {
  return (
    <footer className="w-full border-t bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12">
        {/* Brand */}
        <div className="mb-10">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            BEAST NEWS
          </Link>

          <p className="mt-2 text-sm text-muted-foreground">
            Your daily source for news, sports and economy.
          </p>
        </div>

        {/* Footer navigation */}
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Explore</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/"
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }}
                  className="cursor-pointer"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link href="/news">News</Link>
              </li>
              <li>
                <Link href="/sport">Sports</Link>
              </li>
              <li>
                <Link href="/economy">Economy</Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Company</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/about">About us</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
              <li>
                <Link href="/social">Social media</Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Legal</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/privacy">Privacy policy</Link>
              </li>
              <li>
                <Link href="/terms">Terms of service</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t pt-6">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} BEAST NEWS. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

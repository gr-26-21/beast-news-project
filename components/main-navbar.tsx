import Link from "next/link"

export default function MainNavbar() {
  return (
    <nav className="w-full border-b bg-background">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          BEAST NEWS
        </Link>

        <div className="flex items-center gap-6 text-sm font-medium">
          <Link href="/">Home</Link>
          <Link href="/nyheter">News</Link>
          <Link href="/sport">Sports</Link>
          <Link href="/ekonomi">Economy</Link>
        </div>
      </div>
    </nav>
  )
}

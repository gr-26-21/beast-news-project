import Link from "next/link"

export default function MainNavbar() {
  return (
    <header className="w-full border-b">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        {/* Logo */}
        <div className="flex items-center">
          <Link href="/">
            <h1 className="text-2xl font-black sm:text-4xl">
              Beast <span className="text-primary">News</span>
            </h1>
          </Link>
        </div>

        {/* Navigation */}
        <div className="flex gap-6 text-sm font-medium">
          <Link href="/">Home</Link>
          <Link href="/login">Login</Link>
          <Link href="/register">Register</Link>
        </div>
      </nav>
    </header>
  )
}

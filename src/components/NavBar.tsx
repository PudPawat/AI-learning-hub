import Link from "next/link";

export function NavBar() {
  return (
    <header className="border-b border-white/10">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="text-sm font-semibold tracking-tight text-white">
          AI Learning Hub
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/playground" className="text-emerald-300/90 hover:text-emerald-200">
            Playground
          </Link>
          <span className="hidden text-xs text-white/40 sm:inline">Interactive ML/AI concepts</span>
        </nav>
      </div>
    </header>
  );
}

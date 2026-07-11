import Link from "next/link";

export function NavBar() {
  return (
    <header className="border-b border-white/10">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="text-sm font-semibold tracking-tight text-white">
          AI Learning Hub
        </Link>
        <span className="text-xs text-white/40">Interactive ML/AI concepts</span>
      </div>
    </header>
  );
}

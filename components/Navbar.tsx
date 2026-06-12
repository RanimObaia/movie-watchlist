// Navbar — shown on every page, handles navigation between Home, Movies, and Search
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between shadow-lg">
      {/* Logo */}
      <Link href="/" className="text-2xl font-bold text-red-500 tracking-wide">
        🎬 WatchList
      </Link>

      {/* Nav Links */}
      <div className="flex gap-6 text-sm font-medium">
        <Link href="/" className="hover:text-red-400 transition-colors">
          Home
        </Link>
        <Link href="/movies" className="hover:text-red-400 transition-colors">
          Movies & Series
        </Link>
        <Link href="/search" className="hover:text-red-400 transition-colors">
          Search
        </Link>
      </div>
    </nav>
  );
}
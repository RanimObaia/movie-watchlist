// Home page — hero section + featured movies
import Link from "next/link";
import MovieCard from "@/components/MovieCard";
import { movies } from "@/lib/movies";

export default function Home() {
  // Show 6 highest rated movies as featured
  const featured = [...movies]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6);

  return (
    <div>
      {/* ── Hero Section ───────────────────────────────────── */}
      <section className="relative bg-gradient-to-br from-gray-950 via-red-950/30 to-gray-950 py-28 px-6 text-center overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-900/20 via-transparent to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <span className="inline-block bg-red-600/20 border border-red-500/30 text-red-400 text-sm font-medium px-4 py-1 rounded-full mb-6">
            🎬 Your Personal Watchlist
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
            Movies &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">
              Series
            </span>{" "}
            You'll Love
          </h1>
          <p className="text-gray-400 text-lg md:text-xl mb-10 leading-relaxed">
            Browse your favorite franchises, discover hidden gems, and keep
            track of everything worth watching.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/movies"
              className="bg-red-600 hover:bg-red-500 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 shadow-lg shadow-red-600/30 hover:shadow-red-500/50"
            >
              Browse All →
            </Link>
            <Link
              href="/search"
              className="border border-gray-600 hover:border-red-500 text-gray-300 hover:text-white font-semibold px-8 py-3 rounded-full transition-all duration-300"
            >
              🔍 Search
            </Link>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ──────────────────────────────────────── */}
      <section className="bg-gray-900/60 border-y border-gray-800 py-6 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-3xl font-extrabold text-red-500">{movies.filter(m => m.type === "movie").length}</p>
            <p className="text-gray-400 text-sm mt-1">Movies</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-blue-400">{movies.filter(m => m.type === "series").length}</p>
            <p className="text-gray-400 text-sm mt-1">TV Series</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-orange-400">{movies.length}</p>
            <p className="text-gray-400 text-sm mt-1">Total Titles</p>
          </div>
        </div>
      </section>

      {/* ── Featured Section ───────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-extrabold text-white">⭐ Top Rated</h2>
            <p className="text-gray-400 mt-1">The highest rated titles in your list</p>
          </div>
          <Link
            href="/movies"
            className="text-red-400 hover:text-red-300 text-sm font-medium transition-colors"
          >
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {featured.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      {/* ── Franchises Section ─────────────────────────────── */}
      <section className="bg-gray-900/40 border-t border-gray-800 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-extrabold text-white mb-2">🎯 Franchises</h2>
          <p className="text-gray-400 mb-8">Explore movies by franchise</p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {["Fast & Furious", "Avengers", "Divergent", "Hunger Games", "Jumanji"].map((franchise) => (
              <Link
                key={franchise}
                href={`/movies?franchise=${encodeURIComponent(franchise)}`}
                className="bg-gray-800 hover:bg-red-600/20 border border-gray-700 hover:border-red-500 rounded-xl p-4 text-center transition-all duration-300 group"
              >
                <p className="text-white font-semibold text-sm group-hover:text-red-400 transition-colors">
                  {franchise}
                </p>
                <p className="text-gray-500 text-xs mt-1">
                  {movies.filter(m => m.franchise === franchise).length} titles
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────── */}
      <footer className="border-t border-gray-800 py-8 text-center text-gray-500 text-sm">
        <p>Built with ❤️ using <span className="text-white">Next.js</span> & <span className="text-white">Tailwind CSS</span></p>
      </footer>
    </div>
  );
}
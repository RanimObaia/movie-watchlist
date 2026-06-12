"use client";

import Link from "next/link";
import { movies, getMovieById } from "@/lib/movies";
import { notFound } from "next/navigation";
import { use } from "react";

export default function MovieDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const movie = getMovieById(Number(id));

  if (!movie) return notFound();

  const related = movies
    .filter(
      (m) =>
        m.id !== movie.id &&
        (m.franchise === movie.franchise || m.genre === movie.genre)
    )
    .slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <div className="relative w-full h-80 md:h-96">
        <img
          src={movie.image}
          alt={movie.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = `https://placehold.co/1280x400/1a1a2e/white?text=${encodeURIComponent(movie.title)}`;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/60 to-transparent" />
        <Link
          href="/movies"
          className="absolute top-6 left-6 bg-black/50 hover:bg-black/80 text-white px-4 py-2 rounded-full text-sm font-medium transition-all backdrop-blur-sm"
        >
          ← Back
        </Link>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 -mt-32 relative z-10 pb-20">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Poster */}
          <div className="shrink-0">
            <img
              src={movie.image}
              alt={movie.title}
              className="w-48 h-72 object-cover rounded-2xl shadow-2xl shadow-black border-2 border-gray-800"
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://placehold.co/200x300/1a1a2e/white?text=${encodeURIComponent(movie.title)}`;
              }}
            />
          </div>

          {/* Info */}
          <div className="flex-1 pt-16 md:pt-20">
            <span className={`text-xs font-bold px-3 py-1 rounded-full ${movie.type === "series" ? "bg-blue-600" : "bg-red-600"} text-white`}>
              {movie.type === "series" ? "📺 TV Series" : "🎬 Movie"}
            </span>

            <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-3 mb-2 leading-tight">
              {movie.title}
            </h1>

            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="text-yellow-400 font-bold text-lg">⭐ {movie.rating}</span>
              <span className="text-gray-400">•</span>
              <span className="text-gray-300">{movie.year}</span>
              <span className="text-gray-400">•</span>
              <span className="bg-gray-800 text-gray-300 px-3 py-0.5 rounded-full text-sm">{movie.genre}</span>
              {movie.franchise && (
                <>
                  <span className="text-gray-400">•</span>
                  <span className="bg-red-900/40 text-red-300 border border-red-800 px-3 py-0.5 rounded-full text-sm">{movie.franchise}</span>
                </>
              )}
            </div>

            <p className="text-gray-300 text-lg leading-relaxed mb-6">{movie.description}</p>

            <div className="grid grid-cols-2 gap-4 bg-gray-900 border border-gray-800 rounded-2xl p-5">
              <div>
                <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Year</p>
                <p className="text-white font-semibold">{movie.year}</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Genre</p>
                <p className="text-white font-semibold">{movie.genre}</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Rating</p>
                <p className="text-yellow-400 font-semibold">⭐ {movie.rating} / 10</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Type</p>
                <p className="text-white font-semibold capitalize">{movie.type}</p>
              </div>
              {movie.franchise && (
                <div className="col-span-2">
                  <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Franchise</p>
                  <p className="text-white font-semibold">{movie.franchise}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-extrabold text-white mb-6">You might also like</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {related.map((m) => (
                <Link key={m.id} href={`/movies/${m.id}`}>
                  <div className="bg-gray-900 rounded-xl overflow-hidden hover:scale-105 transition-transform duration-300 border border-gray-800 hover:border-red-500">
                    <img
                      src={m.image}
                      alt={m.title}
                      className="w-full h-48 object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://placehold.co/500x750/1a1a2e/white?text=${encodeURIComponent(m.title)}`;
                      }}
                    />
                    <div className="p-3">
                      <p className="text-white text-sm font-semibold truncate">{m.title}</p>
                      <p className="text-yellow-400 text-xs mt-1">⭐ {m.rating}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
"use client";

import { useState } from "react";
import MovieCard from "@/components/MovieCard";
import { movies } from "@/lib/movies";

export default function SearchPage() {
  const [query, setQuery] = useState("");

  // Filter movies based on search query
  const results = query.trim() === ""
    ? []
    : movies.filter(
        (m) =>
          m.title.toLowerCase().includes(query.toLowerCase()) ||
          m.genre.toLowerCase().includes(query.toLowerCase()) ||
          m.franchise?.toLowerCase().includes(query.toLowerCase()) ||
          m.description.toLowerCase().includes(query.toLowerCase())
      );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-white mb-2">🔍 Search</h1>
        <p className="text-gray-400">Search by title, genre, or franchise</p>
      </div>

      {/* Search Input */}
      <div className="relative mb-10">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl">🔍</span>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a movie or series..."
          className="w-full bg-gray-900 border border-gray-700 focus:border-red-500 text-white placeholder-gray-500 rounded-2xl px-12 py-4 text-lg outline-none transition-all duration-200"
          autoFocus
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white text-xl transition-colors"
          >
            ✕
          </button>
        )}
      </div>

      {/* Results */}
      {query.trim() === "" ? (
        // Empty state
        <div className="text-center py-20">
          <p className="text-6xl mb-4">🎬</p>
          <p className="text-gray-400 text-lg">Start typing to search...</p>
          <p className="text-gray-600 text-sm mt-2">
            {movies.length} titles available
          </p>
        </div>
      ) : results.length === 0 ? (
        // No results
        <div className="text-center py-20">
          <p className="text-6xl mb-4">😕</p>
          <p className="text-gray-400 text-lg">
            No results for <span className="text-white font-semibold">"{query}"</span>
          </p>
          <p className="text-gray-600 text-sm mt-2">Try a different title, genre or franchise</p>
        </div>
      ) : (
        // Results grid
        <div>
          <p className="text-gray-400 mb-6">
            <span className="text-white font-semibold">{results.length}</span> result{results.length !== 1 ? "s" : ""} for{" "}
            <span className="text-red-400 font-semibold">"{query}"</span>
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {results.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
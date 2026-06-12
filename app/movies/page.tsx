// Movies page — displays all movies and series with filtering by genre, type and franchise
"use client";

import { useState } from "react";
import MovieCard from "@/components/MovieCard";
import { movies } from "@/lib/movies";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function MoviesContent() {
  const searchParams = useSearchParams();
  const initialFranchise = searchParams.get("franchise") || "All";

  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedFranchise, setSelectedFranchise] = useState(initialFranchise);

  // Get unique genres
  const genres = ["All", ...new Set(movies.map((m) => m.genre))];
  const franchises = ["All", "Fast & Furious", "Avengers", "Divergent", "Hunger Games", "Jumanji"];

  // Filter logic
  const filtered = movies.filter((m) => {
    const genreMatch = selectedGenre === "All" || m.genre === selectedGenre;
    const typeMatch = selectedType === "All" || m.type === selectedType;
    const franchiseMatch = selectedFranchise === "All" || m.franchise === selectedFranchise;
    return genreMatch && typeMatch && franchiseMatch;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-white mb-2">🎬 All Titles</h1>
        <p className="text-gray-400">
          {filtered.length} title{filtered.length !== 1 ? "s" : ""} found
        </p>
      </div>

      {/* Filters */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-10 space-y-5">
        
        {/* Type filter */}
        <div>
          <p className="text-gray-400 text-sm mb-3 font-medium">Type</p>
          <div className="flex flex-wrap gap-2">
            {["All", "movie", "series"].map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedType === type
                    ? "bg-red-600 text-white shadow-lg shadow-red-600/30"
                    : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                }`}
              >
                {type === "All" ? "All" : type === "movie" ? "🎬 Movies" : "📺 Series"}
              </button>
            ))}
          </div>
        </div>

        {/* Genre filter */}
        <div>
          <p className="text-gray-400 text-sm mb-3 font-medium">Genre</p>
          <div className="flex flex-wrap gap-2">
            {genres.map((genre) => (
              <button
                key={genre}
                onClick={() => setSelectedGenre(genre)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedGenre === genre
                    ? "bg-red-600 text-white shadow-lg shadow-red-600/30"
                    : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                }`}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>

        {/* Franchise filter */}
        <div>
          <p className="text-gray-400 text-sm mb-3 font-medium">Franchise</p>
          <div className="flex flex-wrap gap-2">
            {franchises.map((franchise) => (
              <button
                key={franchise}
                onClick={() => setSelectedFranchise(franchise)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedFranchise === franchise
                    ? "bg-red-600 text-white shadow-lg shadow-red-600/30"
                    : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                }`}
              >
                {franchise}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-5xl mb-4">🎭</p>
          <p className="text-gray-400 text-lg">No titles match your filters</p>
          <button
            onClick={() => {
              setSelectedGenre("All");
              setSelectedType("All");
              setSelectedFranchise("All");
            }}
            className="mt-4 text-red-400 hover:text-red-300 underline text-sm"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {filtered.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function MoviesPage() {
  return (
    <Suspense fallback={<div className="text-white text-center py-20">Loading...</div>}>
      <MoviesContent />
    </Suspense>
  );
}
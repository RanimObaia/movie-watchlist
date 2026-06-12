// MovieCard — reusable card component displayed in the movies grid
// receives a Movie object as a prop and links to its detail page
"use client";
import Link from "next/link";
import Image from "next/image";
import { Movie } from "@/lib/movies";

export default function MovieCard({ movie }: { movie: Movie }) {
  return (
    <Link href={`/movies/${movie.id}`}>
      <div className="bg-gray-900 rounded-xl overflow-hidden hover:scale-105 transition-transform duration-300 cursor-pointer shadow-lg hover:shadow-red-500/20">
        
        {/* Poster Image */}
<div className="relative w-full h-72">
  <img
    src={movie.image}
    alt={movie.title}
    className="w-full h-full object-cover"
    onError={(e) => {
      (e.target as HTMLImageElement).src = `https://placehold.co/500x750/1a1a2e/white?text=${encodeURIComponent(movie.title)}`;
    }}
  />
</div>

        {/* Info */}
        <div className="p-4">
          {/* Title */}
          <h3 className="font-bold text-white text-sm truncate">{movie.title}</h3>

          {/* Year + Type */}
          <div className="flex items-center justify-between mt-1">
            <span className="text-gray-400 text-xs">{movie.year}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
              movie.type === "series"
                ? "bg-blue-600 text-white"
                : "bg-red-600 text-white"
            }`}>
              {movie.type === "series" ? "Series" : "Movie"}
            </span>
          </div>

          {/* Genre + Rating */}
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs text-gray-400 bg-gray-800 px-2 py-0.5 rounded-full">
              {movie.genre}
            </span>
            <span className="text-yellow-400 text-xs font-bold">⭐ {movie.rating}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
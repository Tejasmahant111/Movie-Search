import React from "react";

function Card({ movie, isInWatchlist, onToggleWatchlist }) {
  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg w-60 flex flex-col">
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "/placeholder.jpg"}
        alt={movie.Title}
        className="h-80 w-full object-cover"
      />

      {/* Info */}
      <div className="p-3 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-white truncate">
          {movie.Title}
        </h3>
        <p className="text-sm text-gray-300">{movie.Year}</p>

        {/* Watchlist button */}
        <button
          onClick={() => onToggleWatchlist(movie)}
          className={`mt-auto px-3 py-1 rounded text-sm font-medium transition-colors ${
            isInWatchlist(movie.imdbID)
              ? "bg-red-500 hover:bg-red-400 text-white"
              : "bg-orange-500 hover:bg-orange-400 text-white"
          }`}
        >
          {isInWatchlist(movie.imdbID) ? "Remove" : "Add to Watchlist"}
        </button>
      </div>
    </div>
  );
}

export default Card;

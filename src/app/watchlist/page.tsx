"use client";

import { useWatchlist } from "@/hooks/use-watchlist";
import { getMoviesByIds } from "@/lib/data";
import { MovieCard } from "@/components/movie-card";
import { ListVideo } from "lucide-react";

export default function WatchlistPage() {
  const { watchlist } = useWatchlist();
  const watchlistMovies = getMoviesByIds(watchlist);

  return (
    <div className="container mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <ListVideo className="h-8 w-8 text-primary" />
        <h1 className="text-4xl font-bold">My Watchlist</h1>
      </div>

      {watchlistMovies.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {watchlistMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-20 rounded-lg border-2 border-dashed border-border">
            <h2 className="text-2xl font-semibold mb-2">Your watchlist is empty.</h2>
            <p className="text-muted-foreground max-w-md">
                Browse movies and add your favorites to see them here.
            </p>
        </div>
      )}
    </div>
  );
}

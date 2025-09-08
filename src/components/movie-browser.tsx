"use client";

import { useState, useMemo } from 'react';
import type { Movie } from '@/types';
import { Input } from '@/components/ui/input';
import { MovieCard } from '@/components/movie-card';
import { Search } from 'lucide-react';

interface MovieBrowserProps {
  allMovies: Movie[];
}

export function MovieBrowser({ allMovies }: MovieBrowserProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMovies = useMemo(() => {
    if (!searchQuery) {
      return allMovies;
    }
    return allMovies.filter((movie) =>
      movie.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [allMovies, searchQuery]);

  const popularMovies = useMemo(() => [...allMovies].sort((a, b) => b.rating - a.rating).slice(0, 4), [allMovies]);
  const newReleases = useMemo(() => [...allMovies].sort((a, b) => b.year - a.year).slice(0, 4), [allMovies]);

  return (
    <div className="space-y-8">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search for movies..."
          className="w-full rounded-full bg-input pl-10 pr-4 py-6 text-lg"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {searchQuery ? (
        <section>
          <h2 className="text-2xl font-bold mb-4">Search Results</h2>
          {filteredMovies.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredMovies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          ) : (
            <p>No movies found for "{searchQuery}".</p>
          )}
        </section>
      ) : (
        <div className="space-y-12">
          <section>
            <h2 className="text-3xl font-bold mb-6 text-primary">Popular Now</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {popularMovies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </section>
          <section>
            <h2 className="text-3xl font-bold mb-6 text-accent">New Releases</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {newReleases.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </section>
          <section>
            <h2 className="text-3xl font-bold mb-6">All Movies</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {allMovies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

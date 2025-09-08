import { movies } from '@/lib/data';
import { MovieBrowser } from '@/components/movie-browser';

export default function BrowsePage() {
  return (
    <div className="container mx-auto">
      <MovieBrowser allMovies={movies} />
    </div>
  );
}

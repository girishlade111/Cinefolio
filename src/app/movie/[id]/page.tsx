import { getMovieById } from '@/lib/data';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Star } from 'lucide-react';
import { VideoPlayer } from '@/components/video-player';
import { WatchlistButton } from '@/components/watchlist-button';

export default function MoviePage({ params }: { params: { id: string } }) {
  const movie = getMovieById(params.id);

  if (!movie) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-5xl">
      <div className="mb-8">
        <VideoPlayer src={movie.videoUrl} title={movie.title} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <h1 className="text-4xl font-bold mb-2 text-primary">{movie.title}</h1>
          <div className="flex items-center gap-4 mb-4 text-muted-foreground">
            <span>{movie.year}</span>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span>{movie.rating.toFixed(1)}</span>
            </div>
          </div>
          <p className="text-lg leading-relaxed">{movie.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {movie.genre.map((g) => (
              <Badge key={g} variant="outline" className="text-lg py-1 px-3">
                {g}
              </Badge>
            ))}
          </div>
        </div>
        
        <div className="flex flex-col gap-4">
          <Image
            src={movie.posterUrl}
            alt={`Poster for ${movie.title}`}
            width={400}
            height={600}
            className="w-full h-auto object-cover rounded-lg shadow-lg"
            data-ai-hint={`${movie.genre[0].toLowerCase()}`}
          />
          <WatchlistButton movieId={movie.id} />
        </div>
      </div>
    </div>
  );
}

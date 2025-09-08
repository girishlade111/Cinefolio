"use client";

import Image from 'next/image';
import Link from 'next/link';
import type { Movie } from '@/types';
import { useWatchlist } from '@/hooks/use-watchlist';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Check } from 'lucide-react';
import { Badge } from './ui/badge';
import { motion, AnimatePresence } from 'framer-motion';

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  const { isInWatchlist, toggleWatchlist } = useWatchlist();
  const onWatchlist = isInWatchlist(movie.id);

  const handleWatchlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWatchlist(movie.id);
  };

  return (
    <motion.div whileHover={{ y: -5 }} transition={{ duration: 0.2 }}>
      <Link href={`/movie/${movie.id}`} className="block group">
        <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 border-border h-full flex flex-col">
          <div className="relative">
            <Image
              src={movie.posterUrl}
              alt={`Poster for ${movie.title}`}
              width={400}
              height={600}
              className="w-full h-auto object-cover aspect-[2/3] transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={`${movie.genre[0].toLowerCase()}`}
            />
            <div className="absolute top-2 right-2">
              <Button
                size="icon"
                variant={onWatchlist ? "secondary" : "default"}
                onClick={handleWatchlistToggle}
                className={`rounded-full h-10 w-10 transition-colors duration-300 ${onWatchlist ? 'bg-accent text-accent-foreground' : 'bg-primary/80 text-primary-foreground backdrop-blur-sm'}`}
                aria-label={onWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={onWatchlist ? "check" : "heart"}
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 90 }}
                    transition={{ duration: 0.2 }}
                  >
                    {onWatchlist ? <Check className="h-5 w-5" /> : <Heart className="h-5 w-5" />}
                  </motion.div>
                </AnimatePresence>
              </Button>
            </div>
          </div>
          <CardContent className="p-4 flex-grow flex flex-col">
            <h3 className="text-lg font-bold truncate group-hover:text-primary transition-colors">{movie.title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{movie.year}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {movie.genre.map(g => <Badge key={g} variant="secondary">{g}</Badge>)}
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}

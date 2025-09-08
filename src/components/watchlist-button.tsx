"use client";

import { useWatchlist } from "@/hooks/use-watchlist";
import { Button } from "./ui/button";
import { Heart, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function WatchlistButton({ movieId }: { movieId: string }) {
  const { isInWatchlist, toggleWatchlist } = useWatchlist();
  const onWatchlist = isInWatchlist(movieId);

  return (
    <Button
      onClick={() => toggleWatchlist(movieId)}
      variant={onWatchlist ? "secondary" : "default"}
      className="w-full py-6 text-lg transition-all duration-300"
      aria-label={onWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={onWatchlist ? "check" : "heart"}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="flex items-center justify-center gap-2"
        >
          {onWatchlist ? (
            <>
              <Check className="h-5 w-5" />
              <span>On My Watchlist</span>
            </>
          ) : (
            <>
              <Heart className="h-5 w-5" />
              <span>Add to Watchlist</span>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </Button>
  );
}

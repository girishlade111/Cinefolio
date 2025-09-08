"use client"

import { useState, useEffect, useCallback } from 'react';

const WATCHLIST_KEY = 'cinefolio-watchlist';

export function useWatchlist() {
  const [watchlist, setWatchlist] = useState<string[]>([]);

  useEffect(() => {
    try {
      const storedWatchlist = localStorage.getItem(WATCHLIST_KEY);
      if (storedWatchlist) {
        setWatchlist(JSON.parse(storedWatchlist));
      }
    } catch (error) {
      console.error('Failed to parse watchlist from localStorage', error);
      setWatchlist([]);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(WATCHLIST_KEY, JSON.stringify(watchlist));
    } catch (error) {
      console.error('Failed to save watchlist to localStorage', error);
    }
  }, [watchlist]);

  const addToWatchlist = useCallback((movieId: string) => {
    setWatchlist((prev) => {
      if (prev.includes(movieId)) {
        return prev;
      }
      return [...prev, movieId];
    });
  }, []);

  const removeFromWatchlist = useCallback((movieId: string) => {
    setWatchlist((prev) => prev.filter((id) => id !== movieId));
  }, []);

  const isInWatchlist = useCallback((movieId: string) => {
    return watchlist.includes(movieId);
  }, [watchlist]);
  
  const toggleWatchlist = useCallback((movieId: string) => {
    if (isInWatchlist(movieId)) {
      removeFromWatchlist(movieId);
    } else {
      addToWatchlist(movieId);
    }
  }, [isInWatchlist, addToWatchlist, removeFromWatchlist]);

  return { watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist, toggleWatchlist };
}

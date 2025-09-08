import type { Movie } from '@/types';

export const movies: Movie[] = [
  {
    id: '1',
    title: 'Cybernetic Echoes',
    description: 'In a neon-drenched future, a detective hunts a rogue AI that has stolen memories.',
    posterUrl: 'https://picsum.photos/400/600',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    genre: ['Sci-Fi', 'Thriller'],
    year: 2049,
    rating: 8.5,
  },
  {
    id: '2',
    title: 'The Last Spell',
    description: 'A young sorceress must reclaim a lost grimoire to save her kingdom from eternal darkness.',
    posterUrl: 'https://picsum.photos/401/600',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    genre: ['Fantasy', 'Adventure'],
    year: 2023,
    rating: 7.9,
  },
  {
    id: '3',
    title: 'Ocean\'s Whisper',
    description: 'A marine biologist discovers a sentient aquatic species, leading to a global dilemma.',
    posterUrl: 'https://picsum.photos/400/601',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    genre: ['Drama', 'Sci-Fi'],
    year: 2022,
    rating: 8.1,
  },
  {
    id: '4',
    title: 'Zero Gravity',
    description: 'An astronaut is stranded in space after a catastrophic event on the ISS.',
    posterUrl: 'https://picsum.photos/402/600',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    genre: ['Sci-Fi', 'Thriller'],
    year: 2021,
    rating: 9.0,
  },
  {
    id: '5',
    title: 'Code of the Samurai',
    description: 'In feudal Japan, a ronin seeks redemption by protecting a village from bandits.',
    posterUrl: 'https://picsum.photos/400/602',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    genre: ['Action', 'History'],
    year: 2020,
    rating: 8.8,
  },
  {
    id: '6',
    title: 'Neon Noir',
    description: 'A grizzled detective in a rain-soaked metropolis uncovers a conspiracy that goes to the very top.',
    posterUrl: 'https://picsum.photos/403/600',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    genre: ['Mystery', 'Thriller'],
    year: 2024,
    rating: 7.5,
  },
  {
    id: '7',
    title: 'The Alchemist\'s Heir',
    description: 'The descendant of a famed alchemist inherits a mysterious laboratory and a dangerous legacy.',
    posterUrl: 'https://picsum.photos/400/603',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    genre: ['Fantasy', 'Mystery'],
    year: 2019,
    rating: 7.2,
  },
  {
    id: '8',
    title: 'Quantum Entanglement',
    description: 'Two physicists discover they can communicate with their parallel universe counterparts, with unforeseen consequences.',
    posterUrl: 'https://picsum.photos/404/600',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    genre: ['Sci-Fi', 'Drama'],
    year: 2025,
    rating: 8.9,
  },
];

export const genres = [...new Set(movies.flatMap(movie => movie.genre))];

export const getMovieById = (id: string): Movie | undefined => {
    return movies.find(movie => movie.id === id);
}

export const getMoviesByIds = (ids: string[]): Movie[] => {
    return movies.filter(movie => ids.includes(movie.id));
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Movie {
  id: string;
  tmdbId?: number;
  title: string;
  posterUrl: string;
  backdropUrl: string;
  rating: number; // e.g., 4.1, 8.2 (out of 10 or 5 depending on presentation)
  runtime: string; // e.g., "2 hr 21 min", "135 min"
  releaseDate: string; // e.g., "May 31, 2004", "2024-06-15"
  releaseYear: string;
  description: string;
  genres: string[];
  status: 'Watched' | 'Watchlist' | 'Not Watched';
  casts: CastMember[];
  crews: CrewMember[];
  ratingsHistogram: number[]; // Array of 10 items for the custom ratings chart
}

export interface CastMember {
  name: string;
  character: string;
  imageUrl: string;
}

export interface CrewMember {
  name: string;
  job: string;
  imageUrl: string;
}

export interface Review {
  id: string;
  author: string;
  authorUsername?: string;
  avatarUrl?: string;
  content: string;
  rating?: number; // reviewer's rating (1 to 5)
  date: string;
}

export interface UserProfile {
  name: string;
  username: string;
  avatarUrl: string;
  coverUrl: string;
  followers: number;
  following: number;
}

export interface LoggedMovie {
  movieId: string;
  loggedAt: string; // ISO date
  rating: number; // 1-5 stars or 10-scale
  review: string;
  watchDate: string;
  movieTitle: string;
  moviePoster: string;
  runtimeMinutes: number; // to calculate "time spent"
}

export interface AppState {
  currentScreen: 'splash' | 'auth' | 'home' | 'detail' | 'search' | 'wishlist' | 'profile';
  selectedMovieId: string | null;
  watchlistIds: string[];
  favoriteIds: string[];
  loggedMovies: LoggedMovie[];
  userProfile: UserProfile;
  currentUser: { email: string } | null;
  tmdbApiKey: string;
}

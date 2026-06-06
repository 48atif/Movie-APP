/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Movie, CastMember, CrewMember, Review } from '../types';
import { MOCK_MOVIES, MOCK_REVIEWS_MAP } from '../data';

export class TmdbService {
  private apiKey: string = '';

  constructor(apiKey?: string) {
    if (apiKey) {
      this.apiKey = apiKey;
    }
  }

  setApiKey(key: string) {
    this.apiKey = key;
  }

  private hasKey(): boolean {
    return !!this.apiKey && this.apiKey.trim().length > 10;
  }

  private getHeaders() {
    // If it's a v4 Read Access Token (starts with ey...)
    if (this.apiKey.startsWith('ey')) {
      return {
        'Authorization': `Bearer ${this.apiKey}`,
        'accept': 'application/json'
      };
    }
    return null;
  }

  private getUrl(endpoint: string, params: Record<string, string> = {}): string {
    const url = new URL(`https://api.themoviedb.org/3/${endpoint}`);
    
    // If not using Bearer v4 auth, add standard api_key to query param
    if (!this.apiKey.startsWith('ey')) {
      url.searchParams.append('api_key', this.apiKey);
    }

    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.append(key, value);
    });

    return url.toString();
  }

  async getTrending(): Promise<Movie[]> {
    if (!this.hasKey()) return MOCK_MOVIES;

    try {
      const response = await fetch(
        this.getUrl('trending/movie/day'),
        this.getHeaders() ? { headers: this.getHeaders()! } : undefined
      );
      if (!response.ok) throw new Error('Failed to fetch trending');
      const data = await response.json();
      return this.transformList(data.results.slice(0, 10));
    } catch (e) {
      console.error(e);
      return MOCK_MOVIES; // graceful fallback
    }
  }

  async getPopular(): Promise<Movie[]> {
    if (!this.hasKey()) return MOCK_MOVIES.slice(0, 4);

    try {
      const response = await fetch(
        this.getUrl('movie/popular'),
        this.getHeaders() ? { headers: this.getHeaders()! } : undefined
      );
      if (!response.ok) throw new Error('Failed to fetch popular');
      const data = await response.json();
      return this.transformList(data.results.slice(0, 10));
    } catch (e) {
      console.error(e);
      return MOCK_MOVIES.slice(0, 4);
    }
  }

  async getUpcoming(): Promise<Movie[]> {
    if (!this.hasKey()) {
      return MOCK_MOVIES.filter(m => m.id === 'deadpool-wolverine' || m.id === 'despicable-me-4' || m.id === 'quiet-place');
    }

    try {
      const response = await fetch(
        this.getUrl('movie/upcoming'),
        this.getHeaders() ? { headers: this.getHeaders()! } : undefined
      );
      if (!response.ok) throw new Error('Failed to fetch upcoming');
      const data = await response.json();
      return this.transformList(data.results.slice(0, 10));
    } catch (e) {
      console.error(e);
      return MOCK_MOVIES.filter(m => m.id === 'deadpool-wolverine' || m.id === 'despicable-me-4' || m.id === 'quiet-place');
    }
  }

  async searchMovies(query: string): Promise<Movie[]> {
    if (!query || query.trim().length === 0) return [];
    if (!this.hasKey()) {
      // Local fallback search
      return MOCK_MOVIES.filter(movie => 
        movie.title.toLowerCase().includes(query.toLowerCase()) ||
        movie.genres.some(g => g.toLowerCase().includes(query.toLowerCase()))
      );
    }

    try {
      const response = await fetch(
        this.getUrl('search/movie', { query }),
        this.getHeaders() ? { headers: this.getHeaders()! } : undefined
      );
      if (!response.ok) throw new Error('Failed to search');
      const data = await response.json();
      return this.transformList(data.results.slice(0, 15));
    } catch (e) {
      console.error(e);
      return MOCK_MOVIES.filter(movie => movie.title.toLowerCase().includes(query.toLowerCase()));
    }
  }

  async getMovieDetails(id: string): Promise<Movie | null> {
    // Check if it's a mock ID
    const mock = MOCK_MOVIES.find(m => m.id === id);
    if (mock && !this.hasKey()) return mock;

    if (!this.hasKey()) {
      return mock || null;
    }

    try {
      // TMDB details
      const detailUrl = this.getUrl(`movie/${id}`);
      const creditsUrl = this.getUrl(`movie/${id}/credits`);
      
      const config = this.getHeaders() ? { headers: this.getHeaders()! } : undefined;

      const [detailRes, creditsRes] = await Promise.all([
        fetch(detailUrl, config),
        fetch(creditsUrl, config)
      ]);

      if (!detailRes.ok) throw new Error('Failed to fetch details');
      
      const details = await detailRes.json();
      let casts: CastMember[] = [];
      let crews: CrewMember[] = [];

      if (creditsRes.ok) {
        const credits = await creditsRes.json();
        casts = (credits.cast || []).slice(0, 10).map((c: any) => ({
          name: c.name,
          character: c.character,
          imageUrl: c.profile_path ? `https://image.tmdb.org/t/p/w185${c.profile_path}` : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80'
        }));
        crews = (credits.crew || []).filter((cr: any) => cr.job === 'Director' || cr.job === 'Screenplay' || cr.job === 'Writer').slice(0, 3).map((c: any) => ({
          name: c.name,
          job: c.job,
          imageUrl: c.profile_path ? `https://image.tmdb.org/t/p/w185${c.profile_path}` : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80'
        }));
      }

      return {
        id: details.id.toString(),
        tmdbId: details.id,
        title: details.title,
        posterUrl: details.poster_path ? `https://image.tmdb.org/t/p/w500${details.poster_path}` : 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=300&auto=format&fit=crop&q=80',
        backdropUrl: details.backdrop_path ? `https://image.tmdb.org/t/p/w1280${details.backdrop_path}` : 'https://images.unsplash.com/photo-1547891654-e66ed7edd96c?w=1000&auto=format&fit=crop&q=80',
        rating: Math.round((details.vote_average / 2) * 10) / 10, // scaling 10 to 5 for standard stars and Figma rating
        runtime: details.runtime ? `${Math.floor(details.runtime / 60)} hr ${details.runtime % 60} min` : 'N/A',
        releaseDate: details.release_date ? new Date(details.release_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'N/A',
        releaseYear: details.release_date ? details.release_date.split('-')[0] : 'N/A',
        genres: (details.genres || []).map((g: any) => g.name),
        description: details.overview || 'No description available.',
        status: 'Not Watched',
        casts,
        crews,
        ratingsHistogram: [5, 10, 20, 30, 50, 90, 140, 200, 350, 480]
      };
    } catch (e) {
      console.error(e);
      return mock || null;
    }
  }

  async getMovieReviews(id: string): Promise<Review[]> {
    const mockReviews = MOCK_REVIEWS_MAP[id] || [];
    if (!this.hasKey()) return mockReviews;

    try {
      const response = await fetch(
        this.getUrl(`movie/${id}/reviews`),
        this.getHeaders() ? { headers: this.getHeaders()! } : undefined
      );
      if (!response.ok) throw new Error('Reviews load failure');
      const data = await response.json();
      
      const apiReviews = (data.results || []).slice(0, 5).map((r: any) => ({
        id: r.id,
        author: r.author_details.name || r.author,
        authorUsername: r.author_details.username ? `@${r.author_details.username}` : undefined,
        avatarUrl: r.author_details.avatar_path 
          ? (r.author_details.avatar_path.startsWith('/http') 
              ? r.author_details.avatar_path.substring(1) 
              : `https://image.tmdb.org/t/p/w185${r.author_details.avatar_path}`)
          : `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80`,
        content: r.content,
        rating: r.author_details.rating ? Math.round(r.author_details.rating / 2) : undefined,
        date: r.created_at ? new Date(r.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'N/A'
      }));

      return [...mockReviews, ...apiReviews];
    } catch (e) {
      console.error(e);
      return mockReviews;
    }
  }

  private transformList(results: any[]): Movie[] {
    return results.map((details: any) => ({
      id: details.id.toString(),
      tmdbId: details.id,
      title: details.title,
      posterUrl: details.poster_path ? `https://image.tmdb.org/t/p/w300${details.poster_path}` : 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=300&auto=format&fit=crop&q=80',
      backdropUrl: details.backdrop_path ? `https://image.tmdb.org/t/p/w780${details.backdrop_path}` : 'https://images.unsplash.com/photo-1547891654-e66ed7edd96c?w=1000&auto=format&fit=crop&q=80',
      rating: Math.round((details.vote_average / 2) * 10) / 10,
      runtime: 'N/A', // lazy loading
      releaseDate: details.release_date ? new Date(details.release_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'N/A',
      releaseYear: details.release_date ? details.release_date.split('-')[0] : 'N/A',
      genres: [], // loaded later or generic
      description: details.overview || '',
      status: 'Not Watched',
      casts: [],
      crews: [],
      ratingsHistogram: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
    }));
  }
}
export const defaultTmdbService = new TmdbService();

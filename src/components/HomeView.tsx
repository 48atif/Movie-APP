/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Movie } from '../types';
import { Star, RefreshCw, Film } from 'lucide-react';

interface HomeViewProps {
  displayName: string;
  trendingMovies: Movie[];
  upcomingMovies: Movie[];
  onSelectMovie: (id: string) => void;
  onRefresh: () => void;
  isLoading: boolean;
}

export default function HomeView({
  displayName,
  trendingMovies,
  upcomingMovies,
  onSelectMovie,
  onRefresh,
  isLoading
}: HomeViewProps) {
  return (
    <div className="absolute inset-0 bg-[#050505] overflow-y-auto pb-24 scrollbar-none select-none">
      {/* Dynamic Header */}
      <div id="home_top_header" className="sticky top-0 bg-[#050505]/95 backdrop-blur-md px-4 py-4 flex justify-between items-center z-10 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#f27d26] flex items-center justify-center">
            <Film className="w-4 h-4 text-black" />
          </div>
          <span style={{ fontFamily: 'Georgia, serif' }} className="text-sm font-bold tracking-tight text-white italic flex items-center gap-1">
            <span className="bg-[#f27d26] text-black px-1 rounded-sm not-italic font-sans font-extrabold text-[10px]">C</span> CINEPHILER
          </span>
        </div>
        <button
          onClick={onRefresh}
          className="text-[#f27d26] hover:bg-white/5 p-1.5 rounded-full transition-all active:rotate-180 duration-500"
          title="Refresh Feed"
        >
          <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="px-4 py-4">
        {/* Welcome messages */}
        <div id="home_welcome_box" className="mb-6">
          <h2 style={{ fontFamily: 'Georgia, serif' }} className="text-xl text-white italic">
            Welcome back, <span className="text-[#f27d26] font-bold not-italic font-mono">{displayName}</span>!
          </h2>
          <p className="text-xs text-white/40 mt-1">
            Review or log films you&rsquo;ve watched...
          </p>
        </div>

        {/* Carousel: New Releases */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h3 style={{ fontFamily: 'Georgia, serif' }} className="text-white text-sm font-bold italic tracking-tight">New Releases</h3>
            <span className="text-[10px] text-[#f27d26] font-semibold uppercase tracking-widest cursor-pointer">See All</span>
          </div>

          <div id="home_new_releases_shelf" className="flex gap-4 overflow-x-auto pb-2 scrollbar-none snap-x -mx-4 px-4">
            {isLoading ? (
              <div className="w-full h-48 flex items-center justify-center text-xs text-white/40">
                Loading feeds from TMDB...
              </div>
            ) : (
              trendingMovies.map((movie) => (
                <div
                  key={movie.id}
                  onClick={() => onSelectMovie(movie.id)}
                  className="w-32 flex-shrink-0 snap-start cursor-pointer group active:scale-95 transition-transform"
                >
                  <div className="aspect-[2/3] w-full rounded-xl overflow-hidden relative shadow-lg border border-white/5 bg-white/5">
                    {movie.posterUrl ? (
                      <img
                        referrerPolicy="no-referrer"
                        src={movie.posterUrl}
                        alt={movie.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center"><Film className="w-6 h-6 text-white/20" /></div>
                    )}
                  </div>
                  <h4 className="text-white text-xs font-semibold mt-2.5 truncate w-full group-hover:text-[#f27d26] transition-colors">{movie.title}</h4>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Star className="w-3 h-3 fill-[#f27d26] text-[#f27d26]" />
                    <span className="text-[10px] font-semibold text-white/60">{movie.rating.toFixed(1)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Categories / Custom sections representing "Upcoming movies" in screenshot */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 style={{ fontFamily: 'Georgia, serif' }} className="text-white text-sm font-bold italic tracking-tight">Upcoming movies</h3>
            <span className="text-[10px] text-white/40 font-mono uppercase tracking-wider">2026 List</span>
          </div>

          <div id="home_upcoming_list" className="space-y-3">
            {isLoading ? (
              <div className="w-full py-12 flex items-center justify-center text-xs text-white/40">
                Refreshing TMDB upcomings...
              </div>
            ) : (
              upcomingMovies.map((movie) => (
                <div
                  key={movie.id}
                  onClick={() => onSelectMovie(movie.id)}
                  className="flex items-center gap-4 bg-white/5 p-2.5 rounded-xl border border-white/5 hover:border-[#f27d26]/35 transition-colors cursor-pointer group active:scale-[0.99]"
                >
                  <div className="w-14 aspect-[2/3] rounded-lg overflow-hidden bg-black flex-shrink-0 border border-white/5">
                    <img
                      referrerPolicy="no-referrer"
                      src={movie.posterUrl}
                      alt={movie.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-grow min-w-0">
                    <h4 className="text-white text-xs font-semibold group-hover:text-[#f27d26] transition-colors truncate">{movie.title}</h4>
                    <p className="text-[9px] text-[#f27d26] font-bold mt-1 uppercase bg-[#f27d26]/10 px-1.5 py-0.5 rounded inline-block font-mono">
                      {movie.releaseDate}
                    </p>
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <Star className="w-3.5 h-3.5 fill-[#f27d26] text-[#f27d26]" />
                      <span className="text-[11px] font-bold text-white">{movie.rating.toFixed(1)}</span>
                      <span className="text-[11px] text-white/40">• {movie.genres?.[0] || 'Drama'}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

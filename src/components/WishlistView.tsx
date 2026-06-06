/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Movie } from '../types';
import { Bookmark, Star } from 'lucide-react';

interface WishlistViewProps {
  watchlistMovies: Movie[];
  onSelectMovie: (id: string) => void;
}

export default function WishlistView({ watchlistMovies, onSelectMovie }: WishlistViewProps) {
  return (
    <div className="absolute inset-0 bg-[#050505] flex flex-col pb-24 select-none">
      <div className="px-4 pt-6 pb-4 border-b border-white/5">
        <h2 style={{ fontFamily: 'Georgia, serif' }} className="text-xl font-bold text-white italic tracking-tight leading-none">My Wishlist</h2>
        <p className="text-[10px] text-white/40 mt-1 uppercase tracking-widest font-semibold font-mono">
          Saved Films ({watchlistMovies.length})
        </p>
      </div>

      <div className="flex-grow overflow-y-auto px-4 py-4 scrollbar-none">
        {watchlistMovies.length === 0 ? (
          <div className="text-center py-20 flex flex-col items-center">
            <Bookmark className="w-14 h-14 text-white/10 mb-4 animate-bounce" style={{ animationDuration: '4s' }} />
            <p className="text-xs text-white/40">Your review list is empty.</p>
            <p className="text-[10px] text-white/20 mt-1 max-w-[200px] mx-auto leading-relaxed">
              Add movies to your watchlist from the movie detail page to bookmark them here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {watchlistMovies.map((movie) => (
              <div
                key={movie.id}
                onClick={() => onSelectMovie(movie.id)}
                className="bg-white/5 rounded-xl overflow-hidden border border-white/5 cursor-pointer group active:scale-95 transition-transform"
              >
                <div className="aspect-[2/3] w-full relative border-b border-white/5">
                  <img
                    referrerPolicy="no-referrer"
                    src={movie.posterUrl}
                    alt={movie.title}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-1.5 py-0.5 rounded flex items-center gap-0.5 font-mono text-[9px] border border-white/5">
                    <Star className="w-2.5 h-2.5 fill-[#f27d26] text-[#f27d26]" />
                    <span className="text-white font-bold">{movie.rating.toFixed(1)}</span>
                  </div>
                </div>
                <div className="p-2.5 bg-black/40">
                  <h4 className="text-white text-xs font-semibold truncate group-hover:text-[#f27d26] transition-colors">
                    {movie.title}
                  </h4>
                  <p className="text-[9px] text-white/40 font-mono mt-0.5 uppercase tracking-wider">{movie.releaseYear}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

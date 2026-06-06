/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Movie } from '../types';
import { Search, Film, Star, AlertCircle } from 'lucide-react';

interface SearchViewProps {
  onSearch: (query: string) => Promise<Movie[]>;
  onSelectMovie: (id: string) => void;
}

export default function SearchView({ onSearch, onSelectMovie }: SearchViewProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearchChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const text = e.target.value;
    setQuery(text);
    setSearched(true);

    if (text.trim().length === 0) {
      setResults([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const searchRes = await onSearch(text);
    setResults(searchRes);
    setLoading(false);
  };

  return (
    <div className="absolute inset-0 bg-[#050505] flex flex-col pb-24 select-none">
      <div className="px-4 pt-6 pb-4 border-b border-white/5">
        <h2 style={{ fontFamily: 'Georgia, serif' }} className="text-xl font-bold text-white italic tracking-tight leading-none mb-4">Search Movies</h2>
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            type="text"
            value={query}
            onChange={handleSearchChange}
            placeholder="Type titles, cast, genres..."
            className="w-full bg-white/5 border border-white/10 focus:border-[#f27d26]/50 focus:outline-none text-white rounded-xl pl-11 pr-4 py-3 text-xs tracking-wider transition-colors placeholder:text-white/20"
          />
        </div>
      </div>

      <div className="flex-grow overflow-y-auto px-4 py-4 scrollbar-none">
        {loading ? (
          <div className="flex items-center justify-center py-20 text-[#f27d26]">
            <div className="w-6 h-6 border-2 border-t-transparent border-[#f27d26] rounded-full animate-spin mr-2" />
            <span className="text-xs font-semibold uppercase tracking-wider font-mono">Searching Index</span>
          </div>
        ) : results.length > 0 ? (
          <div className="space-y-2.5">
            {results.map((movie) => (
              <div
                key={movie.id}
                onClick={() => onSelectMovie(movie.id)}
                className="flex items-center gap-3 bg-white/5 border border-white/5 p-2 rounded-xl cursor-pointer group hover:border-[#f27d26]/35 transition-colors"
               >
                <div className="w-10 aspect-[2/3] bg-black rounded overflow-hidden flex-shrink-0 border border-white/10">
                  <img
                    referrerPolicy="no-referrer"
                    src={movie.posterUrl}
                    alt={movie.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-grow min-w-0">
                  <h4 className="text-white text-xs font-semibold truncate group-hover:text-[#f27d26] transition-colors">
                    {movie.title}
                  </h4>
                  <div className="flex items-center gap-1.5 mt-1 font-mono text-[9px] text-white/40">
                    <span className="flex items-center gap-0.5"><Star className="w-3 h-3 fill-[#f27d26] text-[#f27d26]" /> {movie.rating.toFixed(1)}</span>
                    <span>•</span>
                    <span>{movie.releaseYear}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : searched ? (
          <div className="text-center py-20 flex flex-col items-center">
            <AlertCircle className="w-12 h-12 text-white/20 mb-3" />
            <p className="text-xs text-white/40">No files correspond to your query</p>
            <p className="text-[10px] text-white/20 mt-1">Try keywords like &ldquo;Harry&rdquo;, &ldquo;Inside&rdquo;, &ldquo;Deadpool&rdquo;</p>
          </div>
        ) : (
          <div className="text-center py-20 text-white/20 flex flex-col items-center">
            <Film className="w-16 h-16 opacity-20 mb-4" />
            <p className="text-xs tracking-wider uppercase font-mono">Type query above to trigger Search</p>
          </div>
        )}
      </div>
    </div>
  );
}

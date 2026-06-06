/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Movie, Review } from '../types';
import { TmdbService } from '../services/tmdb';
import { ChevronLeft, Star, Clock, Bookmark, Film, PlusCircle, CheckCircle } from 'lucide-react';

interface MovieDetailViewProps {
  movieId: string;
  tmdbApiKey: string;
  watchlistIds: string[];
  favoriteIds: string[];
  onToggleWatchlist: (movie: Movie) => void;
  onToggleFavorite: (movie: Movie) => void;
  onLogMovie: (params: {
    movie: Movie;
    rating: number;
    review: string;
    watchDate: string;
    runtimeMinutes: number;
  }) => void;
  onBack: () => void;
}

export default function MovieDetailView({
  movieId,
  tmdbApiKey,
  watchlistIds,
  favoriteIds,
  onToggleWatchlist,
  onToggleFavorite,
  onLogMovie,
  onBack
}: MovieDetailViewProps) {
  const [movie, setMovie] = useState<Movie | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'casts' | 'crews'>('casts');

  // Logger modal state
  const [showLogModal, setShowLogModal] = useState(false);
  const [logRating, setLogRating] = useState(4);
  const [logReviewText, setLogReviewText] = useState('');
  const [logWatchDate, setLogWatchDate] = useState(new Date().toISOString().split('T')[0]);

  const tmdb = new TmdbService(tmdbApiKey);

  useEffect(() => {
    async function loadDetails() {
      setLoading(true);
      const detail = await tmdb.getMovieDetails(movieId);
      if (detail) {
        setMovie(detail);
        const revs = await tmdb.getMovieReviews(movieId);
        setReviews(revs);
      }
      setLoading(false);
    }
    loadDetails();
  }, [movieId, tmdbApiKey]);

  if (loading) {
    return (
      <div className="absolute inset-0 bg-[#050505] flex items-center justify-center text-[#f27d26]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-t-transparent border-[#f27d26] rounded-full animate-spin" />
          <span className="text-xs font-semibold text-white/40 tracking-wider uppercase">Fetching Details</span>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="absolute inset-0 bg-[#050505] flex items-center justify-center p-6 text-center text-white">
        <div>
          <p className="text-sm text-white/40">Movie records not found.</p>
          <button onClick={onBack} className="mt-4 text-[#f27d26] flex items-center gap-1 mx-auto text-xs font-bold uppercase tracking-wider">
            <ChevronLeft className="w-4 h-4" /> Go Back
          </button>
        </div>
      </div>
    );
  }

  const inWatchlist = watchlistIds.includes(movie.id);
  const isFavorite = favoriteIds.includes(movie.id);

  // Parse runtime for minute conversions
  let runtimeMin = 135;
  if (movie.runtime && movie.runtime.includes('hr')) {
    const parts = movie.runtime.split('hr');
    const hrs = parseInt(parts[0].trim());
    const mins = parts[1] && parts[1].includes('min') ? parseInt(parts[1].replace('min', '').trim()) : 0;
    runtimeMin = (hrs * 60) + mins;
  }

  const handleLoggedSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogMovie({
      movie,
      rating: logRating,
      review: logReviewText,
      watchDate: logWatchDate,
      runtimeMinutes: runtimeMin
    });
    setShowLogModal(false);
    setLogReviewText('');
  };

  return (
    <div className="absolute inset-0 bg-[#050505] overflow-y-auto pb-24 scrollbar-none select-none">
      {/* 1. Glass Backdrop and Floating Header */}
      <div className="relative h-60 w-full overflow-hidden">
        <img
          referrerPolicy="no-referrer"
          src={movie.backdropUrl}
          alt={movie.title}
          className="w-full h-full object-cover scale-102"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-[#050505]/20" />
        
        {/* Navigation arrow overlay */}
        <button
          onClick={onBack}
          className="absolute top-4 left-4 bg-black/50 backdrop-blur-md p-2 rounded-full border border-white/10 text-[#f27d26] hover:bg-black/70 active:scale-95 transition-all outline-none cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Poster + Meta absolute layout */}
        <div className="absolute bottom-4 left-4 right-4 flex items-end gap-4">
          <div className="w-20 aspect-[2/3] rounded-lg overflow-hidden bg-white/5 border border-white/10 shadow-lg shadow-black/80 flex-shrink-0">
            <img
              referrerPolicy="no-referrer"
              src={movie.posterUrl}
              alt={movie.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-grow min-w-0 pb-1.5">
            <h2 style={{ fontFamily: 'Georgia, serif' }} className="text-white text-base font-bold italic tracking-tight leading-tight line-clamp-2">
              {movie.title}
            </h2>
            <div className="flex items-center gap-2 mt-2 text-[10px] text-white/60 font-semibold font-mono">
              <span className="bg-white/10 px-1.5 py-0.5 rounded-sm text-white">{movie.releaseYear}</span>
              <span>•</span>
              <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-[#f27d26]" /> {movie.runtime || 'N/A'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Interactive action buttons (Bookmark + Log) */}
      <div className="px-4 py-3 flex gap-3.5 border-b border-white/5">
        <button
          onClick={() => onToggleWatchlist(movie)}
          className={`flex-grow py-3 px-4 border rounded-xl flex items-center justify-center gap-2 text-xs font-bold transition-all duration-300 cursor-pointer ${
            inWatchlist 
              ? 'border-[#f27d26] bg-[#f27d26]/10 text-[#f27d26]' 
              : 'border-white/10 text-white hover:border-[#f27d26]/40'
          }`}
        >
          <Bookmark className={`w-4 h-4 ${inWatchlist ? 'fill-[#f27d26]' : ''}`} />
          {inWatchlist ? 'Saved in Watchlist' : 'Add to Wishlist'}
        </button>

        <button
          onClick={() => setShowLogModal(true)}
          className="bg-[#f27d26] hover:bg-[#ff9a52] text-black font-extrabold py-3 px-6 rounded-xl text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-all outline-none cursor-pointer"
        >
          <PlusCircle className="w-4 h-4 text-black" />
          Log Film
        </button>
      </div>

      <div className="px-4 py-4 space-y-6">
        {/* Genre Tags */}
        {movie.genres?.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {movie.genres.map((genre) => (
              <span key={genre} className="bg-white/5 text-white/60 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider font-mono border border-white/5">
                {genre}
              </span>
            ))}
          </div>
        )}

        {/* Synopsis Section */}
        <div>
          <h3 style={{ fontFamily: 'Georgia, serif' }} className="text-white text-xs font-bold italic tracking-tight text-white/50 mb-2.5">Synopsis</h3>
          <p className="text-xs text-white/70 leading-relaxed font-light">{movie.description}</p>
        </div>

        {/* 4. Tabs: Casts vs Crews Section */}
        <div>
          <div className="flex border-b border-white/5 mb-4">
            <button
              onClick={() => setActiveTab('casts')}
              className={`pb-2.5 px-3.5 text-xs font-bold tracking-wider uppercase border-b-2 transition-all cursor-pointer ${
                activeTab === 'casts' ? 'border-[#f27d26] text-white' : 'border-transparent text-white/40 hover:text-white'
              }`}
            >
              Casts
            </button>
            <button
              onClick={() => setActiveTab('crews')}
              className={`pb-2.5 px-3.5 text-xs font-bold tracking-wider uppercase border-b-2 transition-all cursor-pointer ${
                activeTab === 'crews' ? 'border-[#f27d26] text-white' : 'border-transparent text-white/40 hover:text-white'
              }`}
            >
              Crews
            </button>
          </div>

          {activeTab === 'casts' ? (
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none -mx-4 px-4 snap-x">
              {movie.casts?.length > 0 ? (
                movie.casts.map((cast, index) => (
                  <div key={index} className="w-16 flex-shrink-0 text-center snap-start">
                    <div className="w-14 h-14 rounded-full overflow-hidden mx-auto bg-white/5 border border-white/10 shadow-sm relative">
                      {cast.imageUrl ? (
                        <img referrerPolicy="no-referrer" src={cast.imageUrl} alt={cast.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[10px] text-white/30 font-mono">Head</div>
                      )}
                    </div>
                    <p className="text-[10px] text-white font-bold truncate mt-2 leading-none w-full">{cast.name}</p>
                    <p className="text-[9px] text-white/40 truncate mt-0.5 w-full font-light">{cast.character}</p>
                  </div>
                ))
              ) : (
                <div className="w-full text-center py-4 text-xs text-white/40">No cast listing verified</div>
              )}
            </div>
          ) : (
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none -mx-4 px-4 snap-x">
              {movie.crews?.length > 0 ? (
                movie.crews.map((crew, index) => (
                  <div key={index} className="w-20 flex-shrink-0 text-center snap-start">
                    <div className="w-12 h-12 rounded-full overflow-hidden mx-auto bg-white/5 border border-white/10 flex items-center justify-center">
                      <Film className="w-5 h-5 text-[#f27d26]" />
                    </div>
                    <p className="text-[10px] text-white font-bold truncate mt-2 leading-none w-full">{crew.name}</p>
                    <p className="text-[9px] text-[#f27d26] truncate mt-0.5 w-full font-semibold uppercase tracking-wider">{crew.job}</p>
                  </div>
                ))
              ) : (
                <div className="w-full text-center py-4 text-xs text-white/40">No crew details loaded</div>
              )}
            </div>
          )}
        </div>

        {/* 5. Custom rating bar charts representation */}
        <div className="bg-white/5 p-4 rounded-xl border border-white/10 shadow-inner">
          <div className="flex justify-between items-center mb-4">
            <span style={{ fontFamily: 'Georgia, serif' }} className="text-[10px] font-bold italic text-white/50 uppercase tracking-widest">Ratings Distribution</span>
            <div className="flex items-center gap-1 bg-black px-2.5 py-0.5 rounded-full border border-white/10 font-mono">
              <Star className="w-3.5 h-3.5 text-[#f27d26] fill-[#f27d26]" />
              <span className="text-xs font-bold text-white">{movie.rating.toFixed(1)}</span>
              <span className="text-[10px] text-white/40">/5.0</span>
            </div>
          </div>
          
          {/* Stylized Histogram columns resembling Figma screen */}
          <div className="flex items-end justify-between gap-1.5 h-16 pt-2">
            {(movie.ratingsHistogram || [5, 12, 18, 30, 48, 80, 140, 220, 310, 480]).map((hValue, i) => {
              // calculate percentage height relative to highest values (max 480)
              const max = 480;
              const pct = Math.max(8, (hValue / max) * 100);
              return (
                <div key={i} className="flex-grow flex flex-col items-center">
                  <div className="w-full bg-white/10 group cursor-pointer relative rounded-t-sm" style={{ height: `${pct}%` }}>
                    <div className="absolute inset-0 bg-[#f27d26]/10 group-hover:bg-[#f27d26]/40 transition-colors rounded-t-sm" />
                    {i === 7 || i === 8 ? (
                      <div className="absolute inset-0 bg-[#f27d26] rounded-t-sm shadow-md" /> // highlighted columns as in Figma design
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex justify-between text-[8px] text-white/40 font-mono mt-2 uppercase tracking-wide">
            <span>Critical Avoid</span>
            <span>Outstanding</span>
          </div>
        </div>

        {/* 6. User Reviews */}
        <div>
          <h3 style={{ fontFamily: 'Georgia, serif' }} className="text-white text-xs font-bold italic tracking-tight text-white/50 mb-4">Reviews</h3>
          <div className="space-y-4">
            {reviews.length > 0 ? (
              reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="bg-white/5 p-4 rounded-xl border border-white/5 hover:border-white/10 transition-all shadow-md relative"
                >
                  <div className="flex justify-between items-center mb-2.5">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full overflow-hidden bg-black border border-white/10">
                        {rev.avatarUrl ? (
                          <img referrerPolicy="no-referrer" src={rev.avatarUrl} alt={rev.author} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full bg-[#f27d26]/10 flex items-center justify-center text-[10px] text-[#f27d26] font-bold">A</div>
                        )}
                      </div>
                      <div>
                        <p className="text-xs text-white font-bold leading-none">{rev.author}</p>
                        {rev.authorUsername && (
                          <p className="text-[10px] text-white/40 leading-none mt-1 font-light">{rev.authorUsername}</p>
                        )}
                      </div>
                    </div>
                    {rev.rating ? (
                      <div className="flex items-center gap-0.5 bg-black px-1.5 py-0.5 rounded-sm border border-white/10 font-mono">
                        <Star className="w-2.5 h-2.5 fill-[#f27d26] text-[#f27d26]" />
                        <span className="text-[10px] text-white font-bold">{rev.rating.toFixed(0)}</span>
                      </div>
                    ) : null}
                  </div>
                  <p className="text-xs text-white/60 leading-relaxed line-clamp-4 hover:line-clamp-none transition-all">{rev.content}</p>
                  <span className="text-[9px] text-white/30 block text-right mt-2 font-mono">{rev.date}</span>
                </div>
              ))
            ) : (
              <div className="bg-white/5 p-6 text-center rounded-xl border border-dashed border-white/10">
                <p className="text-xs text-white/40">No registered critiques logged. Be the first!</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 7. Logger overlay block dialog */}
      {showLogModal && (
        <div id="log_movie_overlay" className="absolute inset-0 bg-black/85 backdrop-blur-sm z-50 flex flex-col justify-end">
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className="bg-[#0a0a0a] rounded-t-3xl border-t border-white/10 max-h-[85%] pb-10 p-6 flex flex-col"
          >
            <div className="flex justify-between items-center pb-4 mb-4 border-b border-white/10">
              <h3 style={{ fontFamily: 'Georgia, serif' }} className="text-base font-bold text-white max-w-[80%] truncate italic">Log &ldquo;{movie.title}&rdquo;</h3>
              <button onClick={() => setShowLogModal(false)} className="text-[#f27d26] hover:text-[#ff9a52] text-xs uppercase tracking-wider font-semibold cursor-pointer">
                Cancel
              </button>
            </div>

            <form onSubmit={handleLoggedSubmit} className="space-y-5 overflow-y-auto pr-1">
              {/* Dynamic click Star selectors */}
              <div className="text-center">
                <span className="text-xs text-white/40 block mb-2.5">What rating would you assign?</span>
                <div className="flex justify-center gap-2">
                  {[1, 2, 3, 4, 5].map((starIdx) => (
                    <button
                      key={starIdx}
                      type="button"
                      onClick={() => setLogRating(starIdx)}
                      className="p-1 focus:outline-none transition-transform hover:scale-110 active:scale-95 cursor-pointer"
                    >
                      <Star className={`w-8 h-8 ${starIdx <= logRating ? 'fill-[#f27d26] text-[#f27d26]' : 'text-white/20'}`} />
                    </button>
                  ))}
                </div>
                <span className="text-[10px] text-[#f27d26] font-bold block mt-2 uppercase tracking-widest font-mono">
                  {logRating === 1 && 'Avoid Completely'}
                  {logRating === 2 && 'Mediocre'}
                  {logRating === 3 && 'Decent Watch'}
                  {logRating === 4 && 'Excellent Cinema'}
                  {logRating === 5 && 'Outstanding Masterpiece'}
                </span>
              </div>

              {/* Watch Date */}
              <div>
                <label className="block text-[10px] font-bold text-white/40 mb-1.5 uppercase tracking-wider">Date Logged</label>
                <input
                  type="date"
                  value={logWatchDate}
                  onChange={(e) => setLogWatchDate(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 focus:border-[#f27d26]/50 focus:outline-none text-white rounded-lg p-3 text-xs"
                  required
                />
              </div>

              {/* Review area */}
              <div>
                <label className="block text-[10px] font-bold text-white/40 mb-1.5 uppercase tracking-wider">Your Review / Remarks</label>
                <textarea
                  value={logReviewText}
                  onChange={(e) => setLogReviewText(e.target.value)}
                  placeholder="Record your cinema details, cinema location, friends who watched with you, or personal scene critiques..."
                  rows={4}
                  className="w-full bg-black/40 border border-white/10 focus:border-[#f27d26]/50 focus:outline-none text-white rounded-lg p-3 text-xs resize-none placeholder:text-white/20"
                />
              </div>

              {/* Log triggers details */}
              <div className="bg-white/5 p-3 rounded-lg border border-white/5 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span className="text-[10px] text-white/40 leading-relaxed font-mono">
                  Logging will automatically add **{runtimeMin} mins** to your Profile watch durations and increment your global Log counts.
                </span>
              </div>

              <button
                type="submit"
                className="w-full bg-[#f27d26] hover:bg-[#ff9a52] text-black font-bold py-3.5 rounded-xl text-xs uppercase tracking-widest shadow-lg active:scale-[0.98] transition-transform cursor-pointer"
              >
                Log Film to Profile
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}

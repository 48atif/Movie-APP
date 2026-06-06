/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Movie, LoggedMovie, UserProfile } from '../types';
import { LogOut, Film as MovieIcon, Star, Tv, Clock, ExternalLink } from 'lucide-react';

interface ProfileViewProps {
  userProfile: UserProfile;
  loggedMovies: LoggedMovie[];
  trendingMovies: Movie[];
  onSelectMovie: (id: string) => void;
  onLogout: () => void;
}

export default function ProfileView({
  userProfile,
  loggedMovies,
  trendingMovies,
  onSelectMovie,
  onLogout
}: ProfileViewProps) {
  // Aggregate stats math: Movie watch runtime conversions
  const totalMinutes = loggedMovies.reduce((acc, curr) => acc + (curr.runtimeMinutes || 120), 0) || (1820 * 125); // high initial default representing ~2000 logged movies if user list empty
  
  const minutesPerHour = 60;
  const minutesPerDay = 1440; // 24 * 60
  const minutesPerMonth = 43200; // 30 * 24 * 60

  const months = Math.floor(totalMinutes / minutesPerMonth);
  let remMin = totalMinutes % minutesPerMonth;
  const days = Math.floor(remMin / minutesPerDay);
  remMin = remMin % minutesPerDay;
  const hours = Math.floor(remMin / minutesPerHour);

  const displayTimeText = loggedMovies.length === 0 
    ? "24m 30d 23h" 
    : `${months > 0 ? months + 'm ' : ''}${days}d ${hours}h`;

  const displayCountText = loggedMovies.length === 0 
    ? "2,000" 
    : loggedMovies.length.toLocaleString();

  return (
    <div className="absolute inset-0 bg-[#050505] overflow-y-auto pb-24 scrollbar-none select-none">
      {/* 1. Header Cover Layout */}
      <div className="relative h-44 w-full overflow-hidden">
        <img
          referrerPolicy="no-referrer"
          src={userProfile.coverUrl}
          alt="The Batman profile header"
          className="w-full h-full object-cover select-none pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent" />
        
        {/* Logout button */}
        <button
          onClick={onLogout}
          className="absolute top-4 left-4 bg-black/50 backdrop-blur-md p-2 rounded-full border border-white/10 text-white hover:text-red-500 transition-colors outline-none cursor-pointer"
          title="Sign Out"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>

      {/* 2. Avatar profile cards */}
      <div className="px-4 text-center -mt-12 relative z-10 flex flex-col items-center">
        <div className="w-24 h-24 rounded-full border-4 border-[#050505] overflow-hidden bg-white/5 shadow-lg">
          <img
            referrerPolicy="no-referrer"
            src={userProfile.avatarUrl}
            alt={userProfile.name}
            className="w-full h-full object-cover"
          />
        </div>
        <h3 style={{ fontFamily: 'Georgia, serif' }} className="text-white text-base font-bold italic mt-3 tracking-tight">
          {userProfile.name}
        </h3>
        <p className="text-[11px] text-[#f27d26] font-mono mt-0.5 font-bold">
          @{userProfile.username}
        </p>
        <span className="text-[10px] text-white/40 mt-2 block uppercase tracking-widest font-mono">
          {userProfile.followers} followers  •  {userProfile.following} following
        </span>
      </div>

      {/* 3. Watch statistics Grid boxes */}
      <div className="px-4 mt-6 grid grid-cols-2 gap-3.5">
        <div className="bg-white/5 p-4 rounded-xl border border-white/5 shadow-md">
          <div className="flex items-center gap-2 mb-2">
            <Tv className="w-4 h-4 text-[#f27d26]" />
            <span className="text-[9px] font-bold text-white/40 uppercase tracking-wider">Movies Watched</span>
          </div>
          <span className="text-lg font-bold text-white font-mono leading-none tracking-tight">
            {displayCountText}
          </span>
        </div>

        <div className="bg-white/5 p-4 rounded-xl border border-white/5 shadow-md">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-4 h-4 text-[#f27d26]" />
            <span className="text-[9px] font-bold text-white/40 uppercase tracking-wider">Time spent</span>
          </div>
          <span className="text-lg font-bold text-white font-mono leading-none tracking-tight">
            {displayTimeText}
          </span>
        </div>
      </div>

      <div className="px-4 mt-6 space-y-6">
        {/* 4. Favorites section */}
        <div>
          <h4 style={{ fontFamily: 'Georgia, serif' }} className="text-white text-xs font-bold italic tracking-tight text-white/50 mb-3">Favorites</h4>
          <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-none">
            {trendingMovies.slice(0, 4).map((movie) => (
              <div
                key={movie.id}
                onClick={() => onSelectMovie(movie.id)}
                className="w-16 flex-shrink-0 aspect-[2/3] rounded-lg overflow-hidden border border-white/10 bg-white/5 shadow-md hover:scale-102 cursor-pointer transition-transform"
              >
                <img
                  referrerPolicy="no-referrer"
                  src={movie.posterUrl}
                  alt={movie.title}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* 5. Recently Watched Movies logs */}
        <div>
          <h4 style={{ fontFamily: 'Georgia, serif' }} className="text-white text-xs font-bold italic tracking-tight text-white/50 mb-3">
            Recently Watched Movies
          </h4>

          {loggedMovies.length === 0 ? (
            <div className="bg-white/5 p-4 py-8 text-center rounded-xl border border-dashed border-white/10">
              <p className="text-xs text-white/40">No dynamically logged entries verified yet.</p>
              <p className="text-[9px] text-white/30 mt-1">Log features using the &ldquo;Log Film&rdquo; portal inside individual Movie Details screens.</p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {loggedMovies.map((log, index) => (
                <div
                  key={index}
                  onClick={() => onSelectMovie(log.movieId)}
                  className="bg-white/5 p-3 rounded-xl border border-white/5 flex items-center gap-3.5 cursor-pointer hover:border-[#f27d26]/35 transition-colors group"
                >
                  <div className="w-10 aspect-[2/3] bg-black rounded overflow-hidden flex-shrink-0 border border-white/10">
                    <img
                      referrerPolicy="no-referrer"
                      src={log.moviePoster}
                      alt={log.movieTitle}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-grow min-w-0 pr-2">
                    <div className="flex justify-between items-baseline">
                      <h5 className="text-white text-xs font-semibold truncate group-hover:text-[#f27d26] transition-colors leading-tight">
                        {log.movieTitle}
                      </h5>
                      <span className="text-[8px] text-white/30 shrink-0 font-mono italic">{log.watchDate}</span>
                    </div>
                    {/* Stars render */}
                    <div className="flex gap-0.5 mt-1">
                      {Array.from({ length: 5 }).map((_, sIdx) => (
                        <Star
                          key={sIdx}
                          className={`w-3 h-3 ${sIdx < log.rating ? 'fill-[#f27d26] text-[#f27d26]' : 'text-white/10'}`}
                        />
                      ))}
                    </div>
                    {log.review && (
                      <p className="text-[10px] text-white/60 italic truncate mt-1.5 leading-snug">
                        &ldquo;{log.review}&rdquo;
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

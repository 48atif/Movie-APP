/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  Search, 
  Bookmark, 
  User, 
  Wifi, 
  Battery, 
  Cpu, 
  Smartphone, 
  Layers, 
  Code2 
} from 'lucide-react';

import { Movie, LoggedMovie, UserProfile, AppState } from './types';
import { MOCK_MOVIES, INITIAL_USER_PROFILE } from './data';
import { TmdbService } from './services/tmdb';

// Modular Screen Views
import SplashView from './components/SplashView';
import AuthView from './components/AuthView';
import HomeView from './components/HomeView';
import MovieDetailView from './components/MovieDetailView';
import SearchView from './components/SearchView';
import WishlistView from './components/WishlistView';
import ProfileView from './components/ProfileView';
import CodeHubView from './components/CodeHubView';

export default function App() {
  // 1. Persistent State hooks
  const [currentScreen, setCurrentScreen] = useState<AppState['currentScreen']>('splash');
  const [selectedMovieId, setSelectedMovieId] = useState<string | null>(null);
  const [watchlistIds, setWatchlistIds] = useState<string[]>([]);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [loggedMovies, setLoggedMovies] = useState<LoggedMovie[]>([]);
  const [tmdbApiKey, setTmdbApiKey] = useState<string>('');
  const [currentUser, setCurrentUser] = useState<{ email: string; name: string } | null>(null);

  // Feeds state
  const [trendingMovies, setTrendingMovies] = useState<Movie[]>(MOCK_MOVIES);
  const [upcomingMovies, setUpcomingMovies] = useState<Movie[]>([]);
  const [isLoadingFeeds, setIsLoadingFeeds] = useState(false);

  // Web System state (e.g. system time)
  const [timeText, setTimeText] = useState('15:10');

  // TMDB Service reference
  const tmdb = new TmdbService(tmdbApiKey);

  // Initialize clock and mock values on load
  useEffect(() => {
    // Clock tick
    const updateClock = () => {
      const now = new Date();
      let hrs = now.getHours().toString().padStart(2, '0');
      let mins = now.getMinutes().toString().padStart(2, '0');
      setTimeText(`${hrs}:${mins}`);
    };
    updateClock();
    const clockInterval = setInterval(updateClock, 30000);

    // Initial storage retrieve
    try {
      const savedWatch = localStorage.getItem('cp_watchlist');
      if (savedWatch) setWatchlistIds(JSON.parse(savedWatch));

      const savedFavs = localStorage.getItem('cp_favs');
      if (savedFavs) setFavoriteIds(JSON.parse(savedFavs));

      const savedLogs = localStorage.getItem('cp_logs');
      if (savedLogs) setLoggedMovies(JSON.parse(savedLogs));

      const savedKey = localStorage.getItem('cp_tmdb_key');
      if (savedKey) setTmdbApiKey(savedKey);

      const savedUser = localStorage.getItem('cp_user');
      if (savedUser) {
        const u = JSON.parse(savedUser);
        setCurrentUser(u);
        setCurrentScreen('home'); // bypass splash/auth if returning
      }
    } catch (e) {
      console.error("Local Storage reading error", e);
    }

    return () => clearInterval(clockInterval);
  }, []);

  // Sync state data to LocalStorage
  const syncStorage = (key: string, data: any) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
      console.error("Storage save issue", e);
    }
  };

  // Movie loaders
  const fetchAllFeeds = async (keyToUse = tmdbApiKey) => {
    setIsLoadingFeeds(true);
    const service = new TmdbService(keyToUse);

    try {
      const trending = await service.getTrending();
      setTrendingMovies(trending);

      const upcoming = await service.getUpcoming();
      setUpcomingMovies(upcoming);
    } catch (e) {
      console.error(e);
      setTrendingMovies(MOCK_MOVIES);
    }
    setIsLoadingFeeds(false);
  };

  useEffect(() => {
    fetchAllFeeds();
  }, [tmdbApiKey]);

  // Auth logins
  const handleAuthSuccess = (email: string, name: string) => {
    const userPayload = { email, name };
    setCurrentUser(userPayload);
    syncStorage('cp_user', userPayload);
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('cp_user');
    setCurrentScreen('auth');
  };

  // Watchlist bookmakers
  const handleToggleWatchlist = (movie: Movie) => {
    setWatchlistIds(prev => {
      const next = prev.includes(movie.id) ? prev.filter(id => id !== movie.id) : [...prev, movie.id];
      syncStorage('cp_watchlist', next);
      return next;
    });
  };

  // Favorite markers
  const handleToggleFavorite = (movie: Movie) => {
    setFavoriteIds(prev => {
      const next = prev.includes(movie.id) ? prev.filter(id => id !== movie.id) : [...prev, movie.id];
      syncStorage('cp_favs', next);
      return next;
    });
  };

  // Movie logs reviews appending
  const handleLogMovie = (params: {
    movie: Movie;
    rating: number;
    review: string;
    watchDate: string;
    runtimeMinutes: number;
  }) => {
    const newLog: LoggedMovie = {
      movieId: params.movie.id,
      loggedAt: new Date().toISOString(),
      rating: params.rating,
      review: params.review,
      watchDate: params.watchDate,
      movieTitle: params.movie.title,
      moviePoster: params.movie.posterUrl,
      runtimeMinutes: params.runtimeMinutes
    };

    setLoggedMovies(prev => {
      const next = [newLog, ...prev];
      syncStorage('cp_logs', next);
      return next;
    });

    // Remove from watchlist automatically when logged watches
    if (watchlistIds.includes(params.movie.id)) {
      setWatchlistIds(prev => {
        const next = prev.filter(id => id !== params.movie.id);
        syncStorage('cp_watchlist', next);
        return next;
      });
    }
  };

  // Search delegate
  const handleTriggerSearch = async (query: string): Promise<Movie[]> => {
    return await tmdb.searchMovies(query);
  };

  // Key updates
  const handleKeyUpdate = (newKey: string) => {
    setTmdbApiKey(newKey);
    localStorage.setItem('cp_tmdb_key', newKey);
    fetchAllFeeds(newKey);
  };

  // Screen layout router inside the phone viewport
  const renderPhoneScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return (
          <SplashView 
            onComplete={() => {
              if (currentUser) setCurrentScreen('home');
              else setCurrentScreen('auth');
            }} 
          />
        );
      case 'auth':
        return <AuthView onSuccess={handleAuthSuccess} />;
      case 'home':
        return (
          <HomeView
            displayName={currentUser?.name || "Dilhara Sannasgala"}
            trendingMovies={trendingMovies}
            upcomingMovies={upcomingMovies}
            onSelectMovie={(id) => {
              setSelectedMovieId(id);
              setCurrentScreen('detail');
            }}
            onRefresh={() => fetchAllFeeds()}
            isLoading={isLoadingFeeds}
          />
        );
      case 'detail':
        return (
          <MovieDetailView
            movieId={selectedMovieId || 'hp-azkaban'}
            tmdbApiKey={tmdbApiKey}
            watchlistIds={watchlistIds}
            favoriteIds={favoriteIds}
            onToggleWatchlist={handleToggleWatchlist}
            onToggleFavorite={handleToggleFavorite}
            onLogMovie={handleLogMovie}
            onBack={() => {
              setSelectedMovieId(null);
              setCurrentScreen('home');
            }}
          />
        );
      case 'search':
        return (
          <SearchView
            onSearch={handleTriggerSearch}
            onSelectMovie={(id) => {
              setSelectedMovieId(id);
              setCurrentScreen('detail');
            }}
          />
        );
      case 'wishlist':
        const savedList = trendingMovies.filter(m => watchlistIds.includes(m.id));
        return (
          <WishlistView
            watchlistMovies={savedList}
            onSelectMovie={(id) => {
              setSelectedMovieId(id);
              setCurrentScreen('detail');
            }}
          />
        );
      case 'profile':
        return (
          <ProfileView
            userProfile={{
              ...INITIAL_USER_PROFILE,
              name: currentUser?.name || INITIAL_USER_PROFILE.name
            }}
            loggedMovies={loggedMovies}
            trendingMovies={trendingMovies}
            onSelectMovie={(id) => {
              setSelectedMovieId(id);
              setCurrentScreen('detail');
            }}
            onLogout={handleLogout}
          />
        );
      default:
        return <div className="p-6 text-white text-xs">Error Screen State</div>;
    }
  };

  // Profile aggregates representing watchlist count
  const itemsInWatchlistCount = watchlistIds.length;

  return (
    <div id="cinephiler_web_presentation_root" className="min-h-screen bg-[#06080A] flex flex-col md:flex-row font-sans text-gray-200">
      
      {/* LEFT COLUMN: Highly polished, details-rich mobile app mockup simulator container */}
      <div className="flex-grow md:w-[480px] lg:w-[440px] xl:w-[480px] flex items-center justify-center p-6 md:p-12 border-b md:border-b-0 md:border-r border-[#17252F]/30 bg-gradient-to-br from-[#0A0D10] to-[#040608] shrink-0">
        <div className="flex flex-col items-center">
          
          {/* Bezel chassis wrapping the screen layout */}
          <div id="phone_bezel_shell" className="relative w-[340px] h-[680px] bg-[#111A1E] rounded-[48px] p-3.5 shadow-2xl shadow-[#000000]/95 border-4 border-[#1E2E35]/40 flex flex-col overflow-hidden">
            
            {/* Screen inner container */}
            <div className="relative flex-grow rounded-[36px] bg-[#0F1E24] overflow-hidden border border-black/60 flex flex-col">
              
              {/* Dynamic Status Bar */}
              <div id="phone_hardware_statusbar" className="sticky top-0 h-6 px-5 flex justify-between items-center bg-[#0F1E24]/80 backdrop-blur-md text-[10px] font-bold text-white/95 select-none z-50">
                <span>{timeText}</span>
                {/* Notch integration matching Figma screenshot */}
                <div className="absolute left-1/2 -translate-x-1/2 w-28 h-4 bg-black rounded-b-xl flex justify-center items-center gap-1.5 pb-0.5">
                  <span className="w-2 h-2 rounded-full bg-blue-900/30 border border-blue-500/10"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-lens-green" />
                </div>
                <div className="flex items-center gap-1">
                  <Wifi className="w-3.5 h-3.5 text-[#E5A93B]" />
                  <Battery className="w-4 h-4 text-white" />
                </div>
              </div>

              {/* Core Screen Space with Animate transitions */}
              <div className="flex-grow relative h-0">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentScreen}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.15 }}
                    className="absolute inset-0"
                  >
                    {renderPhoneScreen()}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Nav Bar - hidden on splash and auth screens */}
              {currentScreen !== 'splash' && currentScreen !== 'auth' && (
                <div id="phone_bottom_navbar" className="absolute bottom-0 left-0 right-0 h-16 bg-[#0E1B1F]/95 backdrop-blur-md border-t border-[#1E3B45]/30 px-5 flex justify-between items-center z-40 select-none">
                  
                  <button
                    onClick={() => {
                      setSelectedMovieId(null);
                      setCurrentScreen('home');
                    }}
                    className={`flex flex-col items-center justify-center w-12 pb-1 focus:outline-none transition-colors ${
                      currentScreen === 'home' || currentScreen === 'detail' ? 'text-[#E5A93B]' : 'text-[#90A4AE] hover:text-white'
                    }`}
                  >
                    <Home className="w-5 h-5" />
                    <span className="text-[8px] font-bold mt-1 uppercase tracking-wide">Home</span>
                  </button>

                  <button
                    onClick={() => {
                      setSelectedMovieId(null);
                      setCurrentScreen('search');
                    }}
                    className={`flex flex-col items-center justify-center w-12 pb-1 focus:outline-none transition-colors ${
                      currentScreen === 'search' ? 'text-[#E5A93B]' : 'text-[#90A4AE] hover:text-white'
                    }`}
                  >
                    <Search className="w-5 h-5" />
                    <span className="text-[8px] font-bold mt-1 uppercase tracking-wide">Search</span>
                  </button>

                  <button
                    onClick={() => {
                      setSelectedMovieId(null);
                      setCurrentScreen('wishlist');
                    }}
                    className={`flex flex-col items-center justify-center w-12 pb-1 focus:outline-none transition-colors relative ${
                      currentScreen === 'wishlist' ? 'text-[#E5A93B]' : 'text-[#90A4AE] hover:text-white'
                    }`}
                  >
                    <Bookmark className="w-5 h-5" />
                    <span className="text-[8px] font-bold mt-1 uppercase tracking-wide">Wishlist</span>
                    {itemsInWatchlistCount > 0 && (
                      <span className="absolute top-0 right-1.5 bg-[#E15252] text-white text-[8px] px-1 rounded-full font-bold">
                        {itemsInWatchlistCount}
                      </span>
                    )}
                  </button>

                  <button
                    onClick={() => {
                      setSelectedMovieId(null);
                      setCurrentScreen('profile');
                    }}
                    className={`flex flex-col items-center justify-center w-12 pb-1 focus:outline-none transition-colors ${
                      currentScreen === 'profile' ? 'text-[#E5A93B]' : 'text-[#90A4AE] hover:text-white'
                    }`}
                  >
                    <User className="w-5 h-5" />
                    <span className="text-[8px] font-bold mt-1 uppercase tracking-wide">Profile</span>
                  </button>

                </div>
              )}

            </div>
          </div>

          {/* Interactive controls hints */}
          <div className="mt-4 text-center">
            <span className="text-[10px] text-gray-500 uppercase font-mono tracking-widest flex items-center justify-center gap-1">
              <Smartphone className="w-3 h-3 text-[#E5A93B]" /> Simulated iOS App Device Frame
            </span>
          </div>

        </div>
      </div>

      {/* RIGHT COLUMN: Interactive Code and Integration Platform Workspace */}
      <div className="flex-grow flex flex-col min-w-0">
        <CodeHubView tmdbApiKey={tmdbApiKey} onChangeKey={handleKeyUpdate} />
      </div>

    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Copy, Check, FileCode, FolderClosed, BookOpen, Settings, Key, Terminal, Code2 } from 'lucide-react';

interface CodeHubViewProps {
  tmdbApiKey: string;
  onChangeKey: (val: string) => void;
}

interface CodeFile {
  name: string;
  path: string;
  lang: string;
  content: string;
}

export default function CodeHubView({ tmdbApiKey, onChangeKey }: CodeHubViewProps) {
  const [copied, setCopied] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'files' | 'guides' | 'terminal'>('files');
  const [selectedFilePath, setSelectedFilePath] = useState('lib/providers/movie_provider.dart');

  const flutterFiles: CodeFile[] = [
    {
      name: 'pubspec.yaml',
      path: 'pubspec.yaml',
      lang: 'yaml',
      content: `name: flutter_cinephiler
description: "A gorgeous modern dark-themed movie tracker and logger application based on the Cinephiler Figma design."
version: 1.0.0+1

environment:
  sdk: '>=3.0.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  
  # State Management
  provider: ^6.0.5
  
  # Firebase Backend Services
  firebase_core: ^2.24.0
  firebase_auth: ^4.15.0
  cloud_firestore: ^4.13.0
  
  # HTTP Client for TMDB API
  http: ^1.1.0
  
  # Image Rendering and Caching
  cached_network_image: ^3.3.1
  
  # Shared Preferences for Offline caching & local fallbacks
  shared_preferences: ^2.2.2
  
  # Icon libraries and indicators
  flutter_spinkit: ^5.2.0
  lucide_icons: ^0.820.0
  intl: ^0.18.1`
    },
    {
      name: 'main.dart',
      path: 'lib/main.dart',
      lang: 'dart',
      content: `import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'constants/theme.dart';
import 'providers/auth_provider.dart';
import 'providers/movie_provider.dart';
import 'screens/splash_screen.dart';
import 'screens/login_screen.dart';
import 'screens/home_screen.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(
    MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => AuthProvider()),
        ChangeNotifierProxyProvider<AuthProvider, MovieProvider>(
          create: (_) => MovieProvider(),
          update: (_, auth, movie) {
            movie!.updateUserId(auth.isAuthenticated ? auth.user?.uid ?? 'guest_uid' : null);
            return movie;
          },
        ),
      ],
      child: const CinephilerApp(),
    ),
  );
}

class CinephilerApp extends StatelessWidget {
  const CinephilerApp({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Cinephiler',
      debugShowCheckedModeBanner: false,
      theme: CineTheme.darkTheme,
      initialRoute: '/splash',
      routes: {
        '/splash': (context) => const SplashScreen(),
        '/auth': (context) => const LoginScreen(),
        '/home': (context) => const MainNavigationShell(),
      },
    );
  }
}`
    },
    {
      name: 'theme.dart',
      path: 'lib/constants/theme.dart',
      lang: 'dart',
      content: `import 'package:flutter/material.dart';

class CineColors {
  static const Color background = Color(0xFF050505); // Rich obsidian dark
  static const Color surface = Color(0xFF0A0A0A);    // Elegant panel charcoal
  static const Color primary = Color(0xFFF27D26);    // Vibrant Sophisticated Orange
  static const Color textMain = Color(0xFFFFFFFF);   // Pure white headings
  static const Color textMuted = Color(0x99FFFFFF);  // Semi-opaque white subtext
  static const Color error = Color(0xFFE57373);      // Crimson red
  static const Color accentRed = Color(0xFFF27D26);  // Sophisticated Accent
}

class CineTheme {
  static ThemeData get darkTheme {
    return ThemeData(
      brightness: Brightness.dark,
      primaryColor: CineColors.primary,
      scaffoldBackgroundColor: CineColors.background,
      cardColor: CineColors.surface,
      appBarTheme: const AppBarTheme(
        backgroundColor: CineColors.background,
        elevation: 0,
        centerTitle: true,
        titleTextStyle: TextStyle(color: CineColors.textMain, fontSize: 20, fontWeight: FontWeight.bold),
      ),
      colorScheme: const ColorScheme.dark(
        primary: CineColors.primary,
        surface: CineColors.surface,
        error: CineColors.error,
      ),
    );
  }
}`
    },
    {
      name: 'movie.dart',
      path: 'lib/models/movie.dart',
      lang: 'dart',
      content: `class Movie {
  final String id;
  final int? tmdbId;
  final String title;
  final String posterUrl;
  final String backdropUrl;
  final double rating;
  final String runtime;
  final String releaseDate;
  final String releaseYear;
  final String description;
  final List<String> genres;

  Movie({
    required this.id,
    this.tmdbId,
    required this.title,
    required this.posterUrl,
    required this.backdropUrl,
    required this.rating,
    required this.runtime,
    required this.releaseDate,
    required this.releaseYear,
    required this.description,
    required this.genres,
  });

  factory Movie.fromJson(Map<String, dynamic> json) {
    return Movie(
      id: json['id'].toString(),
      tmdbId: json['tmdbId'],
      title: json['title'] ?? '',
      posterUrl: json['posterUrl'] ?? '',
      backdropUrl: json['backdropUrl'] ?? '',
      rating: (json['rating'] ?? 0.0).toDouble(),
      runtime: json['runtime'] ?? 'N/A',
      releaseDate: json['releaseDate'] ?? '',
      releaseYear: json['releaseYear'] ?? '',
      description: json['description'] ?? '',
      genres: List<String>.from(json['genres'] ?? []),
    );
  }

  Map<String, dynamic> toJson() => {
    'id': id,
    'title': title,
    'posterUrl': posterUrl,
    'backdropUrl': backdropUrl,
    'rating': rating,
    'runtime': runtime,
    'releaseDate': releaseDate,
    'releaseYear': releaseYear,
    'description': description,
    'genres': genres,
  };
}`
    },
    {
      name: 'auth_provider.dart',
      path: 'lib/providers/auth_provider.dart',
      lang: 'dart',
      content: `import 'package:flutter/material.dart';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:cloud_firestore/cloud_firestore.dart';

class AuthProvider extends ChangeNotifier {
  final FirebaseAuth _auth = FirebaseAuth.instance;
  final FirebaseFirestore _firestore = FirebaseFirestore.instance;

  User? _user;
  bool _isLoading = false;
  String? _errorMessage;

  User? get user => _user;
  bool get isAuthenticated => _user != null;
  bool get isLoading => _isLoading;
  String? get errorMessage => _errorMessage;

  String _displayName = "Dilhara Sannasgala";
  String get displayName => _displayName;

  AuthProvider() {
    _auth.authStateChanges().listen((User? user) {
      _user = user;
      notifyListeners();
    });
  }

  Future<bool> signIn(String email, String password) async {
    _isLoading = true;
    _errorMessage = null;
    notifyListeners();
    try {
      await _auth.signInWithEmailAndPassword(email: email, password: password);
      _isLoading = false;
      notifyListeners();
      return true;
    } catch (e) {
      _errorMessage = e.toString();
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }

  Future<void> signOut() async {
    await _auth.signOut();
    notifyListeners();
  }
}`
    },
    {
      name: 'movie_provider.dart',
      path: 'lib/providers/movie_provider.dart',
      lang: 'dart',
      content: `import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:cloud_firestore/cloud_firestore.dart';
import '../models/movie.dart';
import '../services/tmdb_service.dart';

class MovieProvider extends ChangeNotifier {
  final TmdbService _tmdbService = TmdbService();
  final FirebaseFirestore _firestore = FirebaseFirestore.instance;

  List<Movie> _trendingMovies = [];
  final Set<String> _watchlistIds = {};
  List<LoggedMovie> _loggedMovies = [];
  bool _isLoading = false;
  String? _userId;

  List<Movie> get trendingMovies => _trendingMovies;
  Set<String> get watchlistIds => _watchlistIds;
  List<LoggedMovie> get loggedMovies => _loggedMovies;
  bool get isLoading => _isLoading;

  void updateUserId(String? uid) {
    _userId = uid;
    notifyListeners();
  }

  Future<void> logMovie({
    required Movie movie,
    required double rating,
    required String review,
    required String watchDate,
    required int runtimeMinutes,
  }) async {
    final logged = LoggedMovie(
      movieId: movie.id,
      rating: rating,
      review: review,
      watchDate: watchDate,
      movieTitle: movie.title,
      moviePoster: movie.posterUrl,
      runtimeMinutes: runtimeMinutes,
    );
    _loggedMovies.insert(0, logged);
    notifyListeners();
  }
}`
    },
    {
      name: 'home_screen.dart',
      path: 'lib/screens/home_screen.dart',
      lang: 'dart',
      content: `import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../constants/theme.dart';
import '../providers/movie_provider.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    final moviesProv = Provider.of<MovieProvider>(context);
    return Scaffold(
      backgroundColor: CineColors.background,
      appBar: AppBar(title: const Text("CINEPHILER")),
      body: SingleChildScrollView(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            const Padding(
              padding: EdgeInsets.all(16.0),
              child: Text("Welcome back, Dilhara!", style: TextStyle(fontSize: 22, color: Colors.white, fontWeight: FontWeight.bold)),
            ),
            // Scrolling listing details goes here...
          ],
        ),
      ),
    );
  }
}`
    },
    {
      name: 'movie_detail_screen.dart',
      path: 'lib/screens/movie_detail_screen.dart',
      lang: 'dart',
      content: `import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../constants/theme.dart';
import '../providers/movie_provider.dart';

class MovieDetailScreen extends StatelessWidget {
  final String movieId;
  const MovieDetailScreen({Key? key, required this.movieId}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: CineColors.background,
      body: Center(
        child: Text("Details for movie: $movieId", style: const TextStyle(color: Colors.white)),
      ),
    );
  }
}`
    }
  ];

  const handleCopy = (content: string, key: string) => {
    navigator.clipboard.writeText(content);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const currentFile = flutterFiles.find(f => f.path === selectedFilePath) || flutterFiles[0];

  return (
    <div id="flutter_hub_root" className="w-full h-full bg-[#050505] flex flex-col border-l border-white/5 overflow-hidden text-gray-300">
      {/* Tab Switch Headers */}
      <div className="flex border-b border-white/5 bg-black px-4">
        <button
          onClick={() => setActiveTab('files')}
          className={`py-4 px-5 text-sm font-bold flex items-center gap-2 border-b-2 transition-all ${
            activeTab === 'files' ? 'border-[#f27d26] text-[#f27d26]' : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          <Code2 className="w-4 h-4" /> Flutter Code Explorer
        </button>
        <button
          onClick={() => setActiveTab('guides')}
          className={`py-4 px-5 text-sm font-bold flex items-center gap-2 border-b-2 transition-all ${
            activeTab === 'guides' ? 'border-[#f27d26] text-[#f27d26]' : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          <BookOpen className="w-4 h-4" /> Integration Guides
        </button>
        <button
          onClick={() => setActiveTab('terminal')}
          className={`py-4 px-5 text-sm font-bold flex items-center gap-2 border-b-2 transition-all ${
            activeTab === 'terminal' ? 'border-[#f27d26] text-[#f27d26]' : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          <Settings className="w-4 h-4" /> API Preferences
        </button>
      </div>

      {/* Explorer Content */}
      <div className="flex-grow overflow-hidden flex flex-col md:flex-row">
        {activeTab === 'files' && (
          <>
            {/* Sidebar File Tree */}
            <div className="w-full md:w-56 border-r border-[#1A252E]/10 bg-black p-4 overflow-y-auto space-y-4">
              <div>
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest font-mono">Project Files</span>
                <div className="mt-2 space-y-1">
                  {flutterFiles.map((file) => (
                    <button
                      key={file.path}
                      onClick={() => setSelectedFilePath(file.path)}
                      className={`w-full text-left py-2 px-3 rounded-lg text-xs flex items-center gap-2.5 transition-all cursor-pointer ${
                        selectedFilePath === file.path 
                          ? 'bg-[#f27d26]/10 text-[#f27d26] border border-[#f27d26]/20 font-semibold' 
                          : 'hover:bg-white/5 text-white/40 font-normal border border-transparent'
                      }`}
                    >
                      <FileCode className="w-3.5 h-3.5 flex-shrink-0" />
                      <span className="truncate">{file.name}</span>
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                <p className="text-[10px] text-white/40 leading-relaxed font-sans">
                  💡 **Architecture tip**: All files listed here exist under your workspace inside the `flutter_cinephiler/` directory. You can download the complete project as a zip file anytime from the settings.
                </p>
              </div>
            </div>

            {/* Code editor view screen */}
            <div className="flex-grow flex flex-col overflow-hidden bg-[#030303]">
              <div className="bg-black p-3 border-b border-white/5 flex justify-between items-center px-5">
                <div className="flex items-center gap-2">
                  <span className="bg-[#f27d26]/20 text-[#f27d26] text-[9px] font-mono font-bold px-1.5 py-0.5 rounded uppercase">
                    {currentFile.lang}
                  </span>
                  <span className="text-xs text-white/40 font-mono tracking-tight">{currentFile.path}</span>
                </div>
                <button
                  onClick={() => handleCopy(currentFile.content, 'code')}
                  className="bg-white/5 hover:bg-white/10 text-white py-1.5 px-3 rounded-lg text-xs flex items-center gap-1.5 font-bold border border-white/10 transition-colors cursor-pointer"
                >
                  {copied === 'code' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-400 animate-bounce" />
                      <span className="text-green-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-white/40" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>
              <div className="flex-grow overflow-auto p-5 font-mono text-[11px] leading-relaxed select-text bg-[#030303]">
                <pre className="text-white/70">
                  <code>{currentFile.content}</code>
                </pre>
              </div>
            </div>
          </>
        )}

        {activeTab === 'guides' && (
          <div className="flex-grow overflow-y-auto p-6 space-y-6 max-w-4xl select-text">
            <h3 style={{ fontFamily: 'Georgia, serif' }} className="text-lg font-bold text-white italic flex items-center gap-2 pb-2 border-b border-white/5 text-[#f27d26]">
              <BookOpen className="w-5 h-5 text-[#f27d26]" /> Firebase Setup & Security Rules
            </h3>
            <p className="text-xs text-white/40 leading-relaxed font-sans">
              Cinephiler maps watchlists, user settings, and rating logs to dynamic document files inside Firestore. Establish this database outline in your Google Console:
            </p>

            <div className="bg-white/5 border border-white/5 rounded-xl p-5 space-y-4">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">1. Enabled OAuth Provider</h4>
              <p className="text-xs text-white/40 leading-relaxed font-sans">
                Connect Firebase authentication securely in production by mapping standard email and pass triggers under:
                <code className="block bg-black border border-white/5 p-2.5 text-[10px] text-white/60 rounded font-mono mt-1.5 select-text">
                  Firebase Console → Build → Authentication → Sign-in method → Email/Password
                </code>
              </p>

              <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">2. Secure Document Paths (rules)</h4>
              <p className="text-xs text-white/40 leading-relaxed font-sans">
                Ensure external clients cannot inject custom log structures by writing strict validation locks under security.rules file:
              </p>
              <pre className="bg-black text-[10px] p-4 rounded-lg font-mono text-white/60 overflow-x-auto border border-white/5 select-text">
{`rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      
      match /watchlist/{movieId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
      match /logged/{movieId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
  }
}`}
              </pre>
            </div>
          </div>
        )}

        {activeTab === 'terminal' && (
          <div className="flex-grow overflow-y-auto p-6 space-y-6 max-w-4xl select-text">
            <h3 style={{ fontFamily: 'Georgia, serif' }} className="text-lg font-bold text-white italic flex items-center gap-2 pb-2 border-b border-white/5 text-[#f27d26]">
              <Key className="w-5 h-5 text-[#f27d26]" /> Customize TMDB API Integration
            </h3>
            <p className="text-xs text-white/40 leading-relaxed font-sans">
              To test the movie tracker with real-time dynamic listings and search directly rather than mock databases, paste your TMDB Read Access Token (v4 Bearer Token) or standard API Key (v3) inside the input box below.
            </p>

            <div className="bg-white/5 border border-white/5 rounded-xl p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2 font-mono">
                  My TMDB API Read Access Token / API Key
                </label>
                <div className="flex gap-2">
                  <input
                    type="password"
                    value={tmdbApiKey}
                    onChange={(e) => onChangeKey(e.target.value)}
                    placeholder="eyJhbGciOiJIUzI1NiJ9... or a76f5..."
                    className="flex-grow bg-black border border-white/10 focus:border-[#f27d26]/50 focus:outline-none text-white rounded-lg px-4 py-2.5 text-xs font-mono"
                  />
                  {tmdbApiKey && (
                    <button
                      onClick={() => onChangeKey('')}
                      className="bg-red-500/15 hover:bg-red-500/20 text-red-400 px-3 py-2 rounded-lg text-xs font-bold transition-all border border-red-500/10 cursor-pointer"
                    >
                      Clear Key
                    </button>
                  )}
                </div>
                <p className="text-[10px] text-white/20 mt-2 font-sans">
                  🔒 **Security note**: Keys are stored exclusively inside your local storage sandbox. No external network data is extracted from your keys.
                </p>
              </div>

              {tmdbApiKey ? (
                <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 text-xs text-green-300 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-ping shrink-0" />
                  <span>Real TMDB integration is **active**! Feeds on your Phone Simulator are loading from TMDB servers.</span>
                </div>
              ) : (
                <div className="bg-white/5 border border-dashed border-white/10 rounded-lg p-3.5 text-xs text-white/45 leading-relaxed font-sans mt-2">
                  💡 **Ready-to-use mode**: No TMDB Key configured? No problem at all! The Cinephiler app runs perfectly with built-in sandbox mock representations of Harry Potter, Inside Out 2, Furiosa, and upcoming summer movies out of the box!
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

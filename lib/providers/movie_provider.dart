import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:cloud_firestore/cloud_firestore.dart';
import 'dart:convert';
import '../models/movie.dart';
import '../services/tmdb_service.dart';

class MovieProvider extends ChangeNotifier {
  final TmdbService _tmdbService = TmdbService();
  final FirebaseFirestore _firestore = FirebaseFirestore.instance;

  List<Movie> _trendingMovies = [];
  List<Movie> _popularMovies = [];
  List<Movie> _upcomingMovies = [];
  List<Movie> _searchResults = [];
  
  final Set<String> _favoriteIds = {};
  final Set<String> _watchlistIds = {};
  List<LoggedMovie> _loggedMovies = [];
  
  bool _isLoading = false;
  String? _userId;

  List<Movie> get trendingMovies => _trendingMovies;
  List<Movie> get popularMovies => _popularMovies;
  List<Movie> get upcomingMovies => _upcomingMovies;
  List<Movie> get searchResults => _searchResults;
  
  Set<String> get favoriteIds => _favoriteIds;
  Set<String> get watchlistIds => _watchlistIds;
  List<LoggedMovie> get loggedMovies => _loggedMovies;
  bool get isLoading => _isLoading;

  MovieProvider() {
    _loadLocalCache();
  }

  // Update authentication scope
  void updateUserId(String? uid) {
    _userId = uid;
    if (uid != null) {
      _syncFromFirestore();
    } else {
      _watchlistIds.clear();
      _favoriteIds.clear();
      _loggedMovies.clear();
      notifyListeners();
    }
  }

  Future<void> _loadLocalCache() async {
    _isLoading = true;
    notifyListeners();

    try {
      // Safely await network initialization feeds inside the main try block
      await refreshAllFeeds();

      final prefs = await SharedPreferences.getInstance();
      final watchlistJson = prefs.getStringList('watchlist_ids') ?? [];
      final favoritesJson = prefs.getStringList('favorite_ids') ?? [];
      
      _watchlistIds.addAll(watchlistJson);
      _favoriteIds.addAll(favoritesJson);

      final loggedString = prefs.getString('logged_movies');
      if (loggedString != null) {
        final List decoded = jsonDecode(loggedString);
        _loggedMovies = decoded.map((e) => LoggedMovie.fromJson(e)).toList();
      }
    } catch (e) {
      debugPrint("Local storage cache or feed read error: $e");
    } finally {
      // The finally block GUARANTEES the loading indicator turns off 
      // no matter what network or storage failures occur.
      _isLoading = false;
      notifyListeners();
    }
  }

  Future<void> refreshAllFeeds() async {
    try {
      _trendingMovies = await _tmdbService.fetchTrendingMovies();
      _popularMovies = await _tmdbService.fetchPopularMovies();
      _upcomingMovies = await _tmdbService.fetchUpcomingMovies();
    } catch (e) {
      debugPrint("Error loading TMDB feeds: $e");
    }
    notifyListeners();
  }

  Future<void> search(String query) async {
    if (query.trim().isEmpty) {
      _searchResults = [];
      notifyListeners();
      return;
    }
    _isLoading = true;
    notifyListeners();
    try {
      _searchResults = await _tmdbService.searchMovies(query);
    } catch (e) {
      debugPrint("Movie search failed: $e");
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  // Favorites handlings
  bool isFavorite(String id) => _favoriteIds.contains(id);

  Future<void> toggleFavorite(Movie movie) async {
    final String id = movie.id;
    if (_favoriteIds.contains(id)) {
      _favoriteIds.remove(id);
      if (_userId != null) {
        try {
          await _firestore.collection('users').doc(_userId).collection('favorites').doc(id).delete();
        } catch (e) {
          debugPrint("Firestore delete favorite failed: $e");
        }
      }
    } else {
      _favoriteIds.add(id);
      if (_userId != null) {
        try {
          await _firestore.collection('users').doc(_userId).collection('favorites').doc(id).set(movie.toJson());
        } catch (e) {
          debugPrint("Firestore save favorite failed: $e");
        }
      }
    }
    _saveLocalCache();
    notifyListeners();
  }

  // Watchlist handlings
  bool inWatchlist(String id) => _watchlistIds.contains(id);

  Future<void> toggleWatchlist(Movie movie) async {
    final String id = movie.id;
    if (_watchlistIds.contains(id)) {
      _watchlistIds.remove(id);
      if (_userId != null) {
        try {
          await _firestore.collection('users').doc(_userId).collection('watchlist').doc(id).delete();
        } catch (e) {
          debugPrint("Firestore delete watchlist failed: $e");
        }
      }
    } else {
      _watchlistIds.add(id);
      if (_userId != null) {
        try {
          await _firestore.collection('users').doc(_userId).collection('watchlist').doc(id).set(movie.toJson());
        } catch (e) {
          debugPrint("Firestore save watchlist failed: $e");
        }
      }
    }
    _saveLocalCache();
    notifyListeners();
  }

  // Log / Review dynamic mechanism
  Future<void> logMovie({
    required Movie movie,
    required double rating,
    required String review,
    required String watchDate,
    required int runtimeMinutes,
  }) async {
    final loggedMovie = LoggedMovie(
      movieId: movie.id,
      loggedAt: DateTime.now(),
      rating: rating,
      review: review,
      watchDate: watchDate,
      movieTitle: movie.title,
      moviePoster: movie.posterUrl,
      runtimeMinutes: runtimeMinutes,
    );

    // Remove from watchlist if present when logged
    if (_watchlistIds.contains(movie.id)) {
      await toggleWatchlist(movie);
    }

    _loggedMovies.insert(0, loggedMovie);

    if (_userId != null) {
      try {
        await _firestore.collection('users').doc(_userId)
            .collection('logged').doc(movie.id).set(loggedMovie.toJson());
      } catch (e) {
        debugPrint("Firestore save logged movie failed: $e");
      }
    }

    _saveLocalCache();
    notifyListeners();
  }

  // Aggregate stats: "Movies Logged" & "Time spent" formatted to months, days, hours
  Map<String, String> getFormattedWatchedStats() {
    int totalMinutes = 0;
    for (var m in _loggedMovies) {
      totalMinutes += m.runtimeMinutes;
    }

    // Convert minutes into Months, Days, Hours
    int minutesPerHour = 60;
    int minutesPerDay = 1440; // 24 * 60
    int minutesPerMonth = 43200; // 30 * 24 * 60

    int months = totalMinutes ~/ minutesPerMonth;
    int remainingMinutesJson = totalMinutes % minutesPerMonth;

    int days = remainingMinutesJson ~/ minutesPerDay;
    remainingMinutesJson = remainingMinutesJson % minutesPerDay;

    int hours = remainingMinutesJson ~/ minutesPerHour;

    String timeSpentText = "${months}m ${days}d ${hours}h";
    return {
      'count': _loggedMovies.length.toString(),
      'timeSpent': timeSpentText
    };
  }

  Future<void> _saveLocalCache() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setStringList('watchlist_ids', _watchlistIds.toList());
      await prefs.setStringList('favorite_ids', _favoriteIds.toList());
      
      final String loggedJson = jsonEncode(_loggedMovies.map((e) => e.toJson()).toList());
      await prefs.setString('logged_movies', loggedJson);
    } catch (e) {
      debugPrint("Local storage write skipped: $e");
    }
  }

  Future<void> _syncFromFirestore() async {
    if (_userId == null) return;
    try {
      // 1. Sync Watchlist
      final watchlistSnap = await _firestore.collection('users').doc(_userId).collection('watchlist').get();
      _watchlistIds.clear();
      for (var doc in watchlistSnap.docs) {
        _watchlistIds.add(doc.id);
      }

      // 2. Sync Favorites
      final favoritesSnap = await _firestore.collection('users').doc(_userId).collection('favorites').get();
      _favoriteIds.clear();
      for (var doc in favoritesSnap.docs) {
        _favoriteIds.add(doc.id);
      }

      // 3. Sync Logged Movies
      final loggedSnap = await _firestore.collection('users').doc(_userId).collection('logged').get();
      _loggedMovies.clear();
      for (var doc in loggedSnap.docs) {
        _loggedMovies.add(LoggedMovie.fromJson(doc.data()));
      }
      _loggedMovies.sort((a,b) => b.loggedAt.compareTo(a.loggedAt)); // newest first

      _saveLocalCache();
      notifyListeners();
    } catch (e) {
      debugPrint("Firestore database sync skipped: $e");
    }
  }
}

// Cleaned up syntax error here from previous JS conversion
final defaultMovieProvider = MovieProvider();
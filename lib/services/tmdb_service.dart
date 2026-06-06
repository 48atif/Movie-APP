import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/movie.dart';

class TmdbService {
  // Replace with your genuine TMDB API Read Access Token or API Key (v3)
  static const String _authToken = "YOUR_TMDB_API_READ_ACCESS_TOKEN";
  static const String _apiKey = "YOUR_TMDB_API_KEY_V3";
  static const String _baseUrl = "https://api.themoviedb.org/3";

  bool get _hasKey => _apiKey != "YOUR_TMDB_API_KEY_V3" && _apiKey.isNotEmpty;

  Map<String, String> get _headers {
    if (_authToken.startsWith('ey')) {
      return {
        'Authorization': 'Bearer $_authToken',
        'accept': 'application/json',
        'content-type': 'application/json',
      };
    }
    return {
      'content-type': 'application/json',
    };
  }

  Uri _buildUri(String path, [Map<String, String>? queryParams]) {
    final Map<String, String> params = Map.from(queryParams ?? {});
    if (!_authToken.startsWith('ey') && _hasKey) {
      params['api_key'] = _apiKey;
    }
    return Uri.parse("$_baseUrl$path").replace(queryParameters: params);
  }

  Future<List<Movie>> fetchTrendingMovies() async {
    if (!_hasKey) return _getBackups();
    try {
      final response = await http.get(_buildUri('/trending/movie/day'), headers: _headers);
      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        return _transformList(data['results'] as List);
      }
    } catch (e) {
      print("TMDB error: $e");
    }
    return _getBackups();
  }

  Future<List<Movie>> fetchPopularMovies() async {
    if (!_hasKey) return _getBackups().sublist(0, 4);
    try {
      final response = await http.get(_buildUri('/movie/popular'), headers: _headers);
      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        return _transformList(data['results'] as List);
      }
    } catch (e) {
      print("TMDB error: $e");
    }
    return _getBackups().sublist(0, 3);
  }

  Future<List<Movie>> fetchUpcomingMovies() async {
    if (!_hasKey) return _getBackups().where((m) => m.id == 'deadpool-wolverine' || m.id == 'despicable-me-4').toList();
    try {
      final response = await http.get(_buildUri('/movie/upcoming'), headers: _headers);
      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        return _transformList(data['results'] as List);
      }
    } catch (e) {
      print("TMDB error: $e");
    }
    return _getBackups().where((m) => m.id == 'deadpool-wolverine').toList();
  }

  Future<List<Movie>> searchMovies(String query) async {
    if (query.trim().isEmpty) return [];
    if (!_hasKey) {
      return _getBackups().where((m) => m.title.toLowerCase().contains(query.toLowerCase())).toList();
    }
    try {
      final response = await http.get(_buildUri('/search/movie', {'query': query}), headers: _headers);
      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        return _transformList(data['results'] as List);
      }
    } catch (e) {
      print("TMDB error: $e");
    }
    return [];
  }

  Future<List<CastMember>> fetchCast(String movieId) async {
    if (!_hasKey) {
      final mock = _getBackups().firstWhere((element) => element.id == movieId, orElse: () => _getBackups().first);
      return mock.casts;
    }
    try {
      final response = await http.get(_buildUri('/movie/$movieId/credits'), headers: _headers);
      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        final list = data['cast'] as List? ?? [];
        return list.take(10).map((c) => CastMember(
          name: c['name'] ?? '',
          character: c['character'] ?? '',
          imageUrl: c['profile_path'] != null 
              ? "https://image.tmdb.org/t/p/w185${c['profile_path']}" 
              : "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100",
        )).toList();
      }
    } catch (e) {
      print("Cast fetch failed: $e");
    }
    return [];
  }

  Future<List<Review>> fetchReviews(String movieId) async {
    if (!_hasKey) {
      return [
        Review(
          id: '1',
          author: 'Sheldon Cooper',
          authorUsername: '@sheldon_geek',
          content: 'This film was visual masterpiece, extremely detailed and mathematically coherent.',
          rating: 4.5,
          date: 'yesterday'
        )
      ];
    }
    try {
      final response = await http.get(_buildUri('/movie/$movieId/reviews'), headers: _headers);
      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        final list = data['results'] as List? ?? [];
        return list.take(5).map((r) => Review(
          id: r['id'] ?? '',
          author: r['author'] ?? 'Anonymous',
          authorUsername: r['author_details']?['username'],
          avatarUrl: r['author_details']?['avatar_path'] != null
              ? "https://image.tmdb.org/t/p/w185${r['author_details']['avatar_path']}"
              : null,
          content: r['content'] ?? '',
          rating: r['author_details']?['rating'] != null ? (r['author_details']['rating'] as num).toDouble() / 2 : null,
          date: r['created_at']?.split('T')?[0] ?? 'N/A',
        )).toList();
      }
    } catch (e) {
      print("Review fetch failed: $e");
    }
    return [];
  }

  List<Movie> _transformList(List list) {
    return list.map((item) {
      final String id = item['id'].toString();
      final releaseDate = item['release_date'] ?? 'N/A';
      return Movie(
        id: id,
        tmdbId: item['id'],
        title: item['title'] ?? '',
        posterUrl: item['poster_path'] != null ? "https://image.tmdb.org/t/p/w300${item['poster_path']}" : "",
        backdropUrl: item['backdrop_path'] != null ? "https://image.tmdb.org/t/p/w780${item['backdrop_path']}" : "",
        rating: (item['vote_average'] ?? 0.0).toDouble() / 2, // scale to 5
        runtime: "1 hr 45 min", // lazy or default
        releaseDate: releaseDate,
        releaseYear: releaseDate.isNotEmpty ? releaseDate.split('-')[0] : '',
        description: item['overview'] ?? 'N/A',
        genres: [],
        casts: [],
        crews: [],
        ratingsHistogram: [5, 10, 15, 20, 30, 45, 60, 95, 150, 240],
      );
    }).toList();
  }

  List<Movie> _getBackups() {
    return [
      Movie(
        id: "hp-azkaban",
        title: "Harry Potter and the Prisoner of Azkaban",
        posterUrl: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=300",
        backdropUrl: "https://images.unsplash.com/photo-1547891654-e66ed7edd96c?w=1000",
        rating: 4.1,
        runtime: "2 hr 21 min",
        releaseDate: "May 31, 2004",
        releaseYear: "2004",
        description: "Year three at Hogwarts means new fun... Sirius Black escapes Azkaban.",
        genres: ["Adventure", "Fantasy", "Mystery"],
        casts: [
          CastMember(name: "Daniel Radcliffe", character: "Harry Potter", imageUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100"),
          CastMember(name: "Emma Watson", character: "Hermione Granger", imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100")
        ],
        crews: [],
        ratingsHistogram: [4, 8, 12, 19, 28, 48, 75, 120, 240, 310]
      ),
      Movie(
        id: "boy-heron",
        title: "The Boy and the Heron",
        posterUrl: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=300",
        backdropUrl: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1000",
        rating: 4.3,
        runtime: "2 hr 4 min",
        releaseDate: "Dec 8, 2023",
        releaseYear: "2023",
        description: "After losing his mother, Mahito enters a fantastic dreamworld shared by the living and the dead.",
        genres: ["Animation", "Fantasy"],
        casts: [],
        crews: [],
        ratingsHistogram: [2, 5, 10, 15, 30, 50, 90, 140, 280, 420]
      ),
      Movie(
        id: "deadpool-wolverine",
        title: "Deadpool & Wolverine",
        posterUrl: "https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?w=300",
        backdropUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1000",
        rating: 4.6,
        runtime: "2 hr 7 min",
        releaseDate: "Jul 23, 2024",
        releaseYear: "2024",
        description: "Wade Wilson suits up again, dragging an even more reluctant Wolverine to save his universe.",
        genres: ["Action", "Comedy", "Sci-Fi"],
        casts: [],
        crews: [],
        ratingsHistogram: [1, 2, 4, 8, 15, 35, 75, 160, 380, 590]
      )
    ];
  }
}

final defaultTmdbService = TmdbService();

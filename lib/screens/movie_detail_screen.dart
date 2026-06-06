import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../constants/theme.dart';
import '../providers/movie_provider.dart';
import '../services/tmdb_service.dart';
import '../models/movie.dart';

class MovieDetailScreen extends StatefulWidget {
  final String movieId;
  const MovieDetailScreen({Key? key, required this.movieId}) : super(key: key);

  @override
  State<MovieDetailScreen> createState() => _MovieDetailScreenState();
}

class _MovieDetailScreenState extends State<MovieDetailScreen> {
  final TmdbService _service = TmdbService();
  Movie? _movie;
  List<Review> _reviews = [];
  bool _localLoading = true;

  @override
  void initState() {
    super.initState();
    _loadMovieInfo();
  }

  Future<void> _loadMovieInfo() async {
    final movieProv = Provider.of<MovieProvider>(context, listen: false);
    // Find loaded
    Movie? found = movieProv.trendingMovies.firstWhere((element) => element.id == widget.movieId, orElse: () => movieProv.upcomingMovies.firstWhere((e) => e.id == widget.movieId, orElse: () => movieProv.popularMovies.firstWhere((e) => e.id == widget.movieId, orElse: () => movieProv.searchResults.firstWhere((e) => e.id == widget.movieId, orElse: () => Movie(id: 'dummy', title: '', posterUrl: '', backdropUrl: '', rating: 0, runtime: '', releaseDate: '', releaseYear: '', description: '', genres: [], casts: [], crews: [], ratingsHistogram: [])))));
    
    if (found.id == 'dummy') {
      final trending = await _service.fetchTrendingMovies();
      found = trending.firstWhere(
        (e) => e.id == widget.movieId,
        orElse: () => Movie(id: 'err', title: '', posterUrl: '', backdropUrl: '', rating: 0, runtime: '', releaseDate: '', releaseYear: '', description: '', genres: [], casts: [], crews: [], ratingsHistogram: []),
      );
    }

    _reviews = await _service.fetchReviews(widget.movieId);
    
    setState(() {
      _movie = found;
      _localLoading = false;
    });
  }

  void _showLogDialog() {
    if (_movie == null) return;
    double logRating = 4.0;
    final reviewController = TextEditingController();

    showDialog(
      context: context,
      builder: (context) {
        return StatefulBuilder(
          builder: (context, setDialogState) {
            return AlertDialog(
              backgroundColor: CineColors.surface,
              title: Text("Log ${_movie!.title}", style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: CineColors.textMain)),
              content: SingleChildScrollView(
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    const Text("How did you like this film?", style: TextStyle(color: CineColors.textMuted)),
                    const SizedBox(height: 12),
                    // Rating stars
                    Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: List.generate(5, (index) {
                        return IconButton(
                          icon: Icon(
                            index < logRating ? Icons.star_rounded : Icons.star_border_rounded,
                            color: CineColors.primary,
                            size: 32,
                          ),
                          onPressed: () {
                            setDialogState(() {
                              logRating = index + 1;
                            });
                          },
                        );
                      }),
                    ),
                    const SizedBox(height: 16),
                    TextField(
                      controller: reviewController,
                      maxLines: 3,
                      decoration: const InputDecoration(
                        hintText: "Write a short personal review...",
                        border: OutlineInputBorder(),
                        hintStyle: TextStyle(color: CineColors.textMuted),
                      ),
                    ),
                  ],
                ),
              ),
              actions: [
                TextButton(
                  onPressed: () => Navigator.pop(context),
                  child: const Text("Cancel", style: TextStyle(color: CineColors.textMuted)),
                ),
                ElevatedButton(
                  style: ElevatedButton.styleFrom(backgroundColor: CineColors.primary, foregroundColor: CineColors.background),
                  onPressed: () {
                    Provider.of<MovieProvider>(context, listen: false).logMovie(
                      movie: _movie!,
                      rating: logRating,
                      review: reviewController.text,
                      watchDate: DateTime.now().toIso8601String().split('T')[0],
                      runtimeMinutes: 120, // default placeholder
                    );
                    Navigator.pop(context);
                    ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text("Film logged successfully!")));
                  },
                  child: const Text("Log Entry"),
                )
              ],
            );
          },
        );
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    if (_localLoading || _movie == null) {
      return const Scaffold(body: Center(child: CircularProgressIndicator(color: CineColors.primary)));
    }

    final moviesProv = Provider.of<MovieProvider>(context);
    final inWatch = moviesProv.inWatchlist(_movie!.id);
    final isFav = moviesProv.isFavorite(_movie!.id);

    return Scaffold(
      backgroundColor: CineColors.background,
      body: SingleChildScrollView(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            // Backdrop glass image overlap
            Stack(
              children: [
                _movie!.backdropUrl.isNotEmpty
                    ? Image.network(_movie!.backdropUrl, height: 260, width: double.infinity, fit: BoxFit.cover)
                    : Container(height: 260, color: CineColors.surface),
                Container(
                  height: 260,
                  decoration: BoxDecoration(
                    gradient: LinearGradient(
                      colors: [Colors.transparent, CineColors.background.withOpacity(0.9), CineColors.background],
                      begin: Alignment.topCenter,
                      end: Alignment.bottomCenter,
                    ),
                  ),
                ),
                Positioned(
                  top: 40,
                  left: 16,
                  child: CircleAvatar(
                    backgroundColor: Colors.black.withOpacity(0.5),
                    child: IconButton(
                      icon: const Icon(Icons.arrow_back),
                      color: CineColors.primary,
                      onPressed: () => Navigator.pop(context),
                    ),
                  ),
                ),
                Positioned(
                  bottom: 16,
                  left: 16,
                  right: 16,
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.end,
                    children: [
                      // Little floating card
                      ClipRRect(
                        borderRadius: BorderRadius.circular(8),
                        child: _movie!.posterUrl.isNotEmpty
                            ? Image.network(_movie!.posterUrl, width: 80, height: 110, fit: BoxFit.cover)
                            : Container(width: 80, height: 110, color: CineColors.surface),
                      ),
                      const SizedBox(width: 16),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              _movie!.title,
                              style: const TextStyle(fontSize: 20, fontWeight: FontWeight.bold, color: CineColors.textMain),
                            ),
                            const SizedBox(height: 6),
                            Text(
                              "${_movie!.runtime}  •  ${_movie!.releaseYear}",
                              style: const TextStyle(color: CineColors.textMuted, fontSize: 13),
                            ),
                          ],
                        ),
                      )
                    ],
                  ),
                )
              ],
            ),

            // Controls triggers bar
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16.0, vertical: 8.0),
              child: Row(
                children: [
                  Expanded(
                    child: OutlinedButton.icon(
                      onPressed: () => moviesProv.toggleWatchlist(_movie!),
                      style: OutlinedButton.styleFrom(
                        side: BorderSide(color: inWatch ? CineColors.primary : CineColors.textMuted),
                        padding: const EdgeInsets.symmetric(vertical: 12),
                      ),
                      icon: Icon(inWatch ? Icons.bookmark : Icons.bookmark_border, color: CineColors.primary),
                      label: Text(inWatch ? "Saved" : "Add to Watchlist", style: TextStyle(color: inWatch ? CineColors.primary : CineColors.textMain)),
                    ),
                  ),
                  const SizedBox(width: 12),
                  ElevatedButton(
                    onPressed: _showLogDialog,
                    style: ElevatedButton.styleFrom(
                      backgroundColor: CineColors.primary,
                      foregroundColor: CineColors.background,
                      padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 12),
                    ),
                    child: const Text("Log Film", style: TextStyle(fontWeight: FontWeight.bold)),
                  )
                ],
              ),
            ),

            // Description overview
            Padding(
              padding: const EdgeInsets.all(16.0),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text("Synopsis", style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: CineColors.textMain)),
                  const SizedBox(height: 8),
                  Text(
                    _movie!.description,
                    style: const TextStyle(color: CineColors.textMuted, height: 1.5, fontSize: 14),
                  ),
                ],
              ),
            ),

            // Cast head list
            if (_movie!.casts.isNotEmpty) ...[
              const Padding(
                padding: EdgeInsets.symmetric(horizontal: 16.0, vertical: 8.0),
                child: Text("Cast", style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: CineColors.textMain)),
              ),
              SizedBox(
                height: 120,
                child: ListView.builder(
                  scrollDirection: Axis.horizontal,
                  padding: const EdgeInsets.symmetric(horizontal: 12.0),
                  itemCount: _movie!.casts.length,
                  itemBuilder: (context, index) {
                    final cast = _movie!.casts[index];
                    return Container(
                      width: 80,
                      margin: const EdgeInsets.symmetric(horizontal: 6.0),
                      child: Column(
                        children: [
                          CircleAvatar(
                            radius: 30,
                            backgroundImage: cast.imageUrl.isNotEmpty ? NetworkImage(cast.imageUrl) : null,
                            child: cast.imageUrl.isEmpty ? const Icon(Icons.person) : null,
                          ),
                          const SizedBox(height: 6),
                          Text(cast.name, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 11, fontWeight: FontWeight.bold)),
                          Text(cast.character, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 9, color: CineColors.textMuted)),
                        ],
                      ),
                    );
                  },
                ),
              )
            ],

            // User reviews lists
            if (_reviews.isNotEmpty) ...[
              const Padding(
                padding: EdgeInsets.symmetric(horizontal: 16.0, vertical: 16.0),
                child: Text("User Reviews", style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: CineColors.textMain)),
              ),
              ListView.builder(
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                padding: const EdgeInsets.symmetric(horizontal: 16.0),
                itemCount: _reviews.length,
                itemBuilder: (context, index) {
                  final rev = _reviews[index];
                  return Container(
                    margin: const EdgeInsets.only(bottom: 12.0),
                    padding: const EdgeInsets.all(12.0),
                    decoration: BoxDecoration(color: CineColors.surface, borderRadius: BorderRadius.circular(12)),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          children: [
                            CircleAvatar(
                              radius: 12,
                              backgroundImage: rev.avatarUrl != null ? NetworkImage(rev.avatarUrl!) : null,
                              child: rev.avatarUrl == null ? const Icon(Icons.person, size: 12) : null,
                            ),
                            const SizedBox(width: 8),
                            Text(rev.author, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.bold, color: CineColors.textMain)),
                            const Spacer(),
                            if (rev.rating != null) ...[
                              Row(
                                children: List.generate(5, (starIdx) {
                                  return Icon(
                                    starIdx < rev.rating! ? Icons.star_rounded : Icons.star_border_rounded,
                                    color: CineColors.primary,
                                    size: 12,
                                  );
                                }),
                              )
                            ]
                          ],
                        ),
                        const SizedBox(height: 8),
                        Text(
                          rev.content,
                          style: const TextStyle(fontSize: 12, color: CineColors.textMuted, height: 1.4),
                        ),
                      ],
                    ),
                  );
                },
              )
            ]
          ],
        ),
      ),
    );
  }
}

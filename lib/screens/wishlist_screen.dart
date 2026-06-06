import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../constants/theme.dart';
import '../providers/movie_provider.dart';
import 'movie_detail_screen.dart';

class WishlistScreen extends StatelessWidget {
  const WishlistScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    final movieProv = Provider.of<MovieProvider>(context);
    
    // Combine saved elements (for rendering)
    final savedMovies = movieProv.trendingMovies
        .where((m) => movieProv.watchlistIds.contains(m.id))
        .toList();

    return Scaffold(
      backgroundColor: CineColors.background,
      appBar: AppBar(
        title: const Text("My Wishlist"),
      ),
      body: movieProv.watchlistIds.isEmpty
          ? Center(
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Icon(Icons.bookmark_outline_rounded, size: 64, color: CineColors.textMuted.withOpacity(0.3)),
                  const SizedBox(height: 12),
                  const Text("Your wishlist is empty.", style: TextStyle(color: CineColors.textMuted)),
                  const SizedBox(height: 8),
                  const Text("Add films from the Movie details screen", style: TextStyle(color: CineColors.textMuted, fontSize: 12)),
                ],
              ),
            )
          : GridView.builder(
              padding: const EdgeInsets.all(16.0),
              gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                crossAxisCount: 2,
                childAspectRatio: 0.7,
                crossAxisSpacing: 16,
                mainAxisSpacing: 16,
              ),
              itemCount: savedMovies.length,
              itemBuilder: (context, index) {
                final movie = savedMovies[index];
                return GestureDetector(
                  onTap: () {
                    Navigator.push(
                      context,
                      MaterialPageRoute(builder: (_) => MovieDetailScreen(movieId: movie.id)),
                    );
                  },
                  child: Container(
                    decoration: BoxDecoration(
                      color: CineColors.surface,
                      borderRadius: BorderRadius.circular(12),
                    ),
                    clipBehavior: Clip.antiAlias,
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      children: [
                        Expanded(
                          child: movie.posterUrl.isNotEmpty
                              ? Image.network(movie.posterUrl, fit: BoxFit.cover)
                              : Container(color: CineColors.surface, child: const Icon(Icons.image)),
                        ),
                        Padding(
                          padding: const EdgeInsets.all(8.0),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                movie.title,
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis,
                                style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13),
                              ),
                              const SizedBox(height: 4),
                              Row(
                                children: [
                                  const Icon(Icons.star_rounded, color: CineColors.primary, size: 14),
                                  const SizedBox(width: 4),
                                  Text(movie.rating.toStringAsFixed(1), style: const TextStyle(fontSize: 11, color: CineColors.textMuted)),
                                ],
                              )
                            ],
                          ),
                        )
                      ],
                    ),
                  ),
                );
              },
            ),
    );
  }
}

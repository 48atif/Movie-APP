import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../constants/theme.dart';
import '../providers/auth_provider.dart';
import '../providers/movie_provider.dart';
import '../models/movie.dart';
import 'movie_detail_screen.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    final auth = Provider.of<AuthProvider>(context);
    final moviesProv = Provider.of<MovieProvider>(context);

    return Scaffold(
      backgroundColor: CineColors.background,
      appBar: AppBar(
        title: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Container(
              padding: const EdgeInsets.all(4),
              decoration: const BoxDecoration(color: CineColors.primary, shape: BoxShape.circle),
              child: const Icon(Icons.videocam_rounded, size: 18, color: CineColors.background),
            ),
            const SizedBox(width: 8),
            const Text("CINEPHILER", style: TextStyle(fontFamily: 'SpaceGrotesk', letterSpacing: 1.5, fontWeight: FontWeight.w900)),
          ],
        ),
        actions: [
          IconButton(
            icon: const Icon(Icons.refresh_rounded),
            onPressed: () => moviesProv.refreshAllFeeds(),
          )
        ],
      ),
      body: SingleChildScrollView(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            // Welcome banner
            Padding(
              padding: const EdgeInsets.all(16.0),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  RichText(
                    text: TextSpan(
                      text: "Welcome back, ",
                      style: const TextStyle(fontSize: 22, color: CineColors.textMain, fontWeight: FontWeight.w400),
                      children: [
                        TextSpan(
                          text: auth.displayName,
                          style: const TextStyle(color: CineColors.primary, fontWeight: FontWeight.bold),
                        ),
                        const TextSpan(text: "!"),
                      ],
                    ),
                  ),
                  const SizedBox(height: 6),
                  const Text(
                    "Review or log film you've watched...",
                    style: TextStyle(color: CineColors.textMuted, fontSize: 14),
                  ),
                ],
              ),
            ),

            // Trending New Releases Carousel
            const Padding(
              padding: EdgeInsets.symmetric(horizontal: 16.0, vertical: 8.0),
              child: Text(
                "New Releases",
                style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: CineColors.textMain),
              ),
            ),
            SizedBox(
              height: 220,
              child: moviesProv.isLoading 
                  ? const Center(child: CircularProgressIndicator(color: CineColors.primary))
                  : ListView.builder(
                      scrollDirection: Axis.horizontal,
                      padding: const EdgeInsets.symmetric(horizontal: 12.0),
                      itemCount: moviesProv.trendingMovies.length,
                      itemBuilder: (context, index) {
                        final movie = moviesProv.trendingMovies[index];
                        return _MoviePosterCard(movie: movie);
                      },
                    ),
            ),

            // Upcoming Movies List
            const Padding(
              padding: EdgeInsets.symmetric(horizontal: 16.0, vertical: 16.0),
              child: Text(
                "Upcoming movies",
                style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: CineColors.textMain),
              ),
            ),
            moviesProv.isLoading 
                ? const Center(child: CircularProgressIndicator(color: CineColors.primary))
                : ListView.builder(
                    shrinkWrap: true,
                    physics: const NeverScrollableScrollPhysics(),
                    padding: const EdgeInsets.symmetric(horizontal: 16.0),
                    itemCount: moviesProv.upcomingMovies.length,
                    itemBuilder: (context, index) {
                      final movie = moviesProv.upcomingMovies[index];
                      return _MovieListItem(movie: movie);
                    },
                  ),
          ],
        ),
      ),
    );
  }
}

class _MoviePosterCard extends StatelessWidget {
  final Movie movie;
  const _MoviePosterCard({Key? key, required this.movie}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: () {
        Navigator.push(
          context,
          MaterialPageRoute(builder: (_) => MovieDetailScreen(movieId: movie.id)),
        );
      },
      child: Container(
        width: 130,
        margin: const EdgeInsets.symmetric(horizontal: 4.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Expanded(
              child: ClipRRect(
                borderRadius: BorderRadius.circular(12),
                child: movie.posterUrl.isNotEmpty 
                    ? Image.network(movie.posterUrl, fit: BoxFit.cover, width: double.infinity)
                    : Container(
                        color: CineColors.surface,
                        child: const Icon(Icons.image, color: CineColors.textMuted),
                      ),
              ),
            ),
            const SizedBox(height: 8),
            Text(
              movie.title,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: const TextStyle(fontSize: 13, fontWeight: FontWeight.bold, color: CineColors.textMain),
            ),
            Row(
              children: [
                const Icon(Icons.star, color: CineColors.primary, size: 12),
                const SizedBox(width: 4),
                Text(
                  movie.rating.toStringAsFixed(1),
                  style: const TextStyle(fontSize: 11, color: CineColors.textMuted),
                )
              ],
            )
          ],
        ),
      ),
    );
  }
}

class _MovieListItem extends StatelessWidget {
  final Movie movie;
  const _MovieListItem({Key? key, required this.movie}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: () {
        Navigator.push(
          context,
          MaterialPageRoute(builder: (_) => MovieDetailScreen(movieId: movie.id)),
        );
      },
      child: Container(
        margin: const EdgeInsets.only(bottom: 12.0),
        padding: const EdgeInsets.all(8.0),
        decoration: BoxDecoration(
          color: CineColors.surface,
          borderRadius: BorderRadius.circular(12),
        ),
        child: Row(
          children: [
            ClipRRect(
              borderRadius: BorderRadius.circular(8),
              child: movie.posterUrl.isNotEmpty 
                  ? Image.network(movie.posterUrl, width: 60, height: 80, fit: BoxFit.cover)
                  : Container(width: 60, height: 80, color: CineColors.background, child: const Icon(Icons.image)),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(movie.title, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.bold, color: CineColors.textMain)),
                  const SizedBox(height: 4),
                  Row(
                    children: [
                      const Icon(Icons.star_rounded, color: CineColors.primary, size: 16),
                      const SizedBox(width: 4),
                      Text(movie.rating.toStringAsFixed(1), style: const TextStyle(color: CineColors.textMain, fontSize: 13)),
                      const SizedBox(width: 12),
                      Text(movie.releaseDate, style: const TextStyle(color: CineColors.primary, fontSize: 11, fontWeight: FontWeight.w600)),
                    ],
                  ),
                ],
              ),
            ),
            const Icon(Icons.arrow_forward_ios_rounded, color: CineColors.primary, size: 16),
          ],
        ),
      ),
    );
  }
}

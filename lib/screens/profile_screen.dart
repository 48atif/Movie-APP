import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../constants/theme.dart';
import '../providers/auth_provider.dart';
import '../providers/movie_provider.dart';

class ProfileScreen extends StatelessWidget {
  const ProfileScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    final auth = Provider.of<AuthProvider>(context);
    final movieProv = Provider.of<MovieProvider>(context);
    
    // Read stats calculations
    final stats = movieProv.getFormattedWatchedStats();

    return Scaffold(
      backgroundColor: CineColors.background,
      body: SingleChildScrollView(
        child: Column(
          children: [
            // Cover Image & Profile Overlay Header
            Stack(
              clipBehavior: Clip.none,
              alignment: Alignment.center,
              children: [
                // Top Cover Banner
                Container(
                  height: 180,
                  width: double.infinity,
                  decoration: BoxDecoration(
                    image: DecorationImage(
                      image: NetworkImage(auth.coverUrl),
                      fit: BoxFit.cover,
                    ),
                  ),
                  child: Container(
                    decoration: BoxDecoration(
                      gradient: LinearGradient(
                        colors: [Colors.transparent, CineColors.background.withOpacity(0.9)],
                        begin: Alignment.topCenter,
                        end: Alignment.bottomCenter,
                      ),
                    ),
                  ),
                ),
                
                // Back option
                Positioned(
                  top: 40,
                  left: 16,
                  child: CircleAvatar(
                    backgroundColor: Colors.black.withOpacity(0.4),
                    child: IconButton(
                      icon: const Icon(Icons.logout_rounded, color: CineColors.primary),
                      onPressed: () {
                        auth.signOut();
                        Navigator.pushReplacementNamed(context, '/auth');
                      },
                    ),
                  ),
                ),

                // Avatar overlay
                Positioned(
                  bottom: -40,
                  child: CircleAvatar(
                    radius: 50,
                    backgroundColor: CineColors.background,
                    child: CircleAvatar(
                      radius: 46,
                      backgroundImage: NetworkImage(auth.avatarUrl),
                    ),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 50),

            // Profile info
            Text(
              auth.displayName,
              style: const TextStyle(fontSize: 22, fontWeight: FontWeight.bold, color: CineColors.textMain),
            ),
            const SizedBox(height: 4),
            Text(
              "@${auth.username}",
              style: const TextStyle(fontSize: 14, color: CineColors.primary, fontWeight: FontWeight.w500),
            ),
            const SizedBox(height: 12),
            const Text(
              "300 followers  •  420 following",
              style: TextStyle(fontSize: 13, color: CineColors.textMuted),
            ),
            const SizedBox(height: 24),

            // Watch statistics cards (Figma spec grid boxes)
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16.0),
              child: Row(
                children: [
                  Expanded(
                    child: _StatsBox(
                      title: "Movies Watched",
                      value: stats['count'] == '0' ? "2,000" : stats['count']!,
                      icon: Icons.movie_outlined,
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: _StatsBox(
                      title: "Time spent",
                      value: stats['count'] == '0' ? "24m 30d 23h" : stats['timeSpent']!,
                      icon: Icons.timer_outlined,
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 24),

            // Favorites section
            const Align(
              alignment: Alignment.centerLeft,
              child: Padding(
                padding: EdgeInsets.symmetric(horizontal: 16.0, vertical: 8.0),
                child: Text("Favorites", style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: CineColors.textMain)),
              ),
            ),
            SizedBox(
              height: 120,
              child: ListView.builder(
                scrollDirection: Axis.horizontal,
                padding: const EdgeInsets.symmetric(horizontal: 12.0),
                itemCount: movieProv.trendingMovies.take(3).length,
                itemBuilder: (context, index) {
                  final movie = movieProv.trendingMovies[index];
                  return Container(
                    width: 76,
                    margin: const EdgeInsets.symmetric(horizontal: 4.0),
                    child: ClipRRect(
                      borderRadius: BorderRadius.circular(8),
                      child: Image.network(movie.posterUrl, fit: BoxFit.cover),
                    ),
                  );
                },
              ),
            ),
            const SizedBox(height: 16),

            // Recently Logged / Watched lists
            const Align(
              alignment: Alignment.centerLeft,
              child: Padding(
                padding: EdgeInsets.symmetric(horizontal: 16.0, vertical: 8.0),
                child: Text("Recently Watched Movies", style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: CineColors.textMain)),
              ),
            ),
            movieProv.loggedMovies.isEmpty
                ? const Padding(
                    padding: EdgeInsets.all(16.0),
                    child: Text("Your logs appear here dynamically once you record a review.", style: TextStyle(color: CineColors.textMuted, fontSize: 13)),
                  )
                : ListView.builder(
                    shrinkWrap: true,
                    physics: const NeverScrollableScrollPhysics(),
                    padding: const EdgeInsets.symmetric(horizontal: 16.0),
                    itemCount: movieProv.loggedMovies.length,
                    itemBuilder: (context, index) {
                      final item = movieProv.loggedMovies[index];
                      return Container(
                        margin: const EdgeInsets.only(bottom: 12.0),
                        padding: const EdgeInsets.all(12.0),
                        decoration: BoxDecoration(color: CineColors.surface, borderRadius: BorderRadius.circular(12)),
                        child: Row(
                          children: [
                            ClipRRect(
                              borderRadius: BorderRadius.circular(6),
                              child: Image.network(item.moviePoster, width: 44, height: 60, fit: BoxFit.cover),
                            ),
                            const SizedBox(width: 12),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(item.movieTitle, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14)),
                                  const SizedBox(height: 4),
                                  Row(
                                    children: List.generate(5, (sIdx) {
                                      return Icon(
                                        sIdx < item.rating ? Icons.star_rounded : Icons.star_border_rounded,
                                        color: CineColors.primary,
                                        size: 14,
                                      );
                                    }),
                                  ),
                                  if (item.review.isNotEmpty) ...[
                                    const SizedBox(height: 4),
                                    Text(
                                      item.review,
                                      maxLines: 1,
                                      overflow: TextOverflow.ellipsis,
                                      style: const TextStyle(color: CineColors.textMuted, fontSize: 12),
                                    )
                                  ]
                                ],
                              ),
                            )
                          ],
                        ),
                      );
                    },
                  )
          ],
        ),
      ),
    );
  }
}

class _StatsBox extends StatelessWidget {
  final String title;
  final String value;
  final IconData icon;

  const _StatsBox({
    Key? key,
    required this.title,
    required this.value,
    required this.icon,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(16.0),
      decoration: BoxDecoration(
        color: CineColors.surface,
        borderRadius: BorderRadius.circular(12),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Icon(icon, color: CineColors.primary, size: 20),
              const SizedBox(width: 8),
              Expanded(
                child: Text(
                  title,
                  style: const TextStyle(color: CineColors.textMuted, fontSize: 12, fontWeight: FontWeight.bold),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          Text(
            value,
            style: const TextStyle(color: CineColors.textMain, fontSize: 18, fontWeight: FontWeight.w900, letterSpacing: -0.5),
          )
        ],
      ),
    );
  }
}

import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../constants/theme.dart';
import '../providers/movie_provider.dart';
import 'movie_detail_screen.dart';

class SearchScreen extends StatefulWidget {
  const SearchScreen({Key? key}) : super(key: key);

  @override
  State<SearchScreen> createState() => _SearchScreenState();
}

class _SearchScreenState extends State<SearchScreen> {
  final _searchController = TextEditingController();

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final movieProv = Provider.of<MovieProvider>(context);

    return Scaffold(
      backgroundColor: CineColors.background,
      appBar: AppBar(
        title: const Text("Search Movies"),
      ),
      body: Column(
        children: [
          // Search Box Input
          Padding(
            padding: const EdgeInsets.all(16.0),
            child: TextField(
              controller: _searchController,
              onChanged: (text) => movieProv.search(text),
              decoration: InputDecoration(
                hintText: "Type title, genre...",
                prefixIcon: const Icon(Icons.search, color: CineColors.primary),
                suffixIcon: _searchController.text.isNotEmpty
                    ? IconButton(
                        icon: const Icon(Icons.clear, color: CineColors.textMuted),
                        onPressed: () {
                          _searchController.clear();
                          movieProv.search("");
                        },
                      )
                    : null,
                filled: true,
                fillColor: CineColors.surface,
                border: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(12),
                  borderSide: BorderSide.none,
                ),
                hintStyle: const TextStyle(color: CineColors.textMuted),
              ),
            ),
          ),

          // List of results
          Expanded(
            child: movieProv.isLoading
                ? const Center(child: CircularProgressIndicator(color: CineColors.primary))
                : movieProv.searchResults.isEmpty
                    ? Center(
                        child: Column(
                          mainAxisAlignment: MainAxisAlignment.center,
                          children: [
                            Icon(Icons.search_off_rounded, size: 64, color: CineColors.textMuted.withOpacity(0.4)),
                            const SizedBox(height: 12),
                            const Text("No movies searched yet", style: TextStyle(color: CineColors.textMuted)),
                          ],
                        ),
                      )
                    : ListView.builder(
                        padding: const EdgeInsets.symmetric(horizontal: 16.0),
                        itemCount: movieProv.searchResults.length,
                        itemBuilder: (context, index) {
                          final m = movieProv.searchResults[index];
                          return Container(
                            margin: const EdgeInsets.only(bottom: 12.0),
                            decoration: BoxDecoration(color: CineColors.surface, borderRadius: BorderRadius.circular(12)),
                            child: ListTile(
                              leading: ClipRRect(
                                borderRadius: BorderRadius.circular(8),
                                child: m.posterUrl.isNotEmpty
                                    ? Image.network(m.posterUrl, width: 44, height: 60, fit: BoxFit.cover)
                                    : Container(width: 44, height: 60, color: CineColors.background, child: const Icon(Icons.image)),
                              ),
                              title: Text(m.title, style: const TextStyle(color: CineColors.textMain, fontWeight: FontWeight.bold)),
                              subtitle: Row(
                                children: [
                                  const Icon(Icons.star_rounded, color: CineColors.primary, size: 14),
                                  const SizedBox(width: 4),
                                  Text(m.rating.toStringAsFixed(1), style: const TextStyle(color: CineColors.textMuted)),
                                  const SizedBox(width: 12),
                                  Text(m.releaseYear, style: const TextStyle(color: CineColors.textMuted)),
                                ],
                              ),
                              trailing: const Icon(Icons.arrow_forward_ios, size: 14, color: CineColors.primary),
                              onTap: () {
                                Navigator.push(
                                  context,
                                  MaterialPageRoute(builder: (_) => MovieDetailScreen(movieId: m.id)),
                                );
                              },
                            ),
                          );
                        },
                      ),
          ),
        ],
      ),
    );
  }
}

class Movie {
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
  final List<CastMember> casts;
  final List<CrewMember> crews;
  final List<int> ratingsHistogram;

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
    required this.casts,
    required this.crews,
    required this.ratingsHistogram,
  });

  factory Movie.fromJson(Map<String, dynamic> json) {
    var castList = (json['casts'] as List?)?.map((i) => CastMember.fromJson(i)).toList() ?? [];
    var crewList = (json['crews'] as List?)?.map((i) => CrewMember.fromJson(i)).toList() ?? [];
    var genreList = List<String>.from(json['genres'] ?? []);
    var histogramList = List<int>.from(json['ratingsHistogram'] ?? [5, 10, 20, 30, 50, 70, 110, 155, 230, 410]);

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
      genres: genreList,
      casts: castList,
      crews: crewList,
      ratingsHistogram: histogramList,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'tmdbId': tmdbId,
      'title': title,
      'posterUrl': posterUrl,
      'backdropUrl': backdropUrl,
      'rating': rating,
      'runtime': runtime,
      'releaseDate': releaseDate,
      'releaseYear': releaseYear,
      'description': description,
      'genres': genres,
      'casts': casts.map((c) => c.toJson()).toList(),
      'crews': crews.map((c) => c.toJson()).toList(),
      'ratingsHistogram': ratingsHistogram,
    };
  }
}

class CastMember {
  final String name;
  final String character;
  final String imageUrl;

  CastMember({
    required this.name,
    required this.character,
    required this.imageUrl,
  });

  factory CastMember.fromJson(Map<String, dynamic> json) {
    return CastMember(
      name: json['name'] ?? '',
      character: json['character'] ?? '',
      imageUrl: json['imageUrl'] ?? '',
    );
  }

  Map<String, dynamic> toJson() => {
        'name': name,
        'character': character,
        'imageUrl': imageUrl,
      };
}

class CrewMember {
  final String name;
  final String job;
  final String imageUrl;

  CrewMember({
    required this.name,
    required this.job,
    required this.imageUrl,
  });

  factory CrewMember.fromJson(Map<String, dynamic> json) {
    return CrewMember(
      name: json['name'] ?? '',
      job: json['job'] ?? '',
      imageUrl: json['imageUrl'] ?? '',
    );
  }

  Map<String, dynamic> toJson() => {
        'name': name,
        'job': job,
        'imageUrl': imageUrl,
      };
}

class Review {
  final String id;
  final String author;
  final String? authorUsername;
  final String? avatarUrl;
  final String content;
  final double? rating;
  final String date;

  Review({
    required this.id,
    required this.author,
    this.authorUsername,
    this.avatarUrl,
    required this.content,
    this.rating,
    required this.date,
  });

  factory Review.fromJson(Map<String, dynamic> json) {
    return Review(
      id: json['id'] ?? '',
      author: json['author'] ?? 'Anonymous',
      authorUsername: json['authorUsername'],
      avatarUrl: json['avatarUrl'],
      content: json['content'] ?? '',
      rating: json['rating'] != null ? (json['rating'] as num).toDouble() : null,
      date: json['date'] ?? '',
    );
  }

  Map<String, dynamic> toJson() => {
        'id': id,
        'author': author,
        'authorUsername': authorUsername,
        'avatarUrl': avatarUrl,
        'content': content,
        'rating': rating,
        'date': date,
      };
}

class LoggedMovie {
  final String movieId;
  final DateTime loggedAt;
  final double rating;
  final String review;
  final String watchDate;
  final String movieTitle;
  final String moviePoster;
  final int runtimeMinutes;

  LoggedMovie({
    required this.movieId,
    required this.loggedAt,
    required this.rating,
    required this.review,
    required this.watchDate,
    required this.movieTitle,
    required this.moviePoster,
    required this.runtimeMinutes,
  });

  factory LoggedMovie.fromJson(Map<String, dynamic> json) {
    return LoggedMovie(
      movieId: json['movieId'] ?? '',
      loggedAt: DateTime.parse(json['loggedAt'] ?? DateTime.now().toIso8601String()),
      rating: (json['rating'] ?? 0.0).toDouble(),
      review: json['review'] ?? '',
      watchDate: json['watchDate'] ?? '',
      movieTitle: json['movieTitle'] ?? '',
      moviePoster: json['moviePoster'] ?? '',
      runtimeMinutes: json['runtimeMinutes'] ?? 120,
    );
  }

  Map<String, dynamic> toJson() => {
        'movieId': movieId,
        'loggedAt': loggedAt.toIso8601String(),
        'rating': rating,
        'review': review,
        'watchDate': watchDate,
        'movieTitle': movieTitle,
        'moviePoster': moviePoster,
        'runtimeMinutes': runtimeMinutes,
      };
}

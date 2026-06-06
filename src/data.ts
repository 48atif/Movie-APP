/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Movie, Review, UserProfile } from './types';

export const INITIAL_USER_PROFILE: UserProfile = {
  name: "Dilhara Sannasgala",
  username: "dilhans24",
  avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  coverUrl: "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?w=800&auto=format&fit=crop&q=80", // Dark dramatic/The Batman red vibe
  followers: 300,
  following: 420
};

export const MOCK_MOVIES: Movie[] = [
  {
    id: "hp-azkaban",
    title: "Harry Potter and the Prisoner of Azkaban",
    posterUrl: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=300&auto=format&fit=crop&q=80", // Hogwarts/Magic-like placeholder
    backdropUrl: "https://images.unsplash.com/photo-1547891654-e66ed7edd96c?w=1000&auto=format&fit=crop&q=80", // Magical dark background
    rating: 4.1, // out of 5 for Figma representation
    runtime: "2 hr 21 min",
    releaseDate: "May 31, 2004",
    releaseYear: "2004",
    genres: ["Adventure", "Fantasy", "Mystery"],
    description: "Year three at Hogwarts means new fun and challenges as Harry learns the delicate art of approaching a Hippogriff, transforming shape-shifting Boggarts into hilarity and even turning back time. But the term also brings danger: soul-sucking Dementors hover over the school, an ally of the accursed He-Who-Cannot-Be-Named lurks within the castle walls, and fearsome wizard Sirius Black escapes Azkaban. And Harry will confront them all.",
    status: 'Not Watched',
    casts: [
      { name: "Daniel Radcliffe", character: "Harry Potter", imageUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80" },
      { name: "Emma Watson", character: "Hermione Granger", imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80" },
      { name: "Rupert Grint", character: "Ron Weasley", imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" },
      { name: "Gary Oldman", character: "Sirius Black", imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80" },
      { name: "David Thewlis", character: "Remus Lupin", imageUrl: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100&auto=format&fit=crop&q=80" }
    ],
    crews: [
      { name: "Alfonso Cuarón", job: "Director", imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&auto=format&fit=crop&q=80" },
      { name: "J.K. Rowling", job: "Novel", imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80" },
      { name: "Steve Kloves", job: "Screenplay", imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80" }
    ],
    ratingsHistogram: [4, 8, 12, 19, 28, 48, 75, 120, 240, 310] // custom review count distribution
  },
  {
    id: "boy-heron",
    title: "The Boy and the Heron",
    posterUrl: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=300&auto=format&fit=crop&q=80", // Anime/Japan landscape placeholder
    backdropUrl: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1000&auto=format&fit=crop&q=80", // Dreamy anime forest
    rating: 4.3,
    runtime: "2 hr 4 min",
    releaseDate: "Dec 8, 2023",
    releaseYear: "2023",
    genres: ["Animation", "Fantasy", "Drama"],
    description: "After losing his mother during the war, young Mahito moves to his family's estate in the countryside. There, a series of mysterious events leads him to a secluded and ancient tower, home to a mischievous gray heron. When Mahito's new stepmother disappears, he follows the heron into the tower, entering a fantastic world shared by the living and the dead.",
    status: 'Not Watched',
    casts: [
      { name: "Soma Santoki", character: "Mahito Maki", imageUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80" },
      { name: "Masaki Suda", character: "Gray Heron", imageUrl: "https://images.unsplash.com/photo-1488161628813-04466f872be2?w=100&auto=format&fit=crop&q=80" },
      { name: "Aimyon", character: "Himi", imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" }
    ],
    crews: [
      { name: "Hayao Miyazaki", job: "Director & Screenplay", imageUrl: "" }
    ],
    ratingsHistogram: [2, 5, 10, 15, 30, 50, 90, 140, 280, 420]
  },
  {
    id: "inside-out-2",
    title: "Inside Out 2",
    posterUrl: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=300&auto=format&fit=crop&q=80", // Bright colors placeholder
    backdropUrl: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=1000&auto=format&fit=crop&q=80", // Gradient lights
    rating: 4.5,
    runtime: "1 hr 36 min",
    releaseDate: "Jun 14, 2024",
    releaseYear: "2024",
    genres: ["Animation", "Comedy", "Family", "Adventure"],
    description: "Inside Out 2 returns to the mind of newly minted teenager Riley just as headquarters is undergoing a sudden demolition to make room for something entirely unexpected: new Emotions! Joy, Sadness, Anger, Fear and Disgust, who’ve long been running a successful operation by all accounts, aren’t sure how to feel when Anxiety shows up. And it looks like she’s not alone.",
    status: 'Not Watched',
    casts: [
      { name: "Amy Poehler", character: "Joy", imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80" },
      { name: "Maya Hawke", character: "Anxiety", imageUrl: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&auto=format&fit=crop&q=80" },
      { name: "Phyllis Smith", character: "Sadness", imageUrl: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=100&auto=format&fit=crop&q=80" }
    ],
    crews: [
      { name: "Kelsey Mann", job: "Director", imageUrl: "" }
    ],
    ratingsHistogram: [1, 2, 8, 12, 22, 45, 95, 180, 390, 510]
  },
  {
    id: "furiosa",
    title: "Furiosa: A Mad Max Saga",
    posterUrl: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=300&auto=format&fit=crop&q=80", // Sandy desert placeholder
    backdropUrl: "https://images.unsplash.com/photo-1547234935-80c7145ec969?w=1000&auto=format&fit=crop&q=80", // Dusty warm canyon
    rating: 4.2,
    runtime: "2 hr 28 min",
    releaseDate: "May 24, 2024",
    releaseYear: "2024",
    genres: ["Action", "Sci-Fi", "Adventure"],
    description: "As the world fell, young Furiosa is snatched from the Green Place of Many Mothers and falls into the hands of a great Biker Horde led by the Warlord Dementus. Sweeping through the Wasteland, they come across the Citadel presided over by The Immortan Joe. While the two Tyrants war for dominance, Furiosa must survive many trials as she plots her way back home.",
    status: 'Not Watched',
    casts: [
      { name: "Anya Taylor-Joy", character: "Furiosa", imageUrl: "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=100&auto=format&fit=crop&q=80" },
      { name: "Chris Hemsworth", character: "Warlord Dementus", imageUrl: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100&auto=format&fit=crop&q=80" },
      { name: "Tom Burke", character: "Praetorian Jack", imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80" }
    ],
    crews: [
      { name: "George Miller", job: "Director & Writer", imageUrl: "" }
    ],
    ratingsHistogram: [3, 6, 12, 18, 28, 48, 88, 150, 290, 320]
  },
  {
    id: "deadpool-wolverine",
    title: "Deadpool & Wolverine",
    posterUrl: "https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?w=300&auto=format&fit=crop&q=80", // Comic colors red/yellow placeholder
    backdropUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1000&auto=format&fit=crop&q=80", // Abstract combat/epic
    rating: 4.6,
    runtime: "2 hr 7 min",
    releaseDate: "Jul 23, 2024",
    releaseYear: "2024",
    genres: ["Action", "Comedy", "Sci-Fi"],
    description: "A listless Wade Wilson toils in civilian life. His days as the morally flexible mercenary, Deadpool, behind him. When his homeworld faces an existential threat, Wade must reluctantly suit-up again with an even more reluctant... mutanter? Wolverine? He must convince Wolverine to help him save his universe.",
    status: 'Not Watched',
    casts: [
      { name: "Ryan Reynolds", character: "Wade Wilson / Deadpool", imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80" },
      { name: "Hugh Jackman", character: "Logan / Wolverine", imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&auto=format&fit=crop&q=80" },
      { name: "Emma Corrin", character: "Cassandra Nova", imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80" }
    ],
    crews: [
      { name: "Shawn Levy", job: "Director & Screenplay", imageUrl: "" }
    ],
    ratingsHistogram: [1, 2, 4, 8, 15, 35, 75, 160, 380, 590]
  },
  {
    id: "despicable-me-4",
    title: "Despicable Me 4",
    posterUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&auto=format&fit=crop&q=80", // Minions yellow placeholder
    backdropUrl: "https://images.unsplash.com/photo-1551269901-5c5e14c25df7?w=1000&auto=format&fit=crop&q=80", // Bright abstract yellow/blue
    rating: 3.9,
    runtime: "1 hr 34 min",
    releaseDate: "Jun 20, 2024",
    releaseYear: "2024",
    genres: ["Animation", "Family", "Comedy"],
    description: "Gru and Lucy and their girls — Margo, Edith and Agnes — welcome a new member to the Gru family, Gru Jr., who is intent on tormenting his dad. Gru faces a new nemesis in Maxime Le Mal and his femme fatale girlfriend Valentina, and the family is forced to go on the run.",
    status: 'Not Watched',
    casts: [
      { name: "Steve Carell", character: "Gru", imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" },
      { name: "Kristen Wiig", character: "Lucy Wilde", imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" },
      { name: "Will Ferrell", character: "Maxime Le Mal", imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&auto=format&fit=crop&q=80" }
    ],
    crews: [
      { name: "Chris Renaud", job: "Director", imageUrl: "" }
    ],
    ratingsHistogram: [5, 12, 22, 40, 68, 110, 150, 180, 140, 90]
  },
  {
    id: "quiet-place",
    title: "A Quiet Place: Day One",
    posterUrl: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=300&auto=format&fit=crop&q=80", // Eerie dark/apocalypse placeholder
    backdropUrl: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=1000&auto=format&fit=crop&q=80", // Dusty sunset city ruins
    rating: 4.1,
    runtime: "1 hr 39 min",
    releaseDate: "Jun 26, 2024",
    releaseYear: "2024",
    genres: ["Sci-Fi", "Thriller", "Horror"],
    description: "Experience the day the world went silent in this spinoff prequel to the hit post-apocalyptic thriller series. A woman named Sam must survive an invasion in New York City by bloodthirsty alien creatures with ultra-sensitive hearing, with only her cat and a British stranger named Eric as companions.",
    status: 'Not Watched',
    casts: [
      { name: "Lupita Nyong'o", character: "Sam", imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80" },
      { name: "Joseph Quinn", character: "Eric", imageUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80" },
      { name: "Alex Wolff", character: "Reuben", imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&auto=format&fit=crop&q=80" }
    ],
    crews: [
      { name: "Michael Sarnoski", job: "Director & Writer", imageUrl: "" }
    ],
    ratingsHistogram: [2, 6, 12, 19, 39, 78, 120, 190, 240, 180]
  }
];

export const MOCK_REVIEWS_MAP: Record<string, Review[]> = {
  "hp-azkaban": [
    {
      id: "rev1",
      author: "Sheldon Cooper",
      authorUsername: "@sheldon_geek",
      avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80",
      content: "Alfonso Cuarón brings a visually stunning direction to this series. The cinematography is outstanding, using wider angles and darker undertones that masterfully signify the maturation of the characters and the plot. Easily the best Harry Potter movie ever made.",
      rating: 5,
      date: "June 2, 2024"
    },
    {
      id: "rev2",
      author: "Dilhara S",
      authorUsername: "@dilhans24",
      avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
      content: "This is flat out a masterpiece. The clock-tower transition, the Buckbeak flight scene with John Williams' sweeping orchestrations... absolute cinema. I've logged it multiple times and it never gets old.",
      rating: 5,
      date: "May 25, 2024"
    },
    {
      id: "rev3",
      author: "CinemaSnob",
      authorUsername: "@snobby_reviews",
      avatarUrl: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80",
      content: "While it cuts out important background details regarding the Marauders' backstory which leaves some plot holes for newcomers, the tonal shift and creative artistry make it highly memorable. 4.1/5 rating is well-deserved.",
      rating: 4,
      date: "April 11, 2024"
    }
  ],
  "inside-out-2": [
    {
      id: "rev-io1",
      author: "Joy_Fanatic",
      authorUsername: "@joy_inside_out",
      avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80",
      content: "Anxiety is so relatable it hurts! Pixar managed to make a sequel that feels incredibly genuine, emotional, and smart. The animation updates are stunning and the climax brings a beautiful message.",
      rating: 5,
      date: "June 15, 2024"
    }
  ],
  "boy-heron": [
    {
      id: "rev-bh1",
      author: "GhibliLover",
      authorUsername: "@totoro_sky",
      avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop&q=80",
      content: "A beautiful, meditative, and self-referential swan song by Miyazaki. The world-building is magical, and the sound design creates a deeply immersive atmosphere. Gorgeous work.",
      rating: 5,
      date: "Jan 12, 2024"
    }
  ],
  "deadpool-wolverine": [
    {
      id: "rev-dw1",
      author: "MarvelKid",
      authorUsername: "@mcufan",
      avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80",
      content: "The fan-service is wild! Ryan Reynolds and Hugh Jackman have the best bromance chemistry. Hilarious fourth-wall breaks, epic soundtrack, and some of the coolest cameos in movie history.",
      rating: 4,
      date: "July 25, 2024"
    }
  ]
};

# Cinephiler Flutter Movie Logging App

A modern, high-fidelity movie logging and watchlist application inspired by the beautiful Cinephiler Figma design. It provides trending/upcoming/popular movie feeds from the TMDB API and syncs watchlists, ratings, and logged reviews securely via Firebase Firestore.

---

## 📌 Features

1. **Animated Splash Screen**: Features the gorgeous gold circular Cinephiler film reel logo and smooth branding typography.
2. **Firebase Account & Auth Management**: Complete login, signup, persistent sessions, and password resetting.
3. **Live TMDB Feeds**: Real-time Trending, popular, and upcoming movies fetched dynamically.
4. **Rich Movie Details**: Backdrops, synopses, runtimes, cast heads, ratings distribution charts, and user reviews.
5. **Interactive Interactive Logger**: Rate (1-5 stars), select watch dates, and write reviews that sync to user profiles.
6. **Watchlist & Favorites Bento Grid**: Instantly save or favorite titles for reference.
7. **Interactive Search**: Filter-enabled search across TMDB or custom indices.
8. **Comprehensive Profile Statistics**: Displays dynamic calculations:
   - "Movies Watched" count.
   - "Time Spent (minutes)" formatted to **X Months X Days X Hours**.
   - Custom lists of Favorites and Recently Watched films.

---

## 🗂️ Clean Folder Architecture

The implementation splits files cleanly according to industry standards:

```text
lib/
 ├── core/              # Global application config, theme variables, and helpers
 ├── models/            # JSON converters and domain-specific models (Movie, Cast, Review)
 ├── services/          # Pure communication blocks (Firebase Auth, Firestore, TMDB Rest Service)
 ├── providers/         # State Management controllers (AuthProvider, MovieProvider)
 ├── screens/           # Scaffold layouts (Splash, Auth, Home, Details, Search, Profile)
 ├── widgets/           # Highly reusable UI parts (RoundedPoster, CastCard, RatingsChart, LogDialog)
 └── main.dart          # Entry point registering providers and Material ThemeData
```

---

## 🔐 Firebase Setup Instructions

Follow these steps to configure Firebase authentication and database storage:

### Step 1: Create a Firebase Project
1. Open [Firebase Console](https://console.firebase.google.com/).
2. Click **Add Project** and name it `cinephiler-movie-app`.

### Step 2: Configure Platform Apps
#### For Android:
1. Register Android package name `com.example.cinephiler`.
2. Generate SHA-1 fingerprint (run `./gradlew signingReport` in android folder) and register it in the Firebase project settings.
3. Download `google-services.json` and move it into `android/app/`.

#### For iOS:
1. Register Bundle ID `com.example.cinephiler`.
2. Download `GoogleService-Info.plist` and add it to your Xcode project root in Swift App structure.

### Step 3: Enable Firebase Features
1. **Authentication**: Enable the **Email/Password** sign-in method in Firebase Auth.
2. **Cloud Firestore**:
   - Enable Firestore on **Production Mode** or **Testing Mode**.
   - Set security rules allowing only logged-in users to perform reading/writing:
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /users/{userId} {
         allow read, write: if request.auth != null && request.auth.uid == userId;
       }
       match /users/{userId}/{allSubcollections=**} {
         allow read, write: if request.auth != null && request.auth.uid == userId;
       }
     }
   }
   ```

### Step 4: Add Firebase Configuration Plugin
Run:
```bash
flutter pub add firebase_core
flutter pub add firebase_auth
flutter pub add cloud_firestore
```
To auto-configure: Run production setup using the Flutterfire CLI:
```bash
flutterfire configure
```

---

## 🎬 TMDB API Integration Guide

This app uses [The Movie Database (TMDB) API](https://developer.themoviedb.org/).

### Step 1: Request an API Key
1. Register/Login to [TMDB](https://www.themoviedb.org/).
2. Head to **Settings → API** and request a Developer API key.
3. Note either the **API Key (v3)** or the **API Read Access Token (v4)**.

### Step 2: Set Key In App Code
Modify `lib/services/tmdb_service.dart` file and paste your TMDB credential inside:
```dart
const String tmdbApiKey = "YOUR_TMDB_API_KEY_OR_BEARER_TOKEN";
```

### Step 3: Endpoint Mapping
The services file utilizes the following routes:
- **Trending:** `/trending/movie/day`
- **Upcoming Movies:** `/movie/upcoming`
- **Popular Movies:** `/movie/popular`
- **Search Query:** `/search/movie?query=text`
- **Cast/Credits:** `/movie/{id}/credits`
- **Reviews:** `/movie/{id}/reviews`

---

## 🚀 How to Run locally

Make sure you have Flutter SDK installed, and then:

1. Clone or copy code into your directory.
2. Run dependency resolution:
   ```bash
   flutter pub get
   ```
3. Boot up emulator (Android Studio or simulator) and run the app:
   ```bash
   flutter run
   ```

import 'package:flutter/material.dart';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:cloud_firestore/cloud_firestore.dart';

class AuthProvider extends ChangeNotifier {
  final FirebaseAuth _auth = FirebaseAuth.instance;
  final FirebaseFirestore _firestore = FirebaseFirestore.instance;

  User? _user;
  bool _isLoading = false;
  String? _errorMessage;

  // Local Profile representation
  String _displayName = "Dilhara Sannasgala";
  String _username = "dilhans24";
  String _avatarUrl = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150";
  String _coverUrl = "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?w=800";

  User? get user => _user;
  bool get isAuthenticated => _user != null;
  bool get isLoading => _isLoading;
  String? get errorMessage => _errorMessage;

  String get displayName => _displayName;
  String get username => _username;
  String get avatarUrl => _avatarUrl;
  String get coverUrl => _coverUrl;

  AuthProvider() {
    _auth.authStateChanges().listen((User? user) {
      _user = user;
      if (user != null) {
        _loadUserProfile();
      }
      notifyListeners();
    });
  }

  void clearError() {
    _errorMessage = null;
    notifyListeners();
  }

  Future<void> _loadUserProfile() async {
    if (_user == null) return;
    try {
      DocumentSnapshot doc = await _firestore.collection('users').doc(_user!.uid).get();
      if (doc.exists) {
        Map<String, dynamic> data = doc.data() as Map<String, dynamic>;
        _displayName = data['displayName'] ?? "Dilhara Sannasgala";
        _username = data['username'] ?? "dilhans24";
        _avatarUrl = data['avatarUrl'] ?? _avatarUrl;
        _coverUrl = data['coverUrl'] ?? _coverUrl;
        notifyListeners();
      }
    } catch (e) {
      // Gracefully fall back to defaults
      print("Firestore profile load skipped/failed. Using defaults: $e");
    }
  }

  Future<bool> signIn(String email, String password) async {
    _isLoading = true;
    _errorMessage = null;
    notifyListeners();

    try {
      await _auth.signInWithEmailAndPassword(email: email, password: password);
      _isLoading = false;
      notifyListeners();
      return true;
    } on FirebaseAuthException catch (e) {
      _errorMessage = e.message ?? "Authentication failed.";
      _isLoading = false;
      notifyListeners();
      return false;
    } catch (e) {
      _errorMessage = "An unexpected error occurred.";
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }

  Future<bool> signUp(String name, String username, String email, String password) async {
    _isLoading = true;
    _errorMessage = null;
    notifyListeners();

    try {
      UserCredential credential = await _auth.createUserWithEmailAndPassword(
        email: email,
        password: password,
      );

      if (credential.user != null) {
        // Save additional details inside Firestore user profile
        await _firestore.collection('users').doc(credential.user!.uid).set({
          'displayName': name,
          'username': username,
          'email': email,
          'avatarUrl': _avatarUrl,
          'coverUrl': _coverUrl,
          'followers': 300,
          'following': 420,
          'createdAt': FieldValue.serverTimestamp(),
        });
        
        _displayName = name;
        _username = username;
      }

      _isLoading = false;
      notifyListeners();
      return true;
    } on FirebaseAuthException catch (e) {
      _errorMessage = e.message ?? "Registration failed.";
      _isLoading = false;
      notifyListeners();
      return false;
    } catch (e) {
      _errorMessage = "Registration was unsuccessful.";
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }

  Future<bool> sendPasswordReset(String email) async {
    _isLoading = true;
    _errorMessage = null;
    notifyListeners();

    try {
      await _auth.sendPasswordResetEmail(email: email);
      _isLoading = false;
      notifyListeners();
      return true;
    } on FirebaseAuthException catch (e) {
      _errorMessage = e.message ?? "Password reset failed.";
      _isLoading = false;
      notifyListeners();
      return false;
    } catch (e) {
      _errorMessage = "Unsuccessful email trigger.";
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }

  Future<void> signOut() async {
    await _auth.signOut();
    _user = null;
    notifyListeners();
  }
}

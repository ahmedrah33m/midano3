import 'package:shared_preferences/shared_preferences.dart';
import '../models/models.dart';
import 'api_client.dart';

/// Authentication Service
/// يتصل مع مسارات /api/auth في موقع ميدان
class AuthService {
  final ApiClient _client = ApiClient();

  /// تسجيل مستخدم جديد
  /// POST /api/auth/register
  Future<({User user, String accessToken, String refreshToken})> register({
    required String firstName,
    required String lastName,
    required String email,
    required String password,
    String? phone,
  }) async {
    final response = await _client.post('/auth/register', data: {
      'firstName': firstName,
      'lastName': lastName,
      'email': email,
      'password': password,
      'phone': phone,
    });

    final data = response.data['data'] ?? response.data;
    final accessToken = data['accessToken'] as String;
    final refreshToken = data['refreshToken'] as String? ?? accessToken;

    await _saveTokens(accessToken, refreshToken);
    _client.setAuthToken(accessToken);
    _client.setRefreshToken(refreshToken);

    return (
      user: User.fromJson(data['user']),
      accessToken: accessToken,
      refreshToken: refreshToken,
    );
  }

  /// تسجيل الدخول
  /// POST /api/auth/login
  Future<({User user, String accessToken, String refreshToken})> login({
    required String email,
    required String password,
  }) async {
    final response = await _client.post('/auth/login', data: {
      'email': email,
      'password': password,
    });

    final data = response.data['data'] ?? response.data;
    final accessToken = data['accessToken'] as String;
    final refreshToken = data['refreshToken'] as String? ?? accessToken;

    await _saveTokens(accessToken, refreshToken);
    _client.setAuthToken(accessToken);
    _client.setRefreshToken(refreshToken);

    return (
      user: User.fromJson(data['user']),
      accessToken: accessToken,
      refreshToken: refreshToken,
    );
  }

  /// الحصول على المستخدم الحالي
  /// GET /api/auth/me
  Future<User> getCurrentUser() async {
    final response = await _client.get('/auth/me');
    final data = response.data['data'] ?? response.data;
    return User.fromJson(data);
  }

  /// تجديد الـ token
  /// POST /api/auth/refresh
  Future<void> refreshTokens() async {
    final prefs = await SharedPreferences.getInstance();
    final refreshToken = prefs.getString('refresh_token');
    if (refreshToken == null) throw Exception('No refresh token');

    final response = await _client.post('/auth/refresh', data: {
      'refreshToken': refreshToken,
    });

    final data = response.data['data'] ?? response.data;
    final newAccessToken = data['accessToken'] as String;
    final newRefreshToken = data['refreshToken'] as String?;

    await _saveTokens(newAccessToken, newRefreshToken ?? refreshToken);
    _client.setAuthToken(newAccessToken);
    if (newRefreshToken != null) {
      _client.setRefreshToken(newRefreshToken);
    }
  }

  /// تسجيل الخروج
  /// POST /api/auth/logout
  Future<void> logout() async {
    try {
      await _client.post('/auth/logout');
    } catch (_) {}
    await _clearTokens();
    _client.setAuthToken(null);
    _client.setRefreshToken(null);
  }

  /// Google OAuth
  /// POST /api/auth/google
  Future<({User user, String accessToken})> loginWithGoogle({
    required String idToken,
  }) async {
    final response = await _client.post('/auth/google', data: {
      'idToken': idToken,
    });

    final data = response.data['data'] ?? response.data;
    final accessToken = data['accessToken'] as String;

    await _saveTokens(accessToken, data['refreshToken'] as String? ?? accessToken);
    _client.setAuthToken(accessToken);

    return (
      user: User.fromJson(data['user']),
      accessToken: accessToken,
    );
  }

  /// نسيت كلمة المرور
  /// POST /api/auth/forgot-password
  Future<void> forgotPassword(String email) async {
    await _client.post('/auth/forgot-password', data: {'email': email});
  }

  /// إعادة تعيين كلمة المرور
  /// POST /api/auth/reset-password
  Future<void> resetPassword({
    required String token,
    required String newPassword,
  }) async {
    await _client.post('/auth/reset-password', data: {
      'token': token,
      'newPassword': newPassword,
    });
  }

  // ============ Token Storage ============

  Future<String?> getStoredAccessToken() async {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getString('access_token');
  }

  Future<String?> getStoredRefreshToken() async {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getString('refresh_token');
  }

  Future<void> _saveTokens(String accessToken, String refreshToken) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('access_token', accessToken);
    await prefs.setString('refresh_token', refreshToken);
  }

  Future<void> _clearTokens() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove('access_token');
    await prefs.remove('refresh_token');
  }

  Future<void> initialize() async {
    final accessToken = await getStoredAccessToken();
    final refreshToken = await getStoredRefreshToken();
    if (accessToken != null) {
      _client.setAuthToken(accessToken);
      _client.setRefreshToken(refreshToken);
    }
  }
}

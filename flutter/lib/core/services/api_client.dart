import 'package:dio/dio.dart';
import 'package:flutter/foundation.dart';

/// Dio HTTP Client configured for Midan Website API
///
/// يتصل هذا العميل بـ API الموقع الموجود على Next.js
/// نفس الـ API يستخدمه الموقع والتطبيق - قاعدة بيانات واحدة
class ApiClient {
  // ============================================================
  //  Midan API Configuration
  // ============================================================
  // الموقع يعمل على Next.js مع 415 مسار API
  // التطبيق يستخدم نفس هذه المسارات
  //
  // للإنتاج (Production):
  static const String baseUrl = 'https://midan.iq/api';
  //
  // للتطوير المحلي (Development):
  // static const String baseUrl = 'http://10.0.2.2:3300/api';  // Android Emulator
  // static const String baseUrl = 'http://localhost:3300/api'; // iOS Simulator
  // static const String baseUrl = 'http://192.168.1.100:3300/api'; // Physical Device
  // ============================================================

  late final Dio _dio;
  String? _authToken;
  String? _refreshToken;

  static final ApiClient _instance = ApiClient._internal();

  factory ApiClient() => _instance;

  ApiClient._internal() {
    _dio = Dio(
      BaseOptions(
        baseUrl: baseUrl,
        connectTimeout: const Duration(seconds: 30),
        receiveTimeout: const Duration(seconds: 30),
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      ),
    );

    _dio.interceptors.add(
      InterceptorsWrapper(
        onRequest: (options, handler) {
          if (_authToken != null) {
            options.headers['Authorization'] = 'Bearer $_authToken';
          }
          if (kDebugMode) {
            print('→ ${options.method} ${options.path}');
          }
          handler.next(options);
        },
        onResponse: (response, handler) {
          if (kDebugMode) {
            print('← ${response.statusCode} ${response.requestOptions.path}');
          }
          handler.next(response);
        },
        onError: (error, handler) async {
          if (kDebugMode) {
            print('✕ ${error.requestOptions.path}: ${error.message}');
          }

          // محاولة تجديد الـ token عند انتهاء الصلاحية (401)
          if (error.response?.statusCode == 401 && _refreshToken != null) {
            try {
              final refreshed = await _refreshTokens();
              if (refreshed) {
                // إعادة الطلب الأصلي بالـ token الجديد
                final options = error.requestOptions;
                options.headers['Authorization'] = 'Bearer $_authToken';
                final response = await _dio.fetch(options);
                handler.resolve(response);
                return;
              }
            } catch (e) {
              if (kDebugMode) print('Token refresh failed: $e');
            }
          }

          handler.next(error);
        },
      ),
    );
  }

  void setAuthToken(String? token) {
    _authToken = token;
  }

  void setRefreshToken(String? token) {
    _refreshToken = token;
  }

  String? get authToken => _authToken;

  Future<bool> _refreshTokens() async {
    try {
      final response = await _dio.post('/auth/refresh', data: {
        'refreshToken': _refreshToken,
      });
      if (response.statusCode == 200) {
        _authToken = response.data['data']['accessToken'];
        _refreshToken = response.data['data']['refreshToken'];
        return true;
      }
    } catch (_) {}
    return false;
  }

  Future<Response<T>> get<T>(
    String path, {
    Map<String, dynamic>? queryParameters,
  }) async {
    return _dio.get<T>(path, queryParameters: queryParameters);
  }

  Future<Response<T>> post<T>(
    String path, {
    dynamic data,
    Map<String, dynamic>? queryParameters,
  }) async {
    return _dio.post<T>(path, data: data, queryParameters: queryParameters);
  }

  Future<Response<T>> put<T>(
    String path, {
    dynamic data,
  }) async {
    return _dio.put<T>(path, data: data);
  }

  Future<Response<T>> patch<T>(
    String path, {
    dynamic data,
  }) async {
    return _dio.patch<T>(path, data: data);
  }

  Future<Response<T>> delete<T>(String path) async {
    return _dio.delete<T>(path);
  }

  // رفع ملفات (FormData)
  Future<Response<T>> upload<T>(
    String path, {
    required FormData formData,
  }) async {
    return _dio.post<T>(path, data: formData);
  }
}

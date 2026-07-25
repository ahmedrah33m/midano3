import 'package:dio/dio.dart';
import '../models/models.dart' as models;
import 'api_client.dart';

/// Post/Feed Service
/// يتصل مع مسارات /api/feed و /api/articles في موقع ميدان
class PostService {
  final ApiClient _client = ApiClient();

  /// الحصول على الـ feed الرئيسي
  /// GET /api/feed
  Future<List<models.Post>> getFeed({
    int page = 1,
    int limit = 10,
    String? category,
  }) async {
    final response = await _client.get('/feed', queryParameters: {
      'page': page,
      'limit': limit,
      if (category != null) 'category': category,
    });

    final data = response.data['data'] ?? response.data;
    final List<dynamic> posts = data is List ? data : (data['posts'] ?? []);
    return posts.map((json) => models.Post.fromJson(json)).toList();
  }

  /// الحصول على مقال بالتفصيل
  /// GET /api/articles/{id}
  Future<models.Post> getPost(String id) async {
    final response = await _client.get('/articles/$id');
    final data = response.data['data'] ?? response.data;
    return models.Post.fromJson(data);
  }

  /// إنشاء مقال/منشور جديد
  /// POST /api/articles
  Future<models.Post> createPost({
    required String title,
    required String content,
    String? summary,
    String? imageUrl,
    List<String>? tags,
    String category = 'NEWS',
    String status = 'PUBLISHED',
  }) async {
    final response = await _client.post('/articles', data: {
      'title': title,
      'content': content,
      'summary': summary,
      'imageUrl': imageUrl,
      'tags': tags,
      'category': category,
      'status': status,
    });
    final data = response.data['data'] ?? response.data;
    return models.Post.fromJson(data);
  }

  /// إعجاب / إلغاء إعجاب
  /// POST /api/likes
  Future<bool> toggleLike(String postId) async {
    final response = await _client.post('/likes', data: {
      'type': 'LIKE',
      'targetType': 'ARTICLE',
      'targetId': postId,
    });
    final data = response.data['data'] ?? response.data;
    return data['liked'] ?? false;
  }

  /// حفظ / إلغاء حفظ
  /// POST /api/bookmarks
  Future<bool> toggleSave(String postId) async {
    final response = await _client.post('/bookmarks', data: {
      'articleId': postId,
    });
    final data = response.data['data'] ?? response.data;
    return data['bookmarked'] ?? false;
  }

  /// الحصول على التعليقات
  /// GET /api/comments?articleId={id}
  Future<List<models.Comment>> getComments(String postId) async {
    final response = await _client.get('/comments', queryParameters: {
      'articleId': postId,
    });
    final data = response.data['data'] ?? response.data;
    final List<dynamic> comments = data is List ? data : (data['comments'] ?? []);
    return comments.map((json) => models.Comment.fromJson(json)).toList();
  }

  /// إضافة تعليق
  /// POST /api/comments
  Future<models.Comment> addComment(String postId, String content) async {
    final response = await _client.post('/comments', data: {
      'articleId': postId,
      'content': content,
    });
    final data = response.data['data'] ?? response.data;
    return models.Comment.fromJson(data);
  }
}

/// Job Service
/// يتصل مع مسارات /api/jobs في موقع ميدان
class JobService {
  final ApiClient _client = ApiClient();

  /// الحصول على قائمة الوظائف
  /// GET /api/jobs
  Future<List<models.Job>> getJobs({
    int page = 1,
    int limit = 20,
    String? type,
    String? location,
  }) async {
    final response = await _client.get('/jobs', queryParameters: {
      'page': page,
      'limit': limit,
      if (type != null) 'type': type,
      if (location != null) 'location': location,
    });

    final data = response.data['data'] ?? response.data;
    final List<dynamic> jobs = data is List ? data : (data['jobs'] ?? []);
    return jobs.map((json) => models.Job.fromJson(json)).toList();
  }

  /// تفاصيل وظيفة
  /// GET /api/jobs/{id}
  Future<models.Job> getJob(String id) async {
    final response = await _client.get('/jobs/$id');
    final data = response.data['data'] ?? response.data;
    return models.Job.fromJson(data);
  }

  /// التقديم على وظيفة
  /// POST /api/jobs/{id}/apply
  Future<void> applyToJob(String jobId, {
    String? coverLetter,
    String? resumeUrl,
  }) async {
    await _client.post('/jobs/$jobId/apply', data: {
      'coverLetter': coverLetter,
      'resumeUrl': resumeUrl,
    });
  }

  /// طلباتي (للمرشح)
  /// GET /api/jobs/candidate/applied
  Future<List<models.Job>> getMyApplications() async {
    final response = await _client.get('/jobs/candidate/applied');
    final data = response.data['data'] ?? response.data;
    final List<dynamic> jobs = data is List ? data : (data['applications'] ?? []);
    return jobs.map((json) => models.Job.fromJson(json)).toList();
  }
}

/// Economic Data Service
/// يتصل مع مسارات /api/economy في موقع ميدان
class EconomicService {
  final ApiClient _client = ApiClient();

  /// لوحة المؤشرات الاقتصادية
  /// GET /api/economy/indicators
  Future<Map<String, dynamic>> getDashboard() async {
    final response = await _client.get('/economy/indicators');
    return response.data['data'] ?? response.data;
  }

  /// التقويم الاقتصادي
  /// GET /api/economy/calendar
  Future<List<Map<String, dynamic>>> getCalendar() async {
    final response = await _client.get('/economy/calendar');
    final data = response.data['data'] ?? response.data;
    final List<dynamic> events = data is List ? data : (data['events'] ?? []);
    return events.cast<Map<String, dynamic>>();
  }

  /// محول العملات
  /// GET /api/economy/converter?from=USD&to=IQD&amount=100
  Future<Map<String, dynamic>> convertCurrency({
    required String from,
    required String to,
    required double amount,
  }) async {
    final response = await _client.get('/economy/converter', queryParameters: {
      'from': from,
      'to': to,
      'amount': amount,
    });
    return response.data['data'] ?? response.data;
  }

  /// أسعار السوق
  /// GET /api/economy/market
  Future<Map<String, dynamic>> getMarket() async {
    final response = await _client.get('/economy/market');
    return response.data['data'] ?? response.data;
  }
}

/// Expert Service
/// يتصل مع مسارات /api/experts و /api/consultations
class ExpertService {
  final ApiClient _client = ApiClient();

  /// قائمة الخبراء
  /// GET /api/experts
  Future<List<Map<String, dynamic>>> getExperts({
    String? specialty,
    int page = 1,
  }) async {
    final response = await _client.get('/experts', queryParameters: {
      if (specialty != null) 'specialty': specialty,
      'page': page,
    });
    final data = response.data['data'] ?? response.data;
    final List<dynamic> experts = data is List ? data : (data['experts'] ?? []);
    return experts.cast<Map<String, dynamic>>();
  }

  /// حجز استشارة
  /// POST /api/consultations
  Future<Map<String, dynamic>> bookConsultation({
    required String expertId,
    required String type,
    required DateTime scheduledAt,
    int durationMin = 60,
    String? topic,
  }) async {
    final response = await _client.post('/consultations', data: {
      'expertId': expertId,
      'type': type,
      'scheduledAt': scheduledAt.toIso8601String(),
      'durationMin': durationMin,
      'topic': topic,
    });
    return response.data['data'] ?? response.data;
  }

  /// استشاراتي
  /// GET /api/consultations
  Future<List<Map<String, dynamic>>> getMyConsultations() async {
    final response = await _client.get('/consultations');
    final data = response.data['data'] ?? response.data;
    final List<dynamic> consultations = data is List ? data : (data['consultations'] ?? []);
    return consultations.cast<Map<String, dynamic>>();
  }
}

/// Notification Service
/// يتصل مع مسارات /api/notifications
class NotificationService {
  final ApiClient _client = ApiClient();

  /// الحصول على الإشعارات
  /// GET /api/notifications
  Future<List<models.Notification>> getNotifications({bool unreadOnly = false}) async {
    final response = await _client.get('/notifications', queryParameters: {
      if (unreadOnly) 'unread': 'true',
    });
    final data = response.data['data'] ?? response.data;
    final List<dynamic> notifications = data is List ? data : (data['notifications'] ?? []);
    return notifications.map((json) => models.Notification.fromJson(json)).toList();
  }

  /// عدد الإشعارات غير المقروءة
  /// GET /api/notifications/unread-count
  Future<int> getUnreadCount() async {
    final response = await _client.get('/notifications/unread-count');
    final data = response.data['data'] ?? response.data;
    return data['count'] ?? 0;
  }

  /// تعليم الكل كمقروء
  /// PATCH /api/notifications/read-all
  Future<void> markAllRead() async {
    await _client.patch('/notifications/read-all');
  }
}

/// Wallet Service
/// يتصل مع مسارات /api/wallet
class WalletService {
  final ApiClient _client = ApiClient();

  /// الحصول على المحفظة
  /// GET /api/wallet
  Future<Map<String, dynamic>> getWallet() async {
    final response = await _client.get('/wallet');
    return response.data['data'] ?? response.data;
  }

  /// إيداع
  /// POST /api/wallet/deposit
  Future<Map<String, dynamic>> deposit(double amount) async {
    final response = await _client.post('/wallet/deposit', data: {
      'amount': amount,
    });
    return response.data['data'] ?? response.data;
  }

  /// سحب
  /// POST /api/wallet/withdraw
  Future<Map<String, dynamic>> withdraw(double amount) async {
    final response = await _client.post('/wallet/withdraw', data: {
      'amount': amount,
    });
    return response.data['data'] ?? response.data;
  }

  /// المعاملات
  /// GET /api/wallet/transactions
  Future<List<Map<String, dynamic>>> getTransactions() async {
    final response = await _client.get('/wallet/transactions');
    final data = response.data['data'] ?? response.data;
    final List<dynamic> transactions = data is List ? data : (data['transactions'] ?? []);
    return transactions.cast<Map<String, dynamic>>();
  }
}

/// User Service
/// يتصل مع مسارات /api/users
class UserService {
  final ApiClient _client = ApiClient();

  /// الملف الشخصي
  /// GET /api/users/me
  Future<models.User> getProfile() async {
    final response = await _client.get('/users/me');
    final data = response.data['data'] ?? response.data;
    return models.User.fromJson(data);
  }

  /// تحديث الملف
  /// PATCH /api/users/me
  Future<models.User> updateProfile(Map<String, dynamic> data) async {
    final response = await _client.patch('/users/me', data: data);
    final responseData = response.data['data'] ?? response.data;
    return models.User.fromJson(responseData);
  }

  /// مستخدم بالـ ID
  /// GET /api/users/{id}
  Future<models.User> getUser(String id) async {
    final response = await _client.get('/users/$id');
    final data = response.data['data'] ?? response.data;
    return models.User.fromJson(data);
  }

  /// متابعة / إلغاء متابعة
  /// POST /api/users/{id}/follow
  Future<bool> toggleFollow(String userId) async {
    final response = await _client.post('/users/$userId/follow');
    final data = response.data['data'] ?? response.data;
    return data['following'] ?? false;
  }
}

/// Upload Service
/// يتصل مع مسارات /api/uploads
class UploadService {
  final ApiClient _client = ApiClient();

  /// رفع صورة
  /// POST /api/uploads
  Future<String> uploadImage(String filePath) async {
    final formData = FormData.fromMap({
      'file': await MultipartFile.fromFile(filePath),
    });
    final response = await _client.upload('/uploads', formData: formData);
    final data = response.data['data'] ?? response.data;
    return data['url'] as String;
  }
}

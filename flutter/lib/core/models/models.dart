// Midan Data Models
// Generated-equivalent models for the Midan platform

class User {
  final String id;
  final String email;
  final String firstName;
  final String lastName;
  final String fullName;
  final String? avatarUrl;
  final String? coverUrl;
  final String? bio;
  final String? title;
  final String? company;
  final String? location;
  final String? city;
  final String? website;
  final String role;
  final String status;
  final bool verified;
  final String language;
  final String theme;
  final int followerCount;
  final int followingCount;
  final int postCount;
  final int profileViewCount;
  final double walletBalance;
  final DateTime createdAt;
  final List<String>? skills;
  final bool? isFollowing;

  User({
    required this.id,
    required this.email,
    required this.firstName,
    required this.lastName,
    required this.fullName,
    this.avatarUrl,
    this.coverUrl,
    this.bio,
    this.title,
    this.company,
    this.location,
    this.city,
    this.website,
    required this.role,
    required this.status,
    required this.verified,
    required this.language,
    required this.theme,
    required this.followerCount,
    required this.followingCount,
    required this.postCount,
    required this.profileViewCount,
    required this.walletBalance,
    required this.createdAt,
    this.skills,
    this.isFollowing,
  });

  factory User.fromJson(Map<String, dynamic> json) {
    return User(
      id: json['id'] ?? '',
      email: json['email'] ?? '',
      firstName: json['firstName'] ?? '',
      lastName: json['lastName'] ?? '',
      fullName: json['fullName'] ?? '${json['firstName']} ${json['lastName']}',
      avatarUrl: json['avatarUrl'],
      coverUrl: json['coverUrl'],
      bio: json['bio'],
      title: json['title'],
      company: json['company'],
      location: json['location'],
      city: json['city'],
      website: json['website'],
      role: json['role'] ?? 'USER',
      status: json['status'] ?? 'ACTIVE',
      verified: json['verified'] ?? false,
      language: json['language'] ?? 'en',
      theme: json['theme'] ?? 'system',
      followerCount: json['followerCount'] ?? 0,
      followingCount: json['followingCount'] ?? 0,
      postCount: json['postCount'] ?? 0,
      profileViewCount: json['profileViewCount'] ?? 0,
      walletBalance: (json['walletBalance'] ?? 0).toDouble(),
      createdAt: DateTime.parse(json['createdAt']),
      skills: json['skills'] != null ? List<String>.from(json['skills']) : null,
      isFollowing: json['isFollowing'],
    );
  }

  Map<String, dynamic> toJson() => {
    'id': id,
    'email': email,
    'firstName': firstName,
    'lastName': lastName,
    'fullName': fullName,
    'avatarUrl': avatarUrl,
    'coverUrl': coverUrl,
    'bio': bio,
    'title': title,
    'company': company,
    'location': location,
    'city': city,
    'website': website,
    'role': role,
    'status': status,
    'verified': verified,
    'language': language,
    'theme': theme,
    'followerCount': followerCount,
    'followingCount': followingCount,
    'postCount': postCount,
    'profileViewCount': profileViewCount,
    'walletBalance': walletBalance,
    'createdAt': createdAt.toIso8601String(),
    'skills': skills,
    'isFollowing': isFollowing,
  };
}

class Post {
  final String id;
  final String type;
  final String? category;
  final String title;
  final String? summary;
  final String? content;
  final String? imageUrl;
  final String? videoUrl;
  final List<String> tags;
  final User? author;
  final int likeCount;
  final int commentCount;
  final int shareCount;
  final int viewCount;
  final bool isFeatured;
  final bool isBreaking;
  final bool liked;
  final bool saved;
  final DateTime publishedAt;
  final String timeAgo;

  Post({
    required this.id,
    required this.type,
    this.category,
    required this.title,
    this.summary,
    this.content,
    this.imageUrl,
    this.videoUrl,
    required this.tags,
    this.author,
    required this.likeCount,
    required this.commentCount,
    required this.shareCount,
    required this.viewCount,
    required this.isFeatured,
    required this.isBreaking,
    required this.liked,
    required this.saved,
    required this.publishedAt,
    required this.timeAgo,
  });

  factory Post.fromJson(Map<String, dynamic> json) {
    return Post(
      id: json['id'] ?? '',
      type: json['type'] ?? 'ARTICLE',
      category: json['category'],
      title: json['title'] ?? '',
      summary: json['summary'],
      content: json['content'],
      imageUrl: json['imageUrl'],
      videoUrl: json['videoUrl'],
      tags: json['tags'] != null ? List<String>.from(json['tags']) : [],
      author: json['author'] != null ? User.fromJson(json['author']) : null,
      likeCount: json['likeCount'] ?? 0,
      commentCount: json['commentCount'] ?? 0,
      shareCount: json['shareCount'] ?? 0,
      viewCount: json['viewCount'] ?? 0,
      isFeatured: json['isFeatured'] ?? false,
      isBreaking: json['isBreaking'] ?? false,
      liked: json['liked'] ?? false,
      saved: json['saved'] ?? false,
      publishedAt: DateTime.parse(json['publishedAt']),
      timeAgo: json['timeAgo'] ?? '',
    );
  }
}

class Job {
  final String id;
  final String title;
  final String description;
  final List<String> requirements;
  final List<String> skills;
  final double? salaryMin;
  final double? salaryMax;
  final String? salary;
  final String currency;
  final String location;
  final bool isRemote;
  final String type;
  final int experienceYears;
  final String status;
  final int applicantCount;
  final DateTime createdAt;
  final String timeAgo;
  final Map<String, dynamic>? company;

  Job({
    required this.id,
    required this.title,
    required this.description,
    required this.requirements,
    required this.skills,
    this.salaryMin,
    this.salaryMax,
    this.salary,
    required this.currency,
    required this.location,
    required this.isRemote,
    required this.type,
    required this.experienceYears,
    required this.status,
    required this.applicantCount,
    required this.createdAt,
    required this.timeAgo,
    this.company,
  });

  factory Job.fromJson(Map<String, dynamic> json) {
    return Job(
      id: json['id'] ?? '',
      title: json['title'] ?? '',
      description: json['description'] ?? '',
      requirements: json['requirements'] != null
          ? List<String>.from(json['requirements'])
          : [],
      skills: json['skills'] != null ? List<String>.from(json['skills']) : [],
      salaryMin: json['salaryMin']?.toDouble(),
      salaryMax: json['salaryMax']?.toDouble(),
      salary: json['salary'],
      currency: json['currency'] ?? 'USD',
      location: json['location'] ?? '',
      isRemote: json['isRemote'] ?? false,
      type: json['type'] ?? 'FULL_TIME',
      experienceYears: json['experienceYears'] ?? 0,
      status: json['status'] ?? 'OPEN',
      applicantCount: json['applicantCount'] ?? 0,
      createdAt: DateTime.parse(json['createdAt']),
      timeAgo: json['timeAgo'] ?? '',
      company: json['company'],
    );
  }
}

class Comment {
  final String id;
  final String content;
  final User author;
  final int likeCount;
  final DateTime createdAt;

  Comment({
    required this.id,
    required this.content,
    required this.author,
    required this.likeCount,
    required this.createdAt,
  });

  factory Comment.fromJson(Map<String, dynamic> json) {
    return Comment(
      id: json['id'] ?? '',
      content: json['content'] ?? '',
      author: User.fromJson(json['author']),
      likeCount: json['likeCount'] ?? 0,
      createdAt: DateTime.parse(json['createdAt']),
    );
  }
}

class Currency {
  final String pair;
  final String base;
  final String quote;
  final double value;
  final double change24h;
  final bool positive;
  final String changePercent;
  final List<double> sparkline;

  Currency({
    required this.pair,
    required this.base,
    required this.quote,
    required this.value,
    required this.change24h,
    required this.positive,
    required this.changePercent,
    required this.sparkline,
  });

  factory Currency.fromJson(Map<String, dynamic> json) {
    return Currency(
      pair: json['pair'] ?? '',
      base: json['base'] ?? '',
      quote: json['quote'] ?? '',
      value: (json['value'] ?? json['rate'] ?? 0).toDouble(),
      change24h: (json['change24h'] ?? 0).toDouble(),
      positive: json['positive'] ?? true,
      changePercent: json['changePercent'] ?? '',
      sparkline: json['sparkline'] != null
          ? List<double>.from(json['sparkline'].map((x) => (x as num).toDouble()))
          : [],
    );
  }
}

class Notification {
  final String id;
  final String type;
  final String title;
  final String body;
  final bool isRead;
  final DateTime createdAt;

  Notification({
    required this.id,
    required this.type,
    required this.title,
    required this.body,
    required this.isRead,
    required this.createdAt,
  });

  factory Notification.fromJson(Map<String, dynamic> json) {
    return Notification(
      id: json['id'] ?? '',
      type: json['type'] ?? 'SYSTEM',
      title: json['title'] ?? '',
      body: json['body'] ?? '',
      isRead: json['isRead'] ?? false,
      createdAt: DateTime.parse(json['createdAt']),
    );
  }
}

/// API Response wrapper
class ApiResponse<T> {
  final bool success;
  final T? data;
  final String? error;
  final Map<String, dynamic>? meta;

  ApiResponse({
    required this.success,
    this.data,
    this.error,
    this.meta,
  });

  factory ApiResponse.fromJson(
    Map<String, dynamic> json,
    T Function(dynamic) fromJsonT,
  ) {
    return ApiResponse(
      success: json['success'] ?? false,
      data: json['data'] != null ? fromJsonT(json['data']) : null,
      error: json['error']?['message'],
      meta: json['meta'] != null ? Map<String, dynamic>.from(json['meta']) : null,
    );
  }
}

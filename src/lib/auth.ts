import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import * as crypto from "crypto";

// Simple JWT-like token implementation (in production, use jsonwebtoken)
const SECRET_KEY = "midan-secret-key-2026-change-in-production";

export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
}

// Hash password using SHA-256 (in production, use bcrypt)
export function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password + SECRET_KEY).digest("hex");
}

export function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}

// Simple token encode/decode (in production, use proper JWT)
export function createToken(user: AuthUser): string {
  const payload = {
    ...user,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
  };
  return Buffer.from(JSON.stringify(payload)).toString("base64");
}

export function verifyToken(token: string): AuthUser | null {
  try {
    const decoded = JSON.parse(Buffer.from(token, "base64").toString());
    if (decoded.exp && Date.now() > decoded.exp) return null;
    return decoded as AuthUser;
  } catch {
    return null;
  }
}

export function getTokenFromRequest(request: NextRequest): string | null {
  const authHeader = request.headers.get("authorization");
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.substring(7);
  }
  return null;
}

export async function getAuthUser(request: NextRequest): Promise<AuthUser | null> {
  const token = getTokenFromRequest(request);
  if (!token) return null;
  return verifyToken(token);
}

export function requireAuth(request: NextRequest): { user: AuthUser } | { error: NextResponse } {
  const user = syncGetAuthUser(request);
  if (!user) {
    return {
      error: NextResponse.json(
        { success: false, error: { code: "UNAUTHORIZED", message: "Authentication required" } },
        { status: 401 }
      ),
    };
  }
  return { user };
}

// Synchronous version for route handlers
function syncGetAuthUser(request: NextRequest): AuthUser | null {
  const token = getTokenFromRequest(request);
  if (!token) return null;
  return verifyToken(token);
}

// Standard success response
export function successResponse(data: any, meta?: any) {
  return NextResponse.json({
    success: true,
    data,
    ...(meta ? { meta } : {}),
  });
}

// Standard error response
export function errorResponse(code: string, message: string, status: number = 400, details?: any) {
  return NextResponse.json(
    {
      success: false,
      error: { code, message, ...(details ? { details } : {}) },
    },
    { status }
  );
}

// Format user for response
export function formatUser(user: any) {
  return {
    id: user.id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    fullName: `${user.firstName} ${user.lastName}`,
    avatarUrl: user.avatarUrl,
    coverUrl: user.coverUrl,
    bio: user.bio,
    title: user.title,
    company: user.company,
    location: user.location,
    city: user.city,
    website: user.website,
    role: user.role,
    status: user.status,
    verified: user.verified,
    language: user.language,
    theme: user.theme,
    followerCount: user.followerCount,
    followingCount: user.followingCount,
    postCount: user.postCount,
    profileViewCount: user.profileViewCount,
    walletBalance: user.walletBalance,
    createdAt: user.createdAt,
  };
}

// Format post for response
export function formatPost(post: any, currentUserId?: string) {
  return {
    id: post.id,
    type: post.type,
    category: post.category,
    title: post.title,
    summary: post.summary,
    content: post.content,
    imageUrl: post.imageUrl,
    videoUrl: post.videoUrl,
    tags: post.tags ? JSON.parse(post.tags) : [],
    author: post.author ? formatUser(post.author) : null,
    likeCount: post.likeCount,
    commentCount: post.commentCount,
    shareCount: post.shareCount,
    viewCount: post.viewCount,
    saveCount: post.saveCount,
    isFeatured: post.isFeatured,
    isBreaking: post.isBreaking,
    liked: post.likes?.some((l: any) => l.userId === currentUserId) || false,
    saved: post.saves?.some((s: any) => s.userId === currentUserId) || false,
    publishedAt: post.publishedAt,
    timeAgo: getTimeAgo(post.publishedAt),
  };
}

// Format job for response
export function formatJob(job: any) {
  return {
    id: job.id,
    title: job.title,
    description: job.description,
    requirements: job.requirements ? JSON.parse(job.requirements) : [],
    skills: job.skills ? JSON.parse(job.skills) : [],
    salaryMin: job.salaryMin,
    salaryMax: job.salaryMax,
    salary: job.salaryMin && job.salaryMax ? `$${job.salaryMin} - $${job.salaryMax}` : null,
    currency: job.currency,
    location: job.location,
    isRemote: job.isRemote,
    type: job.type,
    experienceYears: job.experienceYears,
    status: job.status,
    applicantCount: job.applicantCount,
    deadline: job.deadline,
    company: job.post?.author ? {
      id: job.post.author.id,
      name: job.post.author.company || job.post.author.firstName,
      logoUrl: job.post.author.avatarUrl,
    } : null,
    createdAt: job.createdAt,
    timeAgo: getTimeAgo(job.createdAt),
  };
}

// Time ago formatter
export function getTimeAgo(date: Date | string): string {
  const now = new Date();
  const past = new Date(date);
  const diffMs = now.getTime() - past.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);

  if (diffMin < 1) return "just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHr < 24) return `${diffHr}h ago`;
  if (diffDay < 7) return `${diffDay}d ago`;
  return past.toLocaleDateString();
}

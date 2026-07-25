import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { getAuthUser, formatUser, successResponse, errorResponse } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const authUser = await getAuthUser(request);
    if (!authUser) {
      return errorResponse("UNAUTHORIZED", "Authentication required", 401);
    }

    const user = await db.user.findUnique({
      where: { id: authUser.id },
      include: {
        skills: true,
        posts: {
          where: { visibility: "PUBLIC" },
          orderBy: { publishedAt: "desc" },
          take: 5,
        },
        followers: { take: 5, include: { follower: true } },
        following: { take: 5, include: { following: true } },
      },
    });

    if (!user) {
      return errorResponse("NOT_FOUND", "User not found", 404);
    }

    return successResponse({
      ...formatUser(user),
      skills: user.skills.map(s => s.name),
      recentPosts: user.posts.map(p => ({
        id: p.id,
        title: p.title,
        type: p.type,
        likeCount: p.likeCount,
        commentCount: p.commentCount,
        viewCount: p.viewCount,
        publishedAt: p.publishedAt,
      })),
    }, null);
  } catch (error: any) {
    console.error("Get profile error:", error);
    return errorResponse("INTERNAL_ERROR", error.message, 500);
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const authUser = await getAuthUser(request);
    if (!authUser) {
      return errorResponse("UNAUTHORIZED", "Authentication required", 401);
    }

    const body = await request.json();
    const allowedFields = [
      "firstName", "lastName", "bio", "title", "company",
      "location", "city", "website", "avatarUrl", "coverUrl",
      "language", "theme"
    ];

    const updateData: any = {};
    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        updateData[field] = body[field];
      }
    }

    const user = await db.user.update({
      where: { id: authUser.id },
      data: updateData,
      include: { skills: true },
    });

    // Update skills if provided
    if (body.skills && Array.isArray(body.skills)) {
      await db.skill.deleteMany({ where: { userId: authUser.id } });
      await db.skill.createMany({
        data: body.skills.map((name: string) => ({ userId: authUser.id, name })),
      });
    }

    const updatedUser = await db.user.findUnique({
      where: { id: authUser.id },
      include: { skills: true },
    });

    return successResponse(formatUser({ ...updatedUser, skills: updatedUser?.skills.map(s => s.name) || [] }), null);
  } catch (error: any) {
    console.error("Update profile error:", error);
    return errorResponse("INTERNAL_ERROR", error.message, 500);
  }
}

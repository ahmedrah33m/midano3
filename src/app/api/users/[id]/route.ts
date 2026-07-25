import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { getAuthUser, formatUser, successResponse, errorResponse } from "@/lib/auth";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const authUser = await getAuthUser(request);

    const user = await db.user.findUnique({
      where: { id },
      include: {
        skills: true,
        posts: {
          where: { visibility: "PUBLIC" },
          orderBy: { publishedAt: "desc" },
          take: 10,
        },
        _count: {
          select: {
            followers: true,
            following: true,
            posts: true,
          },
        },
      },
    });

    if (!user) {
      return errorResponse("NOT_FOUND", "User not found", 404);
    }

    // Increment profile view count
    await db.user.update({
      where: { id },
      data: { profileViewCount: { increment: 1 } },
    });

    const isFollowing = authUser
      ? await db.follow.findUnique({
          where: {
            followerId_followingId: {
              followerId: authUser.id,
              followingId: id,
            },
          },
        })
      : null;

    return successResponse({
      ...formatUser(user),
      skills: user.skills.map(s => s.name),
      isFollowing: !!isFollowing,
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
    console.error("Get user error:", error);
    return errorResponse("INTERNAL_ERROR", error.message, 500);
  }
}

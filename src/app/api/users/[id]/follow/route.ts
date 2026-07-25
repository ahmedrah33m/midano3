import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { getAuthUser, successResponse, errorResponse } from "@/lib/auth";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const authUser = await getAuthUser(request);
    if (!authUser) {
      return errorResponse("UNAUTHORIZED", "Authentication required", 401);
    }

    if (authUser.id === id) {
      return errorResponse("VALIDATION_ERROR", "Cannot follow yourself", 400);
    }

    const existing = await db.follow.findUnique({
      where: {
        followerId_followingId: {
          followerId: authUser.id,
          followingId: id,
        },
      },
    });

    if (existing) {
      // Unfollow
      await db.follow.delete({
        where: { id: existing.id },
      });
      await db.user.update({
        where: { id: authUser.id },
        data: { followingCount: { decrement: 1 } },
      });
      await db.user.update({
        where: { id },
        data: { followerCount: { decrement: 1 } },
      });
      return successResponse({ following: false }, null);
    } else {
      // Follow
      await db.follow.create({
        data: {
          followerId: authUser.id,
          followingId: id,
        },
      });
      await db.user.update({
        where: { id: authUser.id },
        data: { followingCount: { increment: 1 } },
      });
      await db.user.update({
        where: { id },
        data: { followerCount: { increment: 1 } },
      });

      // Create notification
      await db.notification.create({
        data: {
          userId: id,
          type: "FOLLOW",
          title: "New follower",
          body: `${authUser.firstName} ${authUser.lastName} started following you`,
          data: JSON.stringify({ followerId: authUser.id }),
        },
      });

      return successResponse({ following: true }, null);
    }
  } catch (error: any) {
    console.error("Follow error:", error);
    return errorResponse("INTERNAL_ERROR", error.message, 500);
  }
}

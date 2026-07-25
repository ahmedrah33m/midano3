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

    const existing = await db.like.findUnique({
      where: {
        postId_userId: {
          postId: id,
          userId: authUser.id,
        },
      },
    });

    if (existing) {
      // Unlike
      await db.like.delete({ where: { id: existing.id } });
      await db.post.update({
        where: { id },
        data: { likeCount: { decrement: 1 } },
      });
      return successResponse({ liked: false }, null);
    } else {
      // Like
      await db.like.create({
        data: { postId: id, userId: authUser.id },
      });
      await db.post.update({
        where: { id },
        data: { likeCount: { increment: 1 } },
      });

      // Create notification
      const post = await db.post.findUnique({
        where: { id },
        select: { authorId: true, title: true },
      });
      if (post && post.authorId !== authUser.id) {
        await db.notification.create({
          data: {
            userId: post.authorId,
            type: "LIKE",
            title: "New like",
            body: `${authUser.firstName} ${authUser.lastName} liked your post`,
            data: JSON.stringify({ postId: id, postTitle: post.title }),
          },
        });
      }

      return successResponse({ liked: true }, null);
    }
  } catch (error: any) {
    console.error("Like error:", error);
    return errorResponse("INTERNAL_ERROR", error.message, 500);
  }
}

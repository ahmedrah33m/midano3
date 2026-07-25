import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { getAuthUser, successResponse, errorResponse } from "@/lib/auth";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");

    const comments = await db.comment.findMany({
      where: { postId: id, parentId: null },
      include: {
        author: true,
      },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    });

    return successResponse(
      comments.map(c => ({
        id: c.id,
        content: c.content,
        author: {
          id: c.author.id,
          firstName: c.author.firstName,
          lastName: c.author.lastName,
          avatarUrl: c.author.avatarUrl,
          verified: c.author.verified,
        },
        likeCount: c.likeCount,
        createdAt: c.createdAt,
      })),
      { page, limit }
    );
  } catch (error: any) {
    console.error("Get comments error:", error);
    return errorResponse("INTERNAL_ERROR", error.message, 500);
  }
}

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

    const body = await request.json();
    const { content, parentId } = body;

    if (!content) {
      return errorResponse("VALIDATION_ERROR", "Content is required", 400);
    }

    const comment = await db.comment.create({
      data: {
        postId: id,
        authorId: authUser.id,
        content,
        parentId: parentId || null,
      },
      include: { author: true },
    });

    await db.post.update({
      where: { id },
      data: { commentCount: { increment: 1 } },
    });

    // Notification
    const post = await db.post.findUnique({
      where: { id },
      select: { authorId: true, title: true },
    });
    if (post && post.authorId !== authUser.id) {
      await db.notification.create({
        data: {
          userId: post.authorId,
          type: "COMMENT",
          title: "New comment",
          body: `${authUser.firstName} ${authUser.lastName} commented on your post`,
          data: JSON.stringify({ postId: id, commentId: comment.id }),
        },
      });
    }

    return successResponse({
      id: comment.id,
      content: comment.content,
      author: {
        id: comment.author.id,
        firstName: comment.author.firstName,
        lastName: comment.author.lastName,
        avatarUrl: comment.author.avatarUrl,
        verified: comment.author.verified,
      },
      likeCount: comment.likeCount,
      createdAt: comment.createdAt,
    }, null);
  } catch (error: any) {
    console.error("Create comment error:", error);
    return errorResponse("INTERNAL_ERROR", error.message, 500);
  }
}

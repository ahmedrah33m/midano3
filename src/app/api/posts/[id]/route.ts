import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { getAuthUser, formatPost, successResponse, errorResponse } from "@/lib/auth";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const authUser = await getAuthUser(request);

    const post = await db.post.findUnique({
      where: { id },
      include: {
        author: true,
        comments: {
          include: { author: true },
          orderBy: { createdAt: "desc" },
          take: 20,
        },
        likes: authUser ? { where: { userId: authUser.id } } : false,
        saves: authUser ? { where: { userId: authUser.id } } : false,
      },
    });

    if (!post) {
      return errorResponse("NOT_FOUND", "Post not found", 404);
    }

    // Increment view count
    await db.post.update({
      where: { id },
      data: { viewCount: { increment: 1 } },
    });

    return successResponse({
      ...formatPost(post, authUser?.id),
      content: post.content,
      comments: post.comments.map(c => ({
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
        timeAgo: getTimeAgo(c.createdAt),
      })),
    }, null);
  } catch (error: any) {
    console.error("Get post error:", error);
    return errorResponse("INTERNAL_ERROR", error.message, 500);
  }
}

function getTimeAgo(date: Date | string): string {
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

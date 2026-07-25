import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { getAuthUser, formatPost, successResponse, errorResponse } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const category = searchParams.get("category") || "all";
    const type = searchParams.get("type");

    const authUser = await getAuthUser(request);

    const where: any = {
      visibility: "PUBLIC",
    };

    if (category !== "all") {
      where.category = category;
    }

    if (type) {
      where.type = type;
    }

    const [posts, total] = await Promise.all([
      db.post.findMany({
        where,
        include: {
          author: true,
          likes: authUser ? { where: { userId: authUser.id } } : false,
          saves: authUser ? { where: { userId: authUser.id } } : false,
        },
        orderBy: { publishedAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      db.post.count({ where }),
    ]);

    return successResponse(
      posts.map(p => formatPost(p, authUser?.id)),
      {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasMore: page * limit < total,
      }
    );
  } catch (error: any) {
    console.error("Feed error:", error);
    return errorResponse("INTERNAL_ERROR", error.message, 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const authUser = await getAuthUser(request);
    if (!authUser) {
      return errorResponse("UNAUTHORIZED", "Authentication required", 401);
    }

    const body = await request.json();
    const { type, category, title, summary, content, imageUrl, videoUrl, tags, visibility } = body;

    if (!title) {
      return errorResponse("VALIDATION_ERROR", "Title is required", 400);
    }

    const post = await db.post.create({
      data: {
        authorId: authUser.id,
        type: type || "ARTICLE",
        category: category || null,
        title,
        summary: summary || null,
        content: content || null,
        imageUrl: imageUrl || null,
        videoUrl: videoUrl || null,
        tags: JSON.stringify(tags || []),
        visibility: visibility || "PUBLIC",
      },
      include: {
        author: true,
      },
    });

    // Increment user post count
    await db.user.update({
      where: { id: authUser.id },
      data: { postCount: { increment: 1 } },
    });

    return successResponse(formatPost(post, authUser.id), null);
  } catch (error: any) {
    console.error("Create post error:", error);
    return errorResponse("INTERNAL_ERROR", error.message, 500);
  }
}

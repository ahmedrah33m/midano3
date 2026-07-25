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

    const existing = await db.save.findUnique({
      where: {
        postId_userId: {
          postId: id,
          userId: authUser.id,
        },
      },
    });

    if (existing) {
      await db.save.delete({ where: { id: existing.id } });
      await db.post.update({
        where: { id },
        data: { saveCount: { decrement: 1 } },
      });
      return successResponse({ saved: false }, null);
    } else {
      await db.save.create({
        data: { postId: id, userId: authUser.id },
      });
      await db.post.update({
        where: { id },
        data: { saveCount: { increment: 1 } },
      });
      return successResponse({ saved: true }, null);
    }
  } catch (error: any) {
    console.error("Save error:", error);
    return errorResponse("INTERNAL_ERROR", error.message, 500);
  }
}

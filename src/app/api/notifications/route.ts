import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { getAuthUser, successResponse, errorResponse } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const authUser = await getAuthUser(request);
    if (!authUser) {
      return errorResponse("UNAUTHORIZED", "Authentication required", 401);
    }

    const { searchParams } = new URL(request.url);
    const unreadOnly = searchParams.get("unread") === "true";

    const where: any = { userId: authUser.id };
    if (unreadOnly) where.isRead = false;

    const notifications = await db.notification.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: 50,
    });

    const unreadCount = await db.notification.count({
      where: { userId: authUser.id, isRead: false },
    });

    return successResponse(notifications, { unreadCount });
  } catch (error: any) {
    return errorResponse("INTERNAL_ERROR", error.message, 500);
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const authUser = await getAuthUser(request);
    if (!authUser) {
      return errorResponse("UNAUTHORIZED", "Authentication required", 401);
    }

    await db.notification.updateMany({
      where: { userId: authUser.id, isRead: false },
      data: { isRead: true },
    });

    return successResponse({ message: "All notifications marked as read" }, null);
  } catch (error: any) {
    return errorResponse("INTERNAL_ERROR", error.message, 500);
  }
}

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
      },
    });

    if (!user) {
      return errorResponse("NOT_FOUND", "User not found", 404);
    }

    return successResponse(formatUser({ ...user, skills: user.skills.map(s => s.name) }), null);
  } catch (error: any) {
    console.error("Get me error:", error);
    return errorResponse("INTERNAL_ERROR", error.message, 500);
  }
}

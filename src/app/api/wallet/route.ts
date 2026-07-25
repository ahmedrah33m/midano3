import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { getAuthUser, successResponse, errorResponse } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const authUser = await getAuthUser(request);
    if (!authUser) {
      return errorResponse("UNAUTHORIZED", "Authentication required", 401);
    }

    const transactions = await db.transaction.findMany({
      where: { userId: authUser.id },
      orderBy: { createdAt: "desc" },
      take: 20,
    });

    return successResponse({
      balance: authUser ? (await db.user.findUnique({ where: { id: authUser.id } }))?.walletBalance || 0 : 0,
      transactions,
    }, null);
  } catch (error: any) {
    return errorResponse("INTERNAL_ERROR", error.message, 500);
  }
}

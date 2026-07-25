import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { successResponse, errorResponse } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const events = await db.economicEvent.findMany({
      where: {
        eventDate: { gte: new Date() },
      },
      orderBy: { eventDate: "asc" },
      take: 20,
    });
    return successResponse(events, null);
  } catch (error: any) {
    return errorResponse("INTERNAL_ERROR", error.message, 500);
  }
}

import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { successResponse, errorResponse } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const events = await db.event.findMany({
      where: { startDate: { gte: new Date() } },
      orderBy: { startDate: "asc" },
    });
    return successResponse(events, null);
  } catch (error: any) {
    return errorResponse("INTERNAL_ERROR", error.message, 500);
  }
}

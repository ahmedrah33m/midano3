import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { successResponse, errorResponse } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const currencies = await db.currency.findMany({
      orderBy: { pair: "asc" },
    });
    return successResponse(currencies, null);
  } catch (error: any) {
    return errorResponse("INTERNAL_ERROR", error.message, 500);
  }
}

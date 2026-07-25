import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { formatJob, successResponse, errorResponse } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const type = searchParams.get("type");
    const location = searchParams.get("location");

    const where: any = { status: "OPEN" };
    if (type) where.type = type;
    if (location) where.location = { contains: location };

    const [jobs, total] = await Promise.all([
      db.job.findMany({
        where,
        include: {
          post: { include: { author: true } },
        },
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      db.job.count({ where }),
    ]);

    return successResponse(
      jobs.map(formatJob),
      { page, limit, total, totalPages: Math.ceil(total / limit) }
    );
  } catch (error: any) {
    console.error("Jobs error:", error);
    return errorResponse("INTERNAL_ERROR", error.message, 500);
  }
}

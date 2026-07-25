import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { formatJob, successResponse, errorResponse } from "@/lib/auth";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const job = await db.job.findUnique({
      where: { id },
      include: {
        post: { include: { author: true } },
        applications: true,
      },
    });

    if (!job) {
      return errorResponse("NOT_FOUND", "Job not found", 404);
    }

    return successResponse(formatJob(job), null);
  } catch (error: any) {
    console.error("Job detail error:", error);
    return errorResponse("INTERNAL_ERROR", error.message, 500);
  }
}

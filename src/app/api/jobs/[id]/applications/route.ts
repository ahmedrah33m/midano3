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

    const body = await request.json();
    const { coverLetter, resumeUrl } = body;

    const existing = await db.application.findUnique({
      where: {
        jobId_userId: {
          jobId: id,
          userId: authUser.id,
        },
      },
    });

    if (existing) {
      return errorResponse("CONFLICT", "Already applied to this job", 409);
    }

    const application = await db.application.create({
      data: {
        jobId: id,
        userId: authUser.id,
        coverLetter: coverLetter || null,
        resumeUrl: resumeUrl || null,
        status: "PENDING",
      },
    });

    await db.job.update({
      where: { id },
      data: { applicantCount: { increment: 1 } },
    });

    return successResponse({
      id: application.id,
      status: application.status,
      appliedAt: application.appliedAt,
    }, null);
  } catch (error: any) {
    console.error("Apply error:", error);
    return errorResponse("INTERNAL_ERROR", error.message, 500);
  }
}

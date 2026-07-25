import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { successResponse, errorResponse } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const specialty = searchParams.get("specialty");

    const where: any = { isAvailable: true };
    if (specialty) where.specialty = { contains: specialty };

    const experts = await db.expert.findMany({
      where,
      include: { user: true },
      orderBy: { rating: "desc" },
    });

    return successResponse(
      experts.map(e => ({
        id: e.id,
        name: `${e.user.firstName} ${e.user.lastName}`,
        avatarUrl: e.user.avatarUrl,
        verified: e.user.verified,
        specialty: e.specialty,
        yearsExperience: e.yearsExperience,
        hourlyRate: e.hourlyRate,
        rating: e.rating,
        reviewCount: e.reviewCount,
        consultationCount: e.consultationCount,
        bio: e.bio,
        isAvailable: e.isAvailable,
      })),
      null
    );
  } catch (error: any) {
    return errorResponse("INTERNAL_ERROR", error.message, 500);
  }
}

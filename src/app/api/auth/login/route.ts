import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { verifyPassword, createToken, formatUser, successResponse, errorResponse } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return errorResponse("VALIDATION_ERROR", "Email and password required", 400);
    }

    const user = await db.user.findUnique({ where: { email } });
    if (!user || !user.password) {
      return errorResponse("UNAUTHORIZED", "Invalid credentials", 401);
    }

    if (!verifyPassword(password, user.password)) {
      return errorResponse("UNAUTHORIZED", "Invalid credentials", 401);
    }

    if (user.status !== "ACTIVE") {
      return errorResponse("FORBIDDEN", "Account is not active", 403);
    }

    const token = createToken({
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
    });

    return successResponse({
      user: formatUser(user),
      accessToken: token,
      refreshToken: token,
      expiresIn: 900,
    }, null);
  } catch (error: any) {
    console.error("Login error:", error);
    return errorResponse("INTERNAL_ERROR", error.message, 500);
  }
}

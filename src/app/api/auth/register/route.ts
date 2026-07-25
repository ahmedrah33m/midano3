import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { hashPassword, createToken, formatUser, successResponse, errorResponse } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, password, phone, title, company } = body;

    // Validation
    if (!firstName || !lastName || !email || !password) {
      return errorResponse("VALIDATION_ERROR", "Missing required fields", 400);
    }

    if (password.length < 6) {
      return errorResponse("VALIDATION_ERROR", "Password must be at least 6 characters", 400);
    }

    // Check if user exists
    const existing = await db.user.findUnique({ where: { email } });
    if (existing) {
      return errorResponse("CONFLICT", "Email already registered", 409);
    }

    // Create user
    const user = await db.user.create({
      data: {
        firstName,
        lastName,
        email,
        password: hashPassword(password),
        title: title || null,
        company: company || null,
        status: "ACTIVE",
      },
    });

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
    console.error("Register error:", error);
    return errorResponse("INTERNAL_ERROR", error.message, 500);
  }
}

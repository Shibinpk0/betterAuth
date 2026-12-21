"use server";

import { headers } from "next/headers";
import { auth } from "@/lib/better-auth/auth";

// Set a password for the currently authenticated user
export async function setUserPassword(newPassword: string) {
  if (!newPassword || newPassword.length < 8) {
    return {
      error: "Password must be at least 8 characters.",
    };
  }

  try {
    const requestHeaders = await headers();

    const session = await auth.api.getSession({
      headers: requestHeaders,
    });

    if (!session) {
      return {
        error: "Please sign in first.",
      };
    }

    await auth.api.setPassword({
      body: {
        newPassword,
      },
      headers: requestHeaders,
    });

    return {
      success: true,
      message: "Password set successfully.",
    };
  } catch (error) {
    console.error("Set password error:", error);

    return {
      error: "Unable to set password. Please try again.",
    };
  }
}

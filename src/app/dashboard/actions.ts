"use server";

import { headers } from "next/headers";
import { auth } from "@/lib/better-auth/auth";

export async function setUserPassword(newPassword: string) {
  const requestHeaders = await headers();

  const session = await auth.api.getSession({
    headers: requestHeaders,
  });

  if (!session) {
    throw new Error("Please sign in first.");
  }

  return await auth.api.setPassword({
    body: {
      newPassword,
    },
    headers: requestHeaders,
  });
}

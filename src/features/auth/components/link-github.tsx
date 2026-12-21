"use client";

import { authClient } from "@/lib/better-auth/auth-client";

export function LinkGithub() {
  const handleLinkGithub = async () => {
    const { error } = await authClient.linkSocial({
      provider: "github",
      callbackURL: "/dashboard",
    });

    if (error) {
      console.error("GitHub linking error:", error.message);
      return;
    }
  };

  return (
    <button
      type="button"
      onClick={handleLinkGithub}
      className="rounded-lg border px-4 py-2"
    >
      Link GitHub Account
    </button>
  );
}

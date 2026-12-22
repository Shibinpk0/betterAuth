"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/better-auth/auth-client";

export default function TwoFactorPage() {
  const router = useRouter();

  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const { error } = await authClient.twoFactor.verifyTotp({
        code,
      });

      if (error) {
        setMessage(error.message || "Invalid verification code.");
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-md space-y-5 rounded-xl border p-6">
        <h1 className="text-2xl font-bold">Two-Factor Verification</h1>

        <p className="text-sm text-gray-500">
          Open your authenticator app and enter the six-digit code.
        </p>

        <form onSubmit={handleVerify} className="space-y-4">
          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter 6-digit code"
            required
            className="w-full rounded-lg border p-3"
          />

          <button
            type="submit"
            disabled={loading || code.length !== 6}
            className="w-full rounded-lg bg-black p-3 text-white disabled:opacity-50"
          >
            {loading ? "Verifying..." : "Verify"}
          </button>
        </form>

        {message && <p className="text-sm text-red-500">{message}</p>}
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import QRCode from "react-qr-code";
import { authClient } from "@/lib/better-auth/auth-client";

export function TwoFactorSetup() {
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [totpURI, setTotpURI] = useState("");
  const [backupCodes, setBackupCodes] = useState<string[]>([]);
  const [verified, setVerified] = useState(false);
  const [message, setMessage] = useState("");

  // Step 1: Enable TOTP
  const handleEnable = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    const { data, error } = await authClient.twoFactor.enable({
      password,
      method: "totp",
    });

    if (error) {
      setMessage(error.message || "Unable to enable 2FA.");
      return;
    }

    if (!data) {
      setMessage("No setup information received.");
      return;
    }

    setTotpURI(data.totpURI);
    setBackupCodes(data.backupCodes);
    setPassword("");
  };

  // Step 2: Verify authenticator code
  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    const { error } = await authClient.twoFactor.verifyTotp({
      code,
    });

    if (error) {
      setMessage(error.message || "Invalid verification code.");
      return;
    }

    setVerified(true);
    setMessage("Two-factor authentication enabled successfully!");
  };

  return (
    <div className="max-w-md space-y-5 rounded-xl border p-6">
      <h2 className="text-xl font-bold">Two-Factor Authentication</h2>

      {!totpURI && (
        <form onSubmit={handleEnable} className="space-y-4">
          <p>Enter your current account password to enable 2FA.</p>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Current password"
            required
            className="w-full rounded-lg border p-3"
          />

          <button
            type="submit"
            className="rounded-lg bg-black px-4 py-2 text-white"
          >
            Enable 2FA
          </button>
        </form>
      )}

      {totpURI && !verified && (
        <div className="space-y-4">
          <p>
            Scan this QR code using Google Authenticator or another TOTP app.
          </p>

          <div className="inline-block rounded-lg bg-white p-4">
            <QRCode value={totpURI} size={180} />
          </div>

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
              className="rounded-lg bg-black px-4 py-2 text-white"
            >
              Verify Code
            </button>
          </form>
        </div>
      )}

      {verified && (
        <div className="space-y-3">
          <p className="font-semibold text-green-600">2FA is now enabled!</p>

          <p>
            Save these backup codes somewhere secure. Each code can be used only
            once.
          </p>

          <div className="rounded-lg border p-4">
            {backupCodes.map((backupCode) => (
              <p key={backupCode} className="font-mono">
                {backupCode}
              </p>
            ))}
          </div>
        </div>
      )}

      {message && <p>{message}</p>}
    </div>
  );
}

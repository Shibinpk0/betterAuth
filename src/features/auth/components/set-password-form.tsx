"use client";

import { useState } from "react";
import { setUserPassword } from "@/app/set-password/actions";

export function SetPasswordForm() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("");

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    const result = await setUserPassword(password);

    if (result.error) {
      setMessage(result.error);
      return;
    }

    setMessage("Password set successfully!");
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label>New password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={8}
          required
          placeholder="Enter new password"
          className="w-full rounded-lg border p-3"
        />
      </div>

      <div>
        <label>Confirm password</label>
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          minLength={8}
          required
          placeholder="Confirm new password"
          className="w-full rounded-lg border p-3"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-slate-900 p-3 text-white"
      >
        Set Password
      </button>

      {message && <p>{message}</p>}
    </form>
  );
}

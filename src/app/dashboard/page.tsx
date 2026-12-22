import { LinkGithub } from "@/features/auth/components/link-github";
import { TwoFactorSetup } from "@/features/auth/components/two-factor-setup";

export default function Dashboard() {
  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      {/* GitHub Account Linking */}
      <section className="rounded-lg border p-5 space-y-3">
        <h2 className="text-lg font-semibold">Connected Accounts</h2>
        <p className="text-sm text-slate-500">
          Connect your GitHub account to your existing account.
        </p>
        <LinkGithub />
      </section>

      {/* Two-Factor Authentication */}
      <section className="rounded-lg border p-5">
        <TwoFactorSetup />
      </section>
    </div>
  );
}

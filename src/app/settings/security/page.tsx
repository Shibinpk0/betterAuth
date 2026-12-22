import { TwoFactorSetup } from "@/features/auth/components/two-factor-setup";

export default function SecuritySettingsPage() {
  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold">Security Settings</h1>
        <p className="text-sm text-gray-500">
          Manage your account security and two-factor authentication.
        </p>
      </div>

      <TwoFactorSetup />
    </div>
  );
}

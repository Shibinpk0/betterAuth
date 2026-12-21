import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/better-auth/auth";
import { SetPasswordForm } from "@/features/auth/components/set-password-form";

export default async function SetPasswordPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="mx-auto mt-20 max-w-md space-y-5">
      <h1 className="text-2xl font-bold">Set Your Password</h1>
      <p>Create a password for your account.</p>

      <SetPasswordForm />
    </div>
  );
}

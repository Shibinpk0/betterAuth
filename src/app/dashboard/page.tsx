// export default function Dashboard() {
//   return (
//     <div>
//       <h1>Dashboard</h1>
//     </div>
//   );
// }

import { LinkGithub } from "@/features/auth/components/link-github";

export default function Dashboard() {
  return (
    <div className="space-y-5 p-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      <div className="rounded-lg border p-5 space-y-3">
        <h2 className="text-lg font-semibold">Account Settings</h2>

        <p className="text-sm text-slate-500">
          Connect your GitHub account to your existing email and password
          account.
        </p>

        <LinkGithub />
      </div>
    </div>
  );
}

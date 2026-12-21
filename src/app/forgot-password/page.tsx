// "use client";

// import { authClient } from "@/lib/better-auth/auth-client";
// import Link from "next/link";
// import { useState } from "react";

// export default function ForgotPasswordPage() {
//   const [error, setError] = useState("");

//   const handleGithubLogin = async () => {
//     setError("");

//     try {
//       const { error } = await authClient.signIn.social({
//         provider: "github",
//         callbackURL: "/set-password",
//       });

//       if (error) {
//         setError(error.message);
//       }
//     } catch {
//       setError("Something went wrong. Please try again.");
//     }
//   };

//   return (
//     <div className="mx-auto mt-20 max-w-md space-y-6 rounded-xl border p-8">
//       <div className="space-y-2">
//         <h1 className="text-2xl font-bold">Forgot Password?</h1>
//         <p className="text-sm text-slate-500">
//           If you registered using GitHub, authenticate with GitHub to create a
//           password for email and password login.
//         </p>
//       </div>

//       <button
//         type="button"
//         onClick={handleGithubLogin}
//         className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm font-medium transition hover:bg-slate-50"
//       >
//         Continue with GitHub
//       </button>

//       {error && (
//         <p role="alert" className="text-sm text-red-600">
//           {error}
//         </p>
//       )}

//       <div className="text-center">
//         <Link
//           href="/login"
//           className="text-sm font-medium text-green-600 hover:underline"
//         >
//           Back to Login
//         </Link>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect } from "react";
import { authClient } from "@/lib/better-auth/auth-client";

export default function ForgotPasswordPage() {
  useEffect(() => {
    authClient.signIn.social({
      provider: "github",
      callbackURL: "/set-password",
    });
  }, []);

  return (
    <div className="mx-auto mt-20 max-w-md text-center">
      <h1 className="text-2xl font-bold">Redirecting to GitHub...</h1>
      <p className="mt-2 text-sm text-slate-500">
        Please wait while we authenticate your account.
      </p>
    </div>
  );
}

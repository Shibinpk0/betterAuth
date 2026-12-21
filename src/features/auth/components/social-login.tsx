// // "use client";

// // import { authClient } from "@/lib/better-auth/auth-client";

// // export function SocialLogin() {
// //   const handleGithubLogin = async () => {
// //     try {
// //       const { error } = await authClient.signIn.social({
// //         provider: "github",
// //         callbackURL: "/dashboard",
// //       });

// //       if (error) {
// //         console.error("GitHub login error:", error.message);
// //       }
// //     } catch (error) {
// //       console.error("Something went wrong:", error);
// //     }
// //   };

// //   return (
// //     <div className="space-y-3">
// //       <button
// //         type="button"
// //         className="flex w-full items-center justify-center gap-3 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
// //       >
// //         Continue with Google
// //       </button>

// //       <button
// //         type="button"
// //         onClick={handleGithubLogin}
// //         className="flex w-full items-center justify-center gap-3 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
// //       >
// //         Continue with GitHub
// //       </button>
// //     </div>
// //   );
// // }

// "use client";

// import { authClient } from "@/lib/better-auth/auth-client";

// export function SocialLogin() {
//   const handleGithubLogin = async () => {
//     try {
//       const { error } = await authClient.signIn.social({
//         provider: "github",
//         callbackURL: "/dashboard",
//       });

//       if (error) {
//         console.error("GitHub login error:", error.message);
//       }
//     } catch (error) {
//       console.error("Something went wrong:", error);
//     }
//   };

//   const handleSetPassword = async () => {
//     try {
//       const { error } = await authClient.signIn.social({
//         provider: "github",
//         callbackURL: "/set-password",
//       });

//       if (error) {
//         console.error("GitHub authentication error:", error.message);
//       }
//     } catch (error) {
//       console.error("Something went wrong:", error);
//     }
//   };

//   return (
//     <div className="space-y-3">
//       <button
//         type="button"
//         className="flex w-full items-center justify-center gap-3 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
//       >
//         Continue with Google
//       </button>

//       <button
//         type="button"
//         onClick={handleGithubLogin}
//         className="flex w-full items-center justify-center gap-3 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
//       >
//         Continue with GitHub
//       </button>

//       <button
//         type="button"
//         onClick={handleSetPassword}
//         className="w-full text-sm font-medium text-blue-600 hover:underline"
//       >
//         Set Password using GitHub
//       </button>
//     </div>
//   );
// }

"use client";

import { authClient } from "@/lib/better-auth/auth-client";

export function SocialLogin() {
  const handleGithubLogin = async () => {
    try {
      const { error } = await authClient.signIn.social({
        provider: "github",
        callbackURL: "/dashboard",
      });

      if (error) {
        console.error("GitHub login error:", error.message);
      }
    } catch (error) {
      console.error("Something went wrong:", error);
    }
  };

  return (
    <div className="space-y-3">
      <button
        type="button"
        className="flex w-full items-center justify-center gap-3 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
      >
        Continue with Google
      </button>

      <button
        type="button"
        onClick={handleGithubLogin}
        className="flex w-full items-center justify-center gap-3 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
      >
        Continue with GitHub
      </button>
    </div>
  );
}

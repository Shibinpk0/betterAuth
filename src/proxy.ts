// import { NextResponse } from "next/server";
// import type { NextRequest } from "next/server";

// const publicRoutes = ["/login", "/register"];
// const privateRoutes = ["/"];

// export function proxy(request: NextRequest) {
//   auth.api.getsess;
//   return NextResponse.redirect(new URL("/home", request.url));
// }

// // Alternatively, you can use a default export:
// // export default function proxy(request: NextRequest) { ... }

// export const config = {
//   matcher: "/about/:path*",
// };

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@/lib/better-auth/auth";

// Routes accessible without login
// const publicRoutes = ["/login", "/register"];
const publicRoutes = ["/login", "/register", "/two-factor"];

// Routes accessible only after login
// const privateRoutes = ["/", "/dashboard"];

const privateRoutes = ["/", "/dashboard", "/settings"];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check whether the user has a valid session
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  const isLoggedIn = !!session;

  // Check the current route
  const isPublicRoute = publicRoutes.includes(pathname);

  const isPrivateRoute = privateRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  // 1. Logged-in users should not access login/register pages
  if (isLoggedIn && isPublicRoute) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // 2. Guests should not access private pages
  if (!isLoggedIn && isPrivateRoute) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // 3. Allow access
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api/auth|_next/static|_next/image|favicon.ico).*)"],
};

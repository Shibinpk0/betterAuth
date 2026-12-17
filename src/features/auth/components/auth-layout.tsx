import Link from "next/link";
import type { ReactNode } from "react";

type AuthLayoutProps = {
  title: string;
  description: string;
  children: ReactNode;
  footerText: string;
  footerLink: string;
  footerLinkText: string;
};

export function AuthLayout({
  title,
  description,
  children,
  footerText,
  footerLink,
  footerLinkText,
}: AuthLayoutProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link
            href="/"
            className="text-2xl font-bold tracking-tight text-slate-900"
          >
            MyApp
          </Link>

          <h1 className="mt-8 text-2xl font-bold text-slate-900">{title}</h1>

          <p className="mt-2 text-sm text-slate-500">{description}</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          {children}
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          {footerText}{" "}
          <Link
            href={footerLink}
            className="font-semibold text-green-600 hover:text-green-700"
          >
            {footerLinkText}
          </Link>
        </p>
      </div>
    </main>
  );
}

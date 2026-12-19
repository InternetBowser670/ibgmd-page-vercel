"use client";

import { useUser } from "@clerk/nextjs";

export default function ProtectedPage() {
  const { user, isLoaded } = useUser();

  return (
    <section className="hud-panel p-5 flex flex-col gap-3">
      <div className="hud-sec-head mb-0">
        <span>// PROTECTED_ROUTE</span>
      </div>
      {!isLoaded ? (
        <p className="text-xs text-slate-400">Loading...</p>
      ) : !user ? (
        <p className="text-xs sm:text-sm text-slate-300">
          You need to sign in to view this page.
        </p>
      ) : (
        <p className="text-xs sm:text-sm text-slate-200">
          Welcome, {user.firstName}!
        </p>
      )}
    </section>
  );
}

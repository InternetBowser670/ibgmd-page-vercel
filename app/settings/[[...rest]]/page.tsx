"use client";

import { SignInButton, UserProfile, useUser } from "@clerk/nextjs";
import React from "react";

export default function SettingsPage() {
  const { user, isLoaded } = useUser();

  return (
    <section className="hud-panel hud-panel-blue p-5 flex flex-col gap-4">
      <div className="hud-sec-head mb-0">
        <span>// ACCOUNT_SETTINGS</span>
        <span className="text-slate-400 font-semibold">clerk::profile</span>
      </div>

      {!isLoaded ? (
        <p className="text-xs text-slate-400 py-6 text-center">Loading...</p>
      ) : !user ? (
        <div className="flex flex-col items-center justify-center gap-3 py-8 text-center">
          <p className="text-xs sm:text-sm text-slate-300">
            You need to sign in to view this page.
          </p>
          <SignInButton>
            <button
              type="button"
              className="text-xs font-bold text-red-300 border border-red-600/60 hover:border-blue-500 hover:text-blue-200 px-3 py-1.5 rounded-[3px] transition-colors"
            >
              [sign_in]
            </button>
          </SignInButton>
        </div>
      ) : (
        <div className="flex justify-center overflow-x-auto">
          <UserProfile />
        </div>
      )}
    </section>
  );
}

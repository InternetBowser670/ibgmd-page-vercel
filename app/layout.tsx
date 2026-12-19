import Navbar from "@/ui/navbar";
import VersionName from "@/ui/version-name";
import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/react";
import React from "react";
import { jetbrainsMono, spaceMonoItalic } from "./fonts/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "InternetBowser",
  description: "InternetBowser/ibgmd's homepage",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${jetbrainsMono.variable} ${spaceMonoItalic.variable}`}
    >
      <head>
        <meta
          name="ezoic-site-verification"
          content="HaxZWjtMpHcgEFZlRwJ7m2j9EM8avy"
        />
        <meta
          name="google-adsense-account"
          content="ca-pub-7456236988733866"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:image" content="<generated>" />
        <meta property="og:image:type" content="<generated>" />
        <meta property="og:image:width" content="<generated>" />
        <meta property="og:image:height" content="<generated>" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7456236988733866"
          crossOrigin="anonymous"
        ></script>
      </head>
      <body className="min-h-screen antialiased flex flex-col bg-[#020305] text-[#eef2ff]">
        <ClerkProvider
          appearance={{
            baseTheme: dark,
            variables: {
              colorPrimary: "#3b82f6",
              colorBackground: "#04070d",
            },
          }}
        >
          <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 py-4 flex-1 flex flex-col gap-5">
            <Navbar />
            <main className="flex-1">{children}</main>
            <VersionName />
          </div>
        </ClerkProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

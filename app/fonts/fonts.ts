import { JetBrains_Mono, Space_Mono } from "next/font/google";

export const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const spaceMonoItalic = Space_Mono({
  weight: "700",
  style: "italic",
  subsets: ["latin"],
  variable: "--font-space-mono",
});

export const jetbrains_400weight = JetBrains_Mono({
  weight: "400",
  subsets: ["latin"],
});

export const jetbrains_800weight = JetBrains_Mono({
  weight: "800",
  subsets: ["latin"],
});

export const space_400weight = Space_Mono({
  weight: "400",
  subsets: ["latin"],
});

export const space_700weight = Space_Mono({
  weight: "700",
  subsets: ["latin"],
});

export const space_700weight_italic = Space_Mono({
  weight: "700",
  style: "italic",
  subsets: ["latin"],
});

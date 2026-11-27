import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SMOGSHIELD // GenAI Household Clean-Air Terminal",
  description:
    "Navigate severe winter smog with personalized low-emission routines, budget-friendly indoor air hacks, and clear impact estimates.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-[#f4f4f0] text-zinc-950 dark:bg-[#090612] dark:text-zinc-100 transition-colors">
        {children}
      </body>
    </html>
  );
}

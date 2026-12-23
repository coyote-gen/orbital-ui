import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "ORBITAL starter",
  description: "A Next.js app with eight screens built from ORBITAL components.",
};

// Runs before the first paint, so a saved dark theme does not flash white.
const restoreTheme = `try { if (localStorage.getItem("theme") === "dark") document.documentElement.dataset.orbitalTheme = "dark" } catch {}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-orbital-theme="light" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
        {children}
      </body>
    </html>
  );
}

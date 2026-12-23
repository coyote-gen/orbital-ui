"use client";

import { Button } from "@orbital-lab/react";

export function ThemeButton() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.orbitalTheme === "dark" ? "light" : "dark";
    root.dataset.orbitalTheme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private windows can block storage. The theme still changes for this visit.
    }
  };
  return (
    <Button variant="outline" size="sm" onClick={toggle}>
      Switch theme
    </Button>
  );
}

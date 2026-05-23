import { create } from "zustand";
import { persist } from "zustand/middleware";

type ThemeState = {
  theme: "light" | "dark" | "system";
  resolved: "light" | "dark";
  setTheme: (t: "light" | "dark" | "system") => void;
  applyResolved: () => void;
};

function getSystem(): "light" | "dark" {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: "system",
      resolved: "light",
      setTheme: (theme) => {
        const resolved = theme === "system" ? getSystem() : theme;
        set({ theme, resolved });
        if (typeof document !== "undefined") {
          document.documentElement.classList.toggle("dark", resolved === "dark");
        }
      },
      applyResolved: () => {
        const { theme } = get();
        const resolved = theme === "system" ? getSystem() : theme;
        set({ resolved });
        if (typeof document !== "undefined") {
          document.documentElement.classList.toggle("dark", resolved === "dark");
        }
      },
    }),
    {
      name: "sl-theme",
      onRehydrateStorage: () => (state) => {
        state?.applyResolved();
      },
    }
  )
);

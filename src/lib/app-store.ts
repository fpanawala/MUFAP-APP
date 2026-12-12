import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Holding = { fundId: string; amount: number };
export type AutoRefresh = "off" | "daily" | "weekly";
export type ThemeMode = "light" | "dark";

type AppState = {
  holdings: Holding[];
  auto: AutoRefresh;
  theme: ThemeMode;
  hydrated: boolean;
  setHydrated: (value: boolean) => void;
  setAuto: (auto: AutoRefresh) => void;
  setTheme: (theme: ThemeMode) => void;
  addHolding: (fundId: string, amount: number) => void;
  removeHolding: (fundId: string) => void;
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      holdings: [],
      auto: "off",
      theme: "light",
      hydrated: false,
      setHydrated: (hydrated) => set({ hydrated }),
      setAuto: (auto) => set({ auto }),
      setTheme: (theme) => {
        if (typeof document !== "undefined") {
          document.documentElement.classList.toggle("dark", theme === "dark");
          localStorage.setItem("pakfund-theme", theme);
        }
        set({ theme });
      },
      addHolding: (fundId, amount) =>
        set((state) => {
          const existing = state.holdings.find((row) => row.fundId === fundId);
          if (!existing) return { holdings: [...state.holdings, { fundId, amount }] };
          return {
            holdings: state.holdings.map((row) =>
              row.fundId === fundId ? { ...row, amount: row.amount + amount } : row,
            ),
          };
        }),
      removeHolding: (fundId) =>
        set((state) => ({ holdings: state.holdings.filter((row) => row.fundId !== fundId) })),
    }),
    {
      name: "pakfund",
      skipHydration: true,
      partialize: (state) => ({ holdings: state.holdings, auto: state.auto, theme: state.theme }),
    },
  ),
);

import { create } from "zustand";

type BudgetStore = {
  budgets: Record<string, number>;
  setBudget: (category: string, amount: number) => void;
  removeBudget: (category: string) => void;
  loadBudgets: () => void;
};

const STORAGE_KEY = "pulse-ledger-budgets";

const saveBudgets = (budgets: Record<string, number>) => {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(budgets));
};

export const useBudgetStore = create<BudgetStore>((set, get) => ({
  budgets: {},
  loadBudgets: () => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        set({ budgets: JSON.parse(raw) });
      }
    } catch {
      // ignore corrupt data
    }
  },
  setBudget: (category, amount) => {
    const next = { ...get().budgets, [category]: amount };
    saveBudgets(next);
    set({ budgets: next });
  },
  removeBudget: (category) => {
    const next = { ...get().budgets };
    delete next[category];
    saveBudgets(next);
    set({ budgets: next });
  }
}));

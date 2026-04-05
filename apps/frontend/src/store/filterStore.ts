import { create } from "zustand";
import { getCurrentMonthValue } from "../utils/date";

type FilterState = {
  month: string;
  category: string;
  query: string;
  setMonth: (month: string) => void;
  setCategory: (category: string) => void;
  setQuery: (query: string) => void;
  reset: () => void;
};

export const useFilterStore = create<FilterState>((set) => ({
  month: getCurrentMonthValue(),
  category: "All",
  query: "",
  setMonth: (month) => set({ month }),
  setCategory: (category) => set({ category }),
  setQuery: (query) => set({ query }),
  reset: () =>
    set({
      month: getCurrentMonthValue(),
      category: "All",
      query: ""
    })
}));


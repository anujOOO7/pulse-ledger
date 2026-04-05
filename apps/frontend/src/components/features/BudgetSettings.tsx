import { useState } from "react";
import { useBudgetStore } from "../../store/budgetStore";
import { formatCurrency } from "../../utils/currency";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";

const EXPENSE_CATEGORIES = ["Food", "Travel", "Rent", "Shopping", "Bills", "Entertainment", "Health", "Other"];

export const BudgetSettings = () => {
  const { budgets, setBudget, removeBudget } = useBudgetStore();
  const [selectedCategory, setSelectedCategory] = useState("Food");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  const handleAdd = () => {
    const parsed = Number(amount);
    if (!parsed || parsed <= 0) {
      setError("Enter a positive budget amount.");
      return;
    }
    setBudget(selectedCategory, parsed);
    setAmount("");
    setError("");
  };

  const setBudgetEntries = Object.entries(budgets);

  return (
    <Card>
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-lg dark:bg-amber-500/15">
          🎯
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-coral">Budget Controls</p>
          <h3 className="font-display text-lg font-semibold text-ink-900 dark:text-white">Set monthly limits</h3>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
        <label className="space-y-2">
          <span className="text-sm font-medium">Category</span>
          <Select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
            {EXPENSE_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </Select>
        </label>
        <label className="space-y-2">
          <span className="text-sm font-medium">Monthly limit</span>
          <Input
            type="number"
            min="0"
            step="10"
            placeholder="e.g. 500"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              setError("");
            }}
          />
          {error ? <span className="text-xs text-coral">{error}</span> : null}
        </label>
        <div className="flex items-end">
          <Button type="button" onClick={handleAdd} className="w-full sm:w-auto">
            Set limit
          </Button>
        </div>
      </div>

      {setBudgetEntries.length > 0 && (
        <div className="mt-5 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400 dark:text-white/50">
            Active limits
          </p>
          <div className="space-y-2">
            {setBudgetEntries.map(([category, limit]) => (
              <div
                key={category}
                className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50 px-4 py-3 dark:border-white/10 dark:bg-white/5"
              >
                <div>
                  <span className="font-semibold text-sm">{category}</span>
                  <span className="ml-2 text-sm text-ink-400 dark:text-white/50">
                    {formatCurrency(limit)} / month
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => removeBudget(category)}
                  className="text-xs font-semibold text-coral hover:underline transition"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};

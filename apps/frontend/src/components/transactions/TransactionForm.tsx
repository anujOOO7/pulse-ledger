import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useCallback, useMemo, useState, type FormEvent } from "react";
import type { TransactionPayload, TransactionType } from "../../types/finance";
import { transactionService } from "../../services/transactions";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { Textarea } from "../ui/Textarea";
import { getCurrentMonthValue } from "../../utils/date";

const categories = ["Food", "Travel", "Rent", "Shopping", "Bills", "Entertainment", "Salary", "Freelance", "Health", "Other"];

type FormErrors = Partial<Record<keyof TransactionPayload, string>>;

const initialState: TransactionPayload = {
  amount: 0,
  type: "expense",
  category: "Food",
  date: `${getCurrentMonthValue()}-01`,
  notes: ""
};

export const TransactionForm = () => {
  const queryClient = useQueryClient();
  const [form, setForm] = useState<TransactionPayload>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [successMessage, setSuccessMessage] = useState("");

  const mutation = useMutation({
    mutationFn: transactionService.createTransaction,
    onSuccess: async () => {
      setSuccessMessage("Transaction added successfully.");
      setForm(initialState);
      setErrors({});
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["summary"] }),
        queryClient.invalidateQueries({ queryKey: ["transactions"] })
      ]);
      window.setTimeout(() => setSuccessMessage(""), 2200);
    }
  });

  const validate = useCallback((payload: TransactionPayload) => {
    const nextErrors: FormErrors = {};

    if (payload.amount <= 0) {
      nextErrors.amount = "Enter an amount greater than zero.";
    }

    if (!payload.category) {
      nextErrors.category = "Pick a category.";
    }

    if (!payload.date) {
      nextErrors.date = "Choose a date.";
    }

    if (payload.notes.length > 160) {
      nextErrors.notes = "Notes must be 160 characters or less.";
    }

    return nextErrors;
  }, []);

  const amountPlaceholder = useMemo(
    () => (form.type === "income" ? "Enter income amount" : "Enter expense amount"),
    [form.type]
  );

  const handleTypeChange = (type: TransactionType) => {
    setForm((current) => ({
      ...current,
      type,
      category: type === "income" ? "Salary" : current.category === "Salary" ? "Food" : current.category
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    await mutation.mutateAsync(form);
  };

  return (
    <Card>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-coral">Quick add</p>
          <h3 className="mt-1 font-display text-lg font-semibold text-ink-900 dark:text-white">Capture money movement</h3>
        </div>
        {successMessage ? (
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
            ✓ Added
          </span>
        ) : null}
      </div>

      <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-2 rounded-xl border border-gray-100 bg-gray-50 p-1 dark:border-white/10 dark:bg-white/5">
          {(["expense", "income"] as TransactionType[]).map((type) => (
            <button
              className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                form.type === type
                  ? type === "expense"
                    ? "bg-coral text-white shadow-sm"
                    : "bg-emerald-500 text-white shadow-sm"
                  : "text-gray-500 dark:text-white/50"
              }`}
              key={type}
              onClick={() => handleTypeChange(type)}
              type="button"
            >
              {type === "expense" ? "Expense" : "Income"}
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm font-medium">Amount</span>
            <Input
              min="0"
              onChange={(event) => setForm((current) => ({ ...current, amount: Number(event.target.value) }))}
              placeholder={amountPlaceholder}
              step="0.01"
              type="number"
              value={form.amount || ""}
            />
            {errors.amount ? <span className="text-sm text-coral">{errors.amount}</span> : null}
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium">Category</span>
            <Select
              onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}
              value={form.category}
            >
              {categories
                .filter((category) => (form.type === "income" ? ["Salary", "Freelance", "Other"].includes(category) : true))
                .map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
            </Select>
            {errors.category ? <span className="text-sm text-coral">{errors.category}</span> : null}
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm font-medium">Date</span>
            <Input
              onChange={(event) => setForm((current) => ({ ...current, date: event.target.value }))}
              type="date"
              value={form.date}
            />
            {errors.date ? <span className="text-sm text-coral">{errors.date}</span> : null}
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium">Notes</span>
            <Textarea
              maxLength={160}
              onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))}
              placeholder="Dinner with friends, rent payment, client payout..."
              value={form.notes}
            />
            <div className="flex items-center justify-between text-xs text-gray-400 dark:text-white/40">
              <span>{errors.notes ?? "Optional, but useful for search."}</span>
              <span>{form.notes.length}/160</span>
            </div>
          </label>
        </div>

        <Button className="w-full" disabled={mutation.isPending} type="submit">
          {mutation.isPending ? "Saving..." : "Add transaction"}
        </Button>
      </form>
    </Card>
  );
};

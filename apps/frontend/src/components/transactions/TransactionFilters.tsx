import { useMemo } from "react";
import { useFilterStore } from "../../store/filterStore";
import type { Transaction } from "../../types/finance";
import { getCategories } from "../../utils/analytics";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";

export const TransactionFilters = ({ transactions }: { transactions: Transaction[] }) => {
  const { month, category, query, setMonth, setCategory, setQuery, reset } = useFilterStore();
  const categoryOptions = useMemo(() => getCategories(transactions), [transactions]);

  return (
    <Card>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-coral">Filters</p>
          <h3 className="mt-1 font-display text-lg font-semibold text-ink-900 dark:text-white">Find the right transaction fast</h3>
        </div>
        <Button onClick={reset} type="button" variant="ghost">
          Reset
        </Button>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <Input onChange={(event) => setMonth(event.target.value)} type="month" value={month} />
        <Select onChange={(event) => setCategory(event.target.value)} value={category}>
          {categoryOptions.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </Select>
        <Input
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search notes or category"
          value={query}
        />
      </div>
    </Card>
  );
};


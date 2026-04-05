import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { TransactionFilters } from "../components/transactions/TransactionFilters";
import { TransactionForm } from "../components/transactions/TransactionForm";
import { TransactionList } from "../components/transactions/TransactionList";
import { EmptyState } from "../components/ui/EmptyState";
import { ErrorState } from "../components/ui/ErrorState";
import { SectionHeader } from "../components/ui/SectionHeader";
import { Skeleton } from "../components/ui/Skeleton";
import { transactionService } from "../services/transactions";
import { useFilterStore } from "../store/filterStore";
import { useDebouncedValue } from "../hooks/useDebouncedValue";

export const TransactionsPage = () => {
  const { month, category, query } = useFilterStore();
  const debouncedQuery = useDebouncedValue(query, 250);

  const transactionsQuery = useQuery({
    queryKey: ["transactions", month, category, debouncedQuery],
    queryFn: () =>
      transactionService.getTransactions({
        month,
        category,
        query: debouncedQuery
      })
  });

  const allTransactionsQuery = useQuery({
    queryKey: ["transactions", "all"],
    queryFn: () => transactionService.getTransactions({})
  });

  const availableTransactions = useMemo(() => allTransactionsQuery.data ?? [], [allTransactionsQuery.data]);

  return (
    <div className="space-y-4">
      <SectionHeader
        description="Add transactions instantly, then narrow the ledger by month, category, or search query."
        eyebrow="Transactions"
        title="Manage your cash flow"
      />

      <div className="grid gap-4 xl:grid-cols-[1.1fr_1.4fr]">
        <TransactionForm />
        {allTransactionsQuery.isLoading ? (
          <Skeleton className="h-52" />
        ) : (
          <TransactionFilters transactions={availableTransactions} />
        )}
      </div>

      {transactionsQuery.isLoading ? (
        <Skeleton className="h-96" />
      ) : transactionsQuery.isError ? (
        <ErrorState
          description="We could not load the transaction ledger."
          onRetry={() => transactionsQuery.refetch()}
          title="Transactions unavailable"
        />
      ) : transactionsQuery.data && transactionsQuery.data.length > 0 ? (
        <TransactionList transactions={transactionsQuery.data} allTransactions={availableTransactions} />
      ) : (
        <EmptyState
          description="Try another filter or add a new transaction to populate your ledger."
          title="No matching transactions"
        />
      )}
    </div>
  );
};


import type { Transaction } from "../types/finance";

/**
 * Detects recurring/subscription transactions.
 * Logic: an expense category that appears in 2+ distinct months
 * with amounts within ±30% of the median amount for that category
 * is considered a subscription. Returns the set of matching transaction IDs.
 */
export const detectSubscriptionIds = (transactions: Transaction[]): Set<string> => {
  const expenses = transactions.filter((t) => t.type === "expense");

  // Group by category
  const byCategory: Record<string, Transaction[]> = {};
  for (const t of expenses) {
    if (!byCategory[t.category]) byCategory[t.category] = [];
    byCategory[t.category].push(t);
  }

  const subscriptionIds = new Set<string>();

  for (const [, txs] of Object.entries(byCategory)) {
    // Need appearances in at least 2 distinct months
    const months = new Set(txs.map((t) => t.date.slice(0, 7)));
    if (months.size < 2) continue;

    // Compute median amount
    const amounts = txs.map((t) => t.amount).sort((a, b) => a - b);
    const mid = Math.floor(amounts.length / 2);
    const median = amounts.length % 2 === 0 ? (amounts[mid - 1] + amounts[mid]) / 2 : amounts[mid];

    // Tag transactions whose amount is within ±30% of the median
    for (const t of txs) {
      const deviation = Math.abs(t.amount - median) / median;
      if (deviation <= 0.3) {
        subscriptionIds.add(t.id);
      }
    }
  }

  return subscriptionIds;
};

/**
 * Returns subscription categories (for display in settings / summary).
 */
export const getSubscriptionCategories = (transactions: Transaction[]): string[] => {
  const ids = detectSubscriptionIds(transactions);
  const categories = new Set<string>();
  for (const t of transactions) {
    if (ids.has(t.id)) categories.add(t.category);
  }
  return Array.from(categories).sort();
};

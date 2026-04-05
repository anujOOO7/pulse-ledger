import type { Transaction } from "../models/transaction.js";

export const seedTransactions: Transaction[] = [
  {
    id: "txn_1",
    amount: 6500,
    type: "income",
    category: "Salary",
    date: "2026-04-01",
    notes: "April salary",
    createdAt: "2026-04-01T09:00:00.000Z"
  },
  {
    id: "txn_2",
    amount: 410,
    type: "expense",
    category: "Food",
    date: "2026-04-02",
    notes: "Lunch and coffee",
    createdAt: "2026-04-02T12:15:00.000Z"
  },
  {
    id: "txn_3",
    amount: 1200,
    type: "expense",
    category: "Rent",
    date: "2026-04-03",
    notes: "Apartment rent",
    createdAt: "2026-04-03T08:10:00.000Z"
  },
  {
    id: "txn_4",
    amount: 290,
    type: "expense",
    category: "Travel",
    date: "2026-03-18",
    notes: "Metro and cab",
    createdAt: "2026-03-18T17:45:00.000Z"
  },
  {
    id: "txn_5",
    amount: 180,
    type: "expense",
    category: "Entertainment",
    date: "2026-03-20",
    notes: "Movie tickets",
    createdAt: "2026-03-20T19:00:00.000Z"
  },
  {
    id: "txn_6",
    amount: 500,
    type: "income",
    category: "Freelance",
    date: "2026-03-12",
    notes: "Side project payout",
    createdAt: "2026-03-12T11:20:00.000Z"
  }
];


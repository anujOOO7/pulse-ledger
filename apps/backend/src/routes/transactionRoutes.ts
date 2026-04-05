import { Router } from "express";
import {
  createTransaction,
  deleteTransaction,
  getSummary,
  getTransactions
} from "../controllers/transactionController.js";
import { requireAuth } from "../middleware/requireAuth.js";

export const transactionRouter = Router();

// All transaction routes require a valid JWT
transactionRouter.use(requireAuth);

transactionRouter.get("/", getTransactions);
transactionRouter.post("/", createTransaction);
transactionRouter.get("/summary", getSummary);
transactionRouter.delete("/:id", deleteTransaction);


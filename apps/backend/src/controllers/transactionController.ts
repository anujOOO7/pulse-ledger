import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { transactionService } from "../services/transactionService.js";

export const getTransactions = async (request: Request, response: Response, next: NextFunction) => {
  try {
    const transactions = await transactionService.list({
      month: typeof request.query.month === "string" ? request.query.month : undefined,
      category: typeof request.query.category === "string" ? request.query.category : undefined,
      query: typeof request.query.query === "string" ? request.query.query : undefined,
      userId: request.userId
    });
    response.json({ data: transactions });
  } catch (error) {
    next(error);
  }
};

export const createTransaction = async (request: Request, response: Response, next: NextFunction) => {
  try {
    const transaction = await transactionService.create(request.body, request.userId!);
    response.status(201).json({ data: transaction });
  } catch (error) {
    if (error instanceof ZodError) {
      response.status(400).json({ message: "Invalid transaction payload.", errors: error.flatten() });
      return;
    }
    next(error);
  }
};

export const deleteTransaction = async (request: Request, response: Response, next: NextFunction) => {
  try {
    const id = Array.isArray(request.params.id) ? request.params.id[0] : request.params.id;
    await transactionService.remove(id, request.userId!);
    response.status(204).send();
  } catch (error) {
    if (error instanceof Error && error.message === "Transaction not found") {
      response.status(404).json({ message: error.message });
      return;
    }
    next(error);
  }
};

export const getSummary = async (request: Request, response: Response, next: NextFunction) => {
  try {
    const summary = await transactionService.summary(
      typeof request.query.month === "string" ? request.query.month : undefined,
      request.userId
    );
    response.json({ data: summary });
  } catch (error) {
    next(error);
  }
};

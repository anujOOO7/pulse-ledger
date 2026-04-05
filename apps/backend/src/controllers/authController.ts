import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { authService } from "../services/authService.js";

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.register(req.body);
    res.status(201).json({ data: result });
  } catch (error) {
    if (error instanceof ZodError) {
      res.status(400).json({ message: "Validation failed.", errors: error.flatten() });
      return;
    }
    const status = (error as { status?: number }).status;
    if (status) {
      res.status(status).json({ message: (error as Error).message });
      return;
    }
    next(error);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.login(req.body);
    res.json({ data: result });
  } catch (error) {
    if (error instanceof ZodError) {
      res.status(400).json({ message: "Validation failed.", errors: error.flatten() });
      return;
    }
    const status = (error as { status?: number }).status;
    if (status) {
      res.status(status).json({ message: (error as Error).message });
      return;
    }
    next(error);
  }
};

export const me = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await authService.me(req.userId!);
    res.json({ data: user });
  } catch (error) {
    next(error);
  }
};

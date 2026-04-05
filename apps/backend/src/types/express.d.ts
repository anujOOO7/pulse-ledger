// Extend Express Request to carry the authenticated user's ID
declare namespace Express {
  interface Request {
    userId?: string;
  }
}

import type { Request, Response, NextFunction } from 'express';

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  // 1. Log full details internally for server debugging
  console.error('[System Error]:', err);

  // 2. Set the status code (default to 500 if undefined)
  const statusCode = err.statusCode || 500;
  
  // 3. Fallback generic message for unhandled errors
  const message = 'An unexpected server error occurred.';

  // 4. Return exact JSON format required
  res.status(statusCode).json({ 
    error: message 
  });
};

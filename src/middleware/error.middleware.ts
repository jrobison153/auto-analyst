import type { Request, Response, NextFunction } from 'express';
import type { IErrorResponse } from '@/types/index.js';

/**
 * Custom error class for API errors.
 */
export class ApiError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

/**
 * Global error handler middleware.
 * @param error - The error object
 * @param _req - Express request object (unused)
 * @param res - Express response object
 * @param _next - Express next function (unused)
 */
export function errorHandler(
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (error instanceof ApiError) {
    const errorResponse: IErrorResponse = {
      error: error.name,
      message: error.message,
    };
    res.status(error.statusCode).json(errorResponse);
    return;
  }

  console.error('Unhandled error:', error);
  const errorResponse: IErrorResponse = {
    error: 'Internal Server Error',
    message: 'An unexpected error occurred',
  };
  res.status(500).json(errorResponse);
}


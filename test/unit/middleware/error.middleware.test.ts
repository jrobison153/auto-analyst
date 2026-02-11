import { describe, it, expect } from 'vitest';
import type { Request, Response, NextFunction } from 'express';
import { ApiError, errorHandler } from '@/middleware/error.middleware.js';

describe('Error Middleware', () => {
  describe('ApiError', () => {
    it('should create error with status code and message', () => {
      const error = new ApiError(404, 'Not found');

      expect(error.statusCode).toBe(404);
      expect(error.message).toBe('Not found');
      expect(error.name).toBe('ApiError');
    });
  });

  describe('errorHandler', () => {
    it('should handle ApiError correctly', () => {
      const error = new ApiError(400, 'Bad request');
      const req = {} as Request;
      const res = {
        status: vi.fn().mockReturnThis(),
        json: vi.fn(),
      } as unknown as Response;
      const next = vi.fn() as NextFunction;

      errorHandler(error, req, res, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: 'ApiError',
        message: 'Bad request',
      });
    });

    it('should handle generic errors with 500 status', () => {
      const error = new Error('Unexpected error');
      const req = {} as Request;
      const res = {
        status: vi.fn().mockReturnThis(),
        json: vi.fn(),
      } as unknown as Response;
      const next = vi.fn() as NextFunction;

      errorHandler(error, req, res, next);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Internal Server Error',
        message: 'An unexpected error occurred',
      });
    });
  });
});



/**
 * Standard error response.
 */
export interface IErrorResponse {
  error: string;
  message: string;
}

/**
 * Health check response.
 */
export interface IHealthResponse {
  status: string;
  timestamp: string;
}


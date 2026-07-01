import { ApiError } from '../utils/ApiError.js';

/**
 * Catches requests to routes that don't exist and forwards a 404
 * ApiError into the central error handler, so unmatched routes return
 * the same JSON error shape as everything else.
 */
export const notFoundHandler = (req, res, next) => {
  next(ApiError.notFound(`Cannot ${req.method} ${req.originalUrl}`));
};

/**
 * Central error-handling middleware. Must be registered last, after all
 * routes. Normalizes both expected (ApiError) and unexpected errors into
 * a consistent JSON response and avoids leaking stack traces in production.
 */
// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  const isApiError = err instanceof ApiError;
  const statusCode = isApiError ? err.statusCode : 500;
  const isProduction = process.env.NODE_ENV === 'production';

  if (!isApiError) {
    // Unexpected error — log the full stack for debugging.
    console.error(err.stack || err);
  }

  const body = {
    error: isApiError ? err.message : 'Internal Server Error',
  };

  if (isApiError && err.details) {
    body.details = err.details;
  }

  if (!isProduction && !isApiError) {
    body.stack = err.stack;
  }

  res.status(statusCode).json(body);
};

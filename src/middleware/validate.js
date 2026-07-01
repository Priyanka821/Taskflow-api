import { ApiError } from '../utils/ApiError.js';

/**
 * Builds an Express middleware that validates a request against a Zod
 * schema. `source` selects which part of the request to validate
 * ('body' | 'params' | 'query'). On success, the parsed (and possibly
 * coerced) value replaces the original so downstream handlers can trust
 * its shape and types.
 */
export const validate = (schema, source = 'body') => (req, res, next) => {
  const result = schema.safeParse(req[source]);

  if (!result.success) {
    const details = result.error.issues.map((issue) => ({
      field: issue.path.join('.') || source,
      message: issue.message,
    }));
    return next(ApiError.badRequest('Validation failed', details));
  }

  req[source] = result.data;
  next();
};

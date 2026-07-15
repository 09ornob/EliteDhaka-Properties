const ApiError = require('../utils/ApiError');

/**
 * Generic Zod validation middleware. Pass a schema shaped like
 * { body?: ZodSchema, query?: ZodSchema, params?: ZodSchema }.
 * On success, req[part] is replaced with the parsed (and coerced) value.
 */
const validate = (schema) => (req, res, next) => {
  const toValidate = ['body', 'query', 'params'].filter((part) => schema[part]);

  for (const part of toValidate) {
    const result = schema[part].safeParse(req[part]);
    if (!result.success) {
      const errors = result.error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      }));
      return next(ApiError.badRequest('Validation failed', errors));
    }
    req[part] = result.data;
  }

  next();
};

module.exports = validate;

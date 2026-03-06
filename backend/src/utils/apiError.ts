export class ApiError extends Error {
  statusCode: number;
  errors?: Record<string, string[]> | string | null;

  constructor(statusCode: number, message: string, errors?: Record<string, string[]> | string | null) {
    super(message);

    this.statusCode = statusCode;
    this.errors = errors;

    Error.captureStackTrace(this, this.constructor);
  }
}
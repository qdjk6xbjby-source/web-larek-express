export default class ConflictError extends Error {
  readonly statusCode = 409;
}

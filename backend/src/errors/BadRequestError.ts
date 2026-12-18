export default class BadRequestError extends Error {
  readonly statusCode = 400;
}

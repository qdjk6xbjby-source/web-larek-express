export default class ServerError extends Error {
  readonly statusCode = 500;
}

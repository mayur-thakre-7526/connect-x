// Custom error for expected business failures
class BusinessError extends Error {
  constructor(statusCode, message) {
    super(message);

    this.name = "BusinessError";
    this.statusCode = statusCode;
  }
}

// Throw a business error with an HTTP status code
const fail = (statusCode, message) => {
  throw new BusinessError(statusCode, message);
};

module.exports = {
  BusinessError,
  fail,
};

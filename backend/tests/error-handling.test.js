const test = require("node:test");
const assert = require("node:assert/strict");

const { BusinessError, fail } = require("../utils/businessError");

const { sendTransactionError } = require("../utils/transactionError..js");
// Helper: Mock Express response object
const createMockResponse = () => {
  return {
    statusCode: 200,
    headers: {},
    body: null,

    status(code) {
      this.statusCode = code;
      return this;
    },

    set(name, value) {
      this.headers[name] = value;
      return this;
    },

    json(data) {
      this.body = data;
      return this;
    },
  };
};

// Test 1: BusinessError creates correct error
test("BusinessError stores status and message", () => {
  const error = new BusinessError(403, "Access denied");

  assert.equal(error.name, "BusinessError");
  assert.equal(error.statusCode, 403);
  assert.equal(error.message, "Access denied");
  assert.ok(error instanceof Error);
});

// Test 2: fail() throws BusinessError
test("fail() throws expected business error", () => {
  assert.throws(
    () => fail(409, "Request already exists"),
    (error) => {
      assert.ok(error instanceof BusinessError);
      assert.equal(error.statusCode, 409);
      assert.equal(error.message, "Request already exists");

      return true;
    },
  );
});

// Test 3: Business errors return correct HTTP codes
test("Business errors return expected HTTP status", () => {
  const statusCodes = [400, 401, 403, 404, 409, 422];

  for (const statusCode of statusCodes) {
    const res = createMockResponse();

    const error = new BusinessError(statusCode, "Business error");

    sendTransactionError(res, error);

    assert.equal(res.statusCode, statusCode);
    assert.equal(res.body.success, false);
    assert.equal(res.body.message, "Business error");
  }
});

// Test 4: MongoDB duplicate key error
test("Duplicate key returns 409", () => {
  const res = createMockResponse();

  const error = new Error("Duplicate key");
  error.code = 11000;

  sendTransactionError(res, error);

  assert.equal(res.statusCode, 409);
  assert.equal(res.body.success, false);
});

// Test 5: Mongoose validation errors
test("Mongoose validation error returns 400", () => {
  const res = createMockResponse();

  const error = new Error("Validation failed");
  error.name = "ValidationError";

  sendTransactionError(res, error);

  assert.equal(res.statusCode, 400);
  assert.equal(res.body.message, "Invalid data provided");
});

// Test 6: Invalid MongoDB type casting
test("Mongoose CastError returns 400", () => {
  const res = createMockResponse();

  const error = new Error("Invalid ObjectId");
  error.name = "CastError";

  sendTransactionError(res, error);

  assert.equal(res.statusCode, 400);
});

// Test 7: MongoDB write conflict
test("Write conflict returns 503", () => {
  const res = createMockResponse();

  const error = new Error("Write conflict");
  error.code = 112;

  sendTransactionError(res, error);

  assert.equal(res.statusCode, 503);
  assert.equal(res.headers["Retry-After"], "1");
  assert.equal(res.body.code, "TEMPORARY_TRANSACTION_FAILURE");
});

// Test 8: Transient transaction error
test("Transient transaction error returns 503", () => {
  const res = createMockResponse();

  const error = new Error("Transaction conflict");

  error.errorLabels = ["TransientTransactionError"];

  sendTransactionError(res, error);

  assert.equal(res.statusCode, 503);
  assert.equal(res.body.code, "TEMPORARY_TRANSACTION_FAILURE");
});

// Test 9: Unknown transaction commit result
test("Unknown commit result is handled safely", () => {
  const res = createMockResponse();

  const error = new Error("Commit confirmation lost");

  error.errorLabels = ["UnknownTransactionCommitResult"];

  sendTransactionError(res, error);

  assert.equal(res.statusCode, 503);
  assert.equal(res.body.code, "TRANSACTION_OUTCOME_UNKNOWN");

  assert.match(res.body.message, /Refresh the current state/);
});

// Test 10: Database connection failure
test("Database unavailable returns 503", () => {
  const res = createMockResponse();

  const error = new Error("Connection failed");
  error.name = "MongoServerSelectionError";

  sendTransactionError(res, error);

  assert.equal(res.statusCode, 503);
  assert.equal(res.body.code, "DATABASE_UNAVAILABLE");
});

// Test 11: Unexpected errors
test("Unexpected errors return safe 500 response", () => {
  const res = createMockResponse();

  const error = new Error("Sensitive internal database details");

  sendTransactionError(res, error);

  assert.equal(res.statusCode, 500);
  assert.equal(res.body.success, false);

  // Internal error details must not reach client
  assert.equal(res.body.message, "An unexpected server error occurred");

  assert.ok(
    !JSON.stringify(res.body).includes("Sensitive internal database details"),
  );
});

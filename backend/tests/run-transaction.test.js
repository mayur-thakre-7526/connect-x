const test = require("node:test");
const assert = require("node:assert/strict");
const mongoose = require("mongoose");

const runTransaction = require("../utils/runTransaction.js");

// Test 1: Successful transaction
test("Returns result after successful transaction", async (t) => {
  const calls = [];

  const session = {
    async withTransaction(callback) {
      calls.push("transaction started");

      const result = await callback();

      calls.push("transaction completed");
      return result;
    },

    async endSession() {
      calls.push("session ended");
    },
  };

  // Replace real MongoDB session with mock
  t.mock.method(mongoose, "startSession", async () => {
    calls.push("session started");
    return session;
  });

  const result = await runTransaction(async (currentSession) => {
    assert.strictEqual(currentSession, session);

    calls.push("callback executed");

    return { success: true, count: 5 };
  });

  assert.deepEqual(result, {
    success: true,
    count: 5,
  });

  assert.deepEqual(calls, [
    "session started",
    "transaction started",
    "callback executed",
    "transaction completed",
    "session ended",
  ]);
});

// Test 2: Callback throws an error
test("Propagates callback error and closes session", async (t) => {
  const expectedError = new Error("Business operation failed");
  let sessionEnded = false;

  const session = {
    async withTransaction(callback) {
      return await callback();
    },

    async endSession() {
      sessionEnded = true;
    },
  };

  t.mock.method(mongoose, "startSession", async () => session);

  await assert.rejects(
    runTransaction(async () => {
      throw expectedError;
    }),
    (error) => error === expectedError,
  );

  assert.equal(sessionEnded, true);
});

// Test 3: Transaction itself fails
test("Handles transaction failure and closes session", async (t) => {
  const expectedError = new Error("Transaction failed");
  let endSessionCount = 0;

  const session = {
    async withTransaction(callback) {
      await callback();

      // Simulate failure after callback execution
      throw expectedError;
    },

    async endSession() {
      endSessionCount++;
    },
  };

  t.mock.method(mongoose, "startSession", async () => session);

  await assert.rejects(
    runTransaction(async () => {
      return "Operation completed";
    }),
    (error) => error === expectedError,
  );

  assert.equal(endSessionCount, 1);
});

// Test 4: Session creation fails
test("Propagates session creation failure", async (t) => {
  const expectedError = new Error("Cannot start session");

  t.mock.method(mongoose, "startSession", async () => {
    throw expectedError;
  });

  await assert.rejects(
    runTransaction(async () => {
      return "Should not execute";
    }),
    (error) => error === expectedError,
  );
});

// Test 5: Simulate transaction callback retry
test("Handles a retried callback and closes session once", async (t) => {
  let callbackCount = 0;
  let endSessionCount = 0;

  const session = {
    async withTransaction(callback) {
      // Simulate driver executing callback twice
      await callback();

      return await callback();
    },

    async endSession() {
      endSessionCount++;
    },
  };

  t.mock.method(mongoose, "startSession", async () => session);

  const result = await runTransaction(async (currentSession) => {
    assert.strictEqual(currentSession, session);

    callbackCount++;

    return `Attempt ${callbackCount}`;
  });

  assert.equal(result, "Attempt 2");
  assert.equal(callbackCount, 2);
  assert.equal(endSessionCount, 1);
});

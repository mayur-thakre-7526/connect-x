const mongoose = require("mongoose");

// Reusable MongoDB transaction helper

const runTransaction = async (callback) => {
  // Step 1: Start a MongoDB session
  const session = await mongoose.startSession();

  try {
    // Step 2: Execute database operations
    const result = await session.withTransaction(async () => {
      return await callback(session);
    });

    // Step 3: Return result after successful commit
    return result;
  } finally {
    // Step 4: Always release the session
    await session.endSession();
  }
};

module.exports = runTransaction;


const hasErrorLabel = (error, label) => {
  if (typeof error?.hasErrorLabel === "function") {
    return error.hasErrorLabel(label);
  }

  return Array.isArray(error?.errorLabels) &&
    error.errorLabels.includes(label);
};

const sendTransactionError = (
  res,
  error,
  operation = "Database operation"
) => {

  // Case 1: Expected business errors
  if (
    [400, 401, 403, 404, 409, 422].includes(
      error?.statusCode
    )
  ) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
    });
  }

  // Case 2: Unknown transaction commit outcome
  if (
    hasErrorLabel(
      error,
      "UnknownTransactionCommitResult"
    )
  ) {
    console.error(`${operation}:`, error);

    return res.status(503).json({
      success: false,
      code: "TRANSACTION_OUTCOME_UNKNOWN",
      message:
        "The operation result could not be confirmed. Refresh the current state before trying again.",
    });
  }

  // Case 3: MongoDB duplicate key error
  if (error?.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "A conflicting record already exists",
    });
  }

  // Case 4: Mongoose validation errors
  if (
    error?.name === "ValidationError" ||
    error?.name === "CastError"
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid data provided",
    });
  }

  // Case 5: Transient transaction/write conflicts
  if (
    error?.code === 112 ||
    hasErrorLabel(error, "TransientTransactionError")
  ) {
    console.error(`${operation}:`, error);

    return res
      .status(503)
      .set("Retry-After", "1")
      .json({
        success: false,
        code: "TEMPORARY_TRANSACTION_FAILURE",
        message:
          "The database is temporarily busy. Please check the current state and retry.",
      });
  }

  // Case 6: Database connection unavailable
  if (
    error?.name === "MongoServerSelectionError" ||
    error?.name === "MongoNetworkError"
  ) {
    console.error(`${operation}:`, error);

    return res.status(503).json({
      success: false,
      code: "DATABASE_UNAVAILABLE",
      message:
        "Database connection is temporarily unavailable. Please check the current state before retrying.",
    });
  }

  // Case 7: Unexpected server errors
  console.error(`${operation}:`, error);

  return res.status(500).json({
    success: false,
    message: "An unexpected server error occurred",
  });
};

module.exports = {
  sendTransactionError,
};

const errorHandler = (err, req, res, next) => {

  // Log error for debugging
  console.error(`[ERROR] ${err.message}`);

  // Mongoose validation error
  // Example: title is required but not provided
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      error: "Validation failed",
      details: messages,
    });
  }

  // Mongoose duplicate key error
  // Example: email already registered
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(409).json({
      error: `${field} already exists. Please use a different one.`,
    });
  }

  // Mongoose invalid ObjectId error
  // Example: /api/tasks/invalidid
  if (err.name === "CastError") {
    return res.status(400).json({
      error: "Invalid ID format.",
    });
  }

  // JWT errors (as backup if not caught in authMiddleware)
  if (err.name === "JsonWebTokenError") {
    return res.status(401).json({
      error: "Invalid token.",
    });
  }

  if (err.name === "TokenExpiredError") {
    return res.status(401).json({
      error: "Token expired. Please login again.",
    });
  }

  // Default: unknown server error
  res.status(err.status || 500).json({
    error: err.message || "Internal server error.",
  });
};

export default errorHandler;
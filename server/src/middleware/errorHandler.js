function errorHandler(error, _req, res, _next) {
  if (error.name === "ValidationError") {
    const details = Object.values(error.errors).map(({ path, message }) => ({
      field: path,
      message,
    }));
    return res.status(400).json({ error: "Validation failed", details });
  }

  if (error.name === "CastError") {
    return res.status(400).json({
      error: "Invalid value",
      details: [{ field: error.path, message: error.message }],
    });
  }

  console.error("Unhandled API error:", error);
  return res.status(500).json({ error: "Internal server error" });
}

module.exports = errorHandler;

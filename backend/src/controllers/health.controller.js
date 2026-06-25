const healthService = require("../services/health.service");

async function getHealth(req, res) {
  try {
    await healthService.checkDatabaseConnection();

    return res.status(200).json({
      status: "ok",
      database: "connected",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Database connection failed";

    return res.status(503).json({
      status: "error",
      database: "disconnected",
      message,
    });
  }
}

module.exports = {
  getHealth,
};

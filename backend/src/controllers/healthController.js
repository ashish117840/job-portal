const { getDbStatus } = require("../config/db");

function root(req, res) {
  return res.status(200).json({
    message: "Backend is running properly",
    database: getDbStatus()
  });
}

function health(req, res) {
  return res.status(200).json({
    status: "ok",
    message: "Backend is running properly",
    database: getDbStatus(),
    uptimeSeconds: Math.floor(process.uptime()),
    version: "1.2.0",
    time: new Date().toISOString()
  });
}

module.exports = {
  root,
  health
};

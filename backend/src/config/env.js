require("dotenv").config();

function splitCsv(value) {
  return String(value || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

const env = {
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGODB_URI,
  corsOrigin: process.env.CORS_ORIGIN || "*",
  dnsServers: splitCsv(process.env.DNS_SERVERS || "8.8.8.8,1.1.1.1")
};

module.exports = env;

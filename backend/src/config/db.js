const dns = require("dns");
const mongoose = require("mongoose");
const env = require("./env");

if (env.dnsServers.length > 0) {
  dns.setServers(env.dnsServers);
}

async function connectDb() {
  if (!env.mongoUri) {
    throw new Error("MONGODB_URI is missing in environment variables");
  }

  await mongoose.connect(env.mongoUri);
}

async function closeDb() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
  }
}

function getDbStatus() {
  return mongoose.connection.readyState === 1 ? "connected" : "disconnected";
}

module.exports = {
  connectDb,
  closeDb,
  getDbStatus
};

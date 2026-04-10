const { connectDb, closeDb } = require("../config/db");
const { seedJobsIfEmpty } = require("./seedJobs");

async function runSeed() {
  try {
    await connectDb();
    await seedJobsIfEmpty();
    console.log("Seeding completed successfully.");
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await closeDb();
  }
}

runSeed();

const Job = require("../models/Job");
const seedJobs = require("../data/jobs.seed");

async function seedJobsIfEmpty() {
  const operations = seedJobs.map((item) => ({
    updateOne: {
      filter: { jobId: item.id },
      update: {
        $set: {
          title: item.title,
          location: item.location,
          wage: item.wage,
          description: item.description
        },
        $setOnInsert: {
          jobId: item.id
        }
      },
      upsert: true
    }
  }));

  await Job.bulkWrite(operations);
}

module.exports = {
  seedJobsIfEmpty
};

const Job = require("../models/Job");
const { parsePositiveInt } = require("../utils/validators");
const { serializeJob } = require("../utils/serializers");

async function getJobs(req, res) {
  try {
    const jobs = await Job.find().sort({ jobId: 1 });
    return res.json(jobs.map(serializeJob));
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch jobs" });
  }
}

async function getJobById(req, res) {
  try {
    const jobId = parsePositiveInt(req.params.id);
    if (!jobId) {
      return res.status(400).json({ message: "Invalid job id" });
    }

    const job = await Job.findOne({ jobId });
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    return res.json(serializeJob(job));
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch job" });
  }
}

module.exports = {
  getJobs,
  getJobById
};

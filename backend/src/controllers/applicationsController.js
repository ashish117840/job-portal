const Application = require("../models/Application");
const Job = require("../models/Job");
const { parsePositiveInt } = require("../utils/validators");
const { serializeApplication } = require("../utils/serializers");

async function applyToJob(req, res) {
  try {
    const { jobId, name, email, address, qualification, collageName } = req.body;

    if (!jobId || !name || !email || !address || !qualification || !collageName) {
      return res.status(400).json({
        message:
          "jobId, name, email, address, qualification, and collageName are required"
      });
    }

    const parsedJobId = parsePositiveInt(jobId);
    if (!parsedJobId) {
      return res.status(400).json({ message: "Invalid job id" });
    }

    const normalizedName = String(name).trim();
    if (normalizedName.length < 2 || normalizedName.length > 60) {
      return res
        .status(400)
        .json({ message: "Name must be between 2 and 60 characters" });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(normalizedEmail)) {
      return res.status(400).json({ message: "Please provide a valid email" });
    }

    const normalizedAddress = String(address).trim();
    if (normalizedAddress.length < 5 || normalizedAddress.length > 250) {
      return res
        .status(400)
        .json({ message: "Address must be between 5 and 250 characters" });
    }

    const normalizedQualification = String(qualification).trim();
    if (normalizedQualification.length < 2 || normalizedQualification.length > 120) {
      return res
        .status(400)
        .json({ message: "Qualification must be between 2 and 120 characters" });
    }

    const normalizedCollageName = String(collageName).trim();
    if (normalizedCollageName.length < 2 || normalizedCollageName.length > 160) {
      return res
        .status(400)
        .json({ message: "Collage name must be between 2 and 160 characters" });
    }

    const job = await Job.findOne({ jobId: parsedJobId });
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    const application = await Application.create({
      jobId: parsedJobId,
      name: normalizedName,
      email: normalizedEmail,
      address: normalizedAddress,
      qualification: normalizedQualification,
      collageName: normalizedCollageName,
      applicantKey: normalizedEmail
    });

    return res.status(201).json({
      message: "Applied successfully",
      application: serializeApplication(application)
    });
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(200).json({
        message: "Application already submitted for this job",
        alreadyApplied: true
      });
    }

    return res.status(500).json({ message: "Failed to submit application" });
  }
}

async function getApplications(req, res) {
  try {
    const jobId = req.query.jobId ? parsePositiveInt(req.query.jobId) : null;
    const filter = jobId ? { jobId } : {};

    const applications = await Application.find(filter)
      .sort({ createdAt: -1 })
      .limit(50);

    return res.json(applications.map(serializeApplication));
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch applications" });
  }
}

module.exports = {
  applyToJob,
  getApplications
};

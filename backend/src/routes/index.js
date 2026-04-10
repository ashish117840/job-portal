const express = require("express");
const healthRoutes = require("./healthRoutes");
const jobsRoutes = require("./jobsRoutes");
const applicationsRoutes = require("./applicationsRoutes");
const feedbackRoutes = require("./feedbackRoutes");

const router = express.Router();

router.use(healthRoutes);
router.use(jobsRoutes);
router.use(applicationsRoutes);
router.use(feedbackRoutes);

module.exports = router;

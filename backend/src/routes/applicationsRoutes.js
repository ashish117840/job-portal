const express = require("express");
const {
  applyToJob,
  getApplications
} = require("../controllers/applicationsController");

const router = express.Router();

router.post("/apply", applyToJob);
router.get("/applications", getApplications);

module.exports = router;

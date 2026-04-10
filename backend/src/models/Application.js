const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    jobId: { type: Number, required: true },
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 60 },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      minlength: 6,
      maxlength: 120
    },
    address: { type: String, required: true, trim: true, minlength: 5, maxlength: 250 },
    qualification: { type: String, required: true, trim: true, minlength: 2, maxlength: 120 },
    collageName: { type: String, required: true, trim: true, minlength: 2, maxlength: 160 },
    applicantKey: { type: String, required: true, select: false }
  },
  { timestamps: true }
);

applicationSchema.index({ jobId: 1, applicantKey: 1 }, { unique: true });

module.exports = mongoose.model("Application", applicationSchema);

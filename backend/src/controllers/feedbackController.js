const Feedback = require("../models/Feedback");

async function submitFeedback(req, res) {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ message: "Feedback message is required" });
    }

    const normalizedMessage = String(message).trim();
    if (normalizedMessage.length < 5 || normalizedMessage.length > 1000) {
      return res
        .status(400)
        .json({ message: "Feedback must be between 5 and 1000 characters" });
    }

    await Feedback.create({ message: normalizedMessage });

    return res.status(201).json({ message: "Feedback submitted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to submit feedback" });
  }
}

module.exports = {
  submitFeedback
};

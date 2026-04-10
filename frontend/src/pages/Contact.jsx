import { useState } from "react";
import API from "../api";

function Contact() {
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmitFeedback = (event) => {
    event.preventDefault();

    const normalizedMessage = feedbackMessage.trim();
    if (!normalizedMessage) {
      setError("Please write your feedback before submitting.");
      setSuccess("");
      return;
    }

    setIsSubmitting(true);
    setError("");
    setSuccess("");

    API.post("/feedback", { message: normalizedMessage })
      .then((res) => {
        const successMessage = res.data?.message || "Feedback submitted successfully";
        setSuccess(successMessage);
        setFeedbackMessage("");
        window.alert(successMessage);
      })
      .catch((apiError) => {
        setError(apiError?.response?.data?.message || "Failed to submit feedback.");
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <section className="panel contact-panel">
      <h2>Contact QuantumIT</h2>
      <p>
        Have a partnership idea, product requirement, or hiring question? Reach out and
        our team will get back to you shortly.
      </p>

      <div className="contact-grid">
        <article className="contact-card">
          <h3>Email</h3>
          <p>hello@quantumit.example</p>
        </article>

        <article className="contact-card">
          <h3>Phone</h3>
          <p>+91 90000 00000</p>
        </article>

        <article className="contact-card">
          <h3>Office</h3>
          <p>Vikas Nagar, Kurji, Patna, State - Bihar, India, Pin - 800010</p>
        </article>
      </div>

      <div className="feedback-box">
        <h3>Share Your Feedback</h3>
        <p>We value your feedback. Tell us what we can improve.</p>

        <form className="feedback-form" onSubmit={handleSubmitFeedback}>
          <label htmlFor="feedback-message" className="input-label">
            Your Feedback
          </label>
          <textarea
            id="feedback-message"
            className="text-input feedback-textarea"
            placeholder="Write your feedback here..."
            value={feedbackMessage}
            onChange={(event) => {
              setFeedbackMessage(event.target.value);
              if (success) {
                setSuccess("");
              }
              if (error) {
                setError("");
              }
            }}
            disabled={isSubmitting}
          />
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit Feedback"}
          </button>

          {success ? <p className="status-text success">{success}</p> : null}
          {error ? <p className="status-text error">{error}</p> : null}
        </form>
      </div>
    </section>
  );
}

export default Contact;

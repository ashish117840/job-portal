import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api";
import { Link } from "react-router-dom";

function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [applied, setApplied] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [candidateName, setCandidateName] = useState("");
  const [candidateEmail, setCandidateEmail] = useState("");
  const [candidateAddress, setCandidateAddress] = useState("");
  const [candidateQualification, setCandidateQualification] = useState("");
  const [candidateCollageName, setCandidateCollageName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!message) {
      return undefined;
    }

    const timer = setTimeout(() => {
      setMessage("");
    }, 2500);

    return () => clearTimeout(timer);
  }, [message]);

  useEffect(() => {
    setIsLoading(true);
    API.get(`/jobs/${id}`)
      .then((res) => {
        setJob(res.data);
      })
      .catch(() => {
        setError("Job not found.");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [id]);

  const handleApply = () => {
    if (
      !candidateName.trim() ||
      !candidateEmail.trim() ||
      !candidateAddress.trim() ||
      !candidateQualification.trim() ||
      !candidateCollageName.trim()
    ) {
      setError("Please fill all fields before applying.");
      return;
    }

    setError("");
    setMessage("");
    setIsSubmitting(true);

    API.post("/apply", {
      jobId: id,
      name: candidateName.trim(),
      email: candidateEmail.trim(),
      address: candidateAddress.trim(),
      qualification: candidateQualification.trim(),
      collageName: candidateCollageName.trim()
    })
      .then((res) => {
        const successMessage = res.data.message || "Applied successfully";
        setMessage(successMessage);
        window.alert(successMessage);
        setApplied(true);
        setCandidateName("");
        setCandidateEmail("");
        setCandidateAddress("");
        setCandidateQualification("");
        setCandidateCollageName("");
      })
      .catch((apiError) => {
        setError(
          apiError?.response?.data?.message || "Failed to submit application."
        );
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  if (isLoading) return <p className="status-text">Loading...</p>;
  if (error && !job) return <p className="status-text error">{error}</p>;

  return (
    <section className="panel details-panel">
      {message ? <div className="toast-success">{message}</div> : null}

      <Link to="/dashboard" className="back-link">
        Back to listings
      </Link>

      <div className="details-layout">
        <article className="details-main">
          <h2>{job.title}</h2>
          <p>
            <strong>Location:</strong> {job.location}
          </p>
          <p>
            <strong>Wage:</strong> {job.wage}
          </p>
          <p className="job-description">{job.description}</p>
        </article>

        <aside className="apply-box">
          <h3>Apply for this role</h3>
          <div className="apply-fields">
            <label htmlFor="candidate-name" className="input-label">
              Name
            </label>
            <input
              id="candidate-name"
              type="text"
              value={candidateName}
              onChange={(event) => setCandidateName(event.target.value)}
              placeholder="Enter your full name"
              className="text-input"
              disabled={applied}
            />

            <label htmlFor="candidate-email" className="input-label">
              Email
            </label>
            <input
              id="candidate-email"
              type="email"
              value={candidateEmail}
              onChange={(event) => setCandidateEmail(event.target.value)}
              placeholder="Enter your email"
              className="text-input"
              disabled={applied}
            />

            <label htmlFor="candidate-address" className="input-label">
              Address
            </label>
            <textarea
              id="candidate-address"
              value={candidateAddress}
              onChange={(event) => setCandidateAddress(event.target.value)}
              placeholder="Enter your address"
              className="text-input text-area"
              disabled={applied}
            />

            <label htmlFor="candidate-qualification" className="input-label">
              Qualification
            </label>
            <input
              id="candidate-qualification"
              type="text"
              value={candidateQualification}
              onChange={(event) => setCandidateQualification(event.target.value)}
              placeholder="Enter your qualification"
              className="text-input"
              disabled={applied}
            />

            <label htmlFor="candidate-collage" className="input-label">
              Collage Name
            </label>
            <input
              id="candidate-collage"
              type="text"
              value={candidateCollageName}
              onChange={(event) => setCandidateCollageName(event.target.value)}
              placeholder="Enter your collage name"
              className="text-input"
              disabled={applied}
            />
          </div>

          <button
            className="btn btn-primary"
            onClick={handleApply}
            disabled={applied || isSubmitting}
          >
            {applied ? "Applied" : isSubmitting ? "Applying..." : "Apply"}
          </button>

          {error ? <p className="status-text error">{error}</p> : null}
        </aside>
      </div>
    </section>
  );
}

export default JobDetails;
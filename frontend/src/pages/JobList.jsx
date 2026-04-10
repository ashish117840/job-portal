import { useEffect, useState } from "react";
import API from "../api";
import { Link } from "react-router-dom";

function JobList() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setIsLoading(true);
    API.get("/jobs")
      .then((res) => {
        setJobs(res.data);
      })
      .catch(() => {
        setError("Unable to load jobs right now.");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const filteredJobs = jobs.filter((job) =>
    job.location.toLowerCase().includes(search.toLowerCase())
  );
  const locations = [...new Set(jobs.map((job) => job.location))];
  const skeletonItems = Array.from({ length: 6 }, (_, index) => index);

  return (
    <section className="panel">
      <div className="panel-head">
        <h2>Job Listings</h2>
        <p>{filteredJobs.length} role(s) available</p>
      </div>

      <div className="search-wrap">
        <input
          type="text"
          placeholder="Search by location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        <button className="btn btn-ghost" onClick={() => setSearch("")}>Clear</button>
      </div>

      <div className="chip-row">
        <button
          className={`chip ${search === "" ? "chip-active" : ""}`}
          onClick={() => setSearch("")}
        >
          All
        </button>
        {locations.map((location) => (
          <button
            key={location}
            className={`chip ${
              search.toLowerCase() === location.toLowerCase() ? "chip-active" : ""
            }`}
            onClick={() => setSearch(location)}
          >
            {location}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="job-grid" aria-hidden="true">
          {skeletonItems.map((item) => (
            <article key={item} className="job-card skeleton-card">
              <div className="skeleton-line skeleton-title" />
              <div className="skeleton-line" />
              <div className="skeleton-line" />
              <div className="skeleton-line skeleton-button" />
            </article>
          ))}
        </div>
      ) : error ? (
        <p className="status-text error">{error}</p>
      ) : filteredJobs.length === 0 ? (
        <p className="status-text">No jobs found for this location.</p>
      ) : (
        <div className="job-grid">
          {filteredJobs.map((job, index) => (
            <article key={job.id} className="job-card">
              <span className="card-tag">Role {index + 1}</span>
              <h3>{job.title}</h3>
              <p>
                <strong>Location:</strong> {job.location}
              </p>
              <p>
                <strong>Wage:</strong> {job.wage}
              </p>
              <p className="card-copy">Tap to read full role details and submit your application.</p>

              <Link to={`/job/${job.id}`} className="btn btn-secondary">
                View Details
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default JobList;
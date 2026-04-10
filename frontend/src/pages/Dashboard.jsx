import JobList from "./JobList";

function Dashboard() {
  return (
    <section>
      <div className="panel dashboard-intro">
        <h2>Hiring Dashboard</h2>
        <p>
          Browse open roles at QuantumIT and apply directly from the role details page.
        </p>
      </div>

      <JobList />
    </section>
  );
}

export default Dashboard;

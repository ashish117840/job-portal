import { Link } from "react-router-dom";
import founderImage from "../assets/Ashish10001.jpg";

function Home() {
  const services = [
    {
      title: "Product Engineering",
      description: "End-to-end web and SaaS product development from discovery to launch."
    },
    {
      title: "AI Automation",
      description: "Smart workflows, copilots, and business automation for faster operations."
    },
    {
      title: "Cloud & DevOps",
      description: "Secure, scalable infrastructure and CI/CD pipelines for reliable delivery."
    },
    {
      title: "UI/UX Strategy",
      description: "Human-centered design systems that improve adoption and conversion."
    }
  ];

  const clients = ["NovaFin", "ShopAxis", "MediPulse", "EduTrack", "FleetZen", "LegalNexus"];

  const companyDescription = [
    "QuantumIT is a forward-thinking technology company with over five years of industry experience, dedicated to delivering innovative and scalable digital solutions to businesses worldwide. Since its inception, QuantumIT has consistently focused on empowering organizations through cutting-edge technology, helping them streamline operations, enhance customer experiences, and achieve sustainable growth in an increasingly competitive digital landscape.",
    "Over the past five years, QuantumIT has successfully completed more than 150 projects across a diverse range of industries, including e-commerce, healthcare, education, finance, and enterprise solutions. This extensive portfolio reflects the company's strong technical expertise, commitment to quality, and ability to adapt to the unique needs of each client. With a customer base of over 60 satisfied clients, QuantumIT has built a reputation for reliability, transparency, and delivering projects on time and within budget.",
    "At the core of QuantumIT's success is its team of skilled professionals who specialize in modern technologies such as web development, mobile app development, cloud computing, artificial intelligence, and data-driven solutions. The company leverages popular technology stacks, including MERN (MongoDB, Express.js, React.js, Node.js), to build robust, high-performance applications tailored to client requirements. By staying up to date with the latest industry trends and innovations, QuantumIT ensures that its clients receive future-ready solutions that drive long-term success.",
    "QuantumIT takes a client-centric approach, working closely with businesses to understand their goals, challenges, and vision. From initial consultation and planning to development, deployment, and ongoing support, the company maintains clear communication and collaboration throughout the entire project lifecycle. This approach not only ensures high-quality outcomes but also fosters strong, long-lasting relationships with clients.",
   
  ];

  const [leadDescription, ...detailDescriptions] = companyDescription;

  return (
    <section className="panel home-panel">
      <span className="badge">Welcome to QuantumIT</span>
      <h2>QuantumIT - Company Description</h2>

      <div className="home-top-layout">
        <div className="home-company-description" aria-label="QuantumIT company description">
          <p className="home-copy home-lead">{leadDescription}</p>

          <div className="description-grid">
            {detailDescriptions.map((paragraph) => (
              <p key={paragraph} className="home-copy description-card">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <figure className="founder-card" aria-label="Founder profile">
          <img src={founderImage} alt="Ashish Kumar" className="founder-image" />
          <figcaption className="founder-name">Ashish Kumar Founder and CEO</figcaption>
        </figure>
      </div>

      <div className="home-stats">
        <article className="stat-card">
          <h3>5+</h3>
          <p>Years of industry experience</p>
        </article>
        <article className="stat-card">
          <h3>150+</h3>
          <p>Projects successfully completed</p>
        </article>
        <article className="stat-card">
          <h3>60+</h3>
          <p>Satisfied clients worldwide</p>
        </article>
      </div>

      <div className="home-actions">
        <Link to="/dashboard" className="btn btn-primary">
          Explore Jobs
        </Link>
        <Link to="/contact" className="btn btn-secondary">
          Contact Us
        </Link>
      </div>

      <div className="home-section">
        <h3>What QuantumIT Does</h3>
        <div className="services-grid">
          {services.map((service) => (
            <article key={service.title} className="service-card">
              <h4>{service.title}</h4>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="home-section">
        <h3>Trusted By Growth-Focused Teams</h3>
        <div className="logo-row" aria-label="Client logos">
          {clients.map((client) => (
            <span key={client} className="logo-pill">
              {client}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Home;

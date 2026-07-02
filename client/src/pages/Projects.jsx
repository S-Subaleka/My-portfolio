import { useEffect, useState } from 'react';
import { fetchProjects } from '../api';
import ProjectCard from '../components/ProjectCard';
import './Projects.css';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProjects()
      .then(setProjects)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="page projects-page">
      <div className="page-header">
        <h1>My Projects</h1>
        <p>A collection of work I've built — fetched from the database via the API</p>
      </div>

      {loading && <p className="status-message">Loading projects...</p>}
      {error && <p className="status-message error">Error: {error}</p>}

      {!loading && !error && (
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>
      )}

      {!loading && !error && projects.length === 0 && (
        <p className="status-message">No projects yet. Run the seed script to add sample data.</p>
      )}
    </section>
  );
}

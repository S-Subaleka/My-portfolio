import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-greeting">Hello, I'm</p>
        <h1 className="hero-name">SUBALEKA</h1>
        <h2 className="hero-title">Full-Stack Developer</h2>
        <p className="hero-description">
          I build modern web applications with React, Node.js, and MongoDB.
          Passionate about creating clean, user-friendly experiences.
        </p>
        <div className="hero-actions">
          <Link to="/projects" className="btn btn-primary">
            View My Work
          </Link>
          <Link to="/contact" className="btn btn-secondary">
            Get In Touch
          </Link>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-circle"></div>
        <div className="hero-circle hero-circle-2"></div>
      </div>
    </section>
  );
}

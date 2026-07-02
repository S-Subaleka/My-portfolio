import './About.css';

const skills = [
  { category: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React', 'Responsive Design'] },
  { category: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'Authentication'] },
  { category: 'Database', items: ['MongoDB', 'Mongoose', 'PostgreSQL', 'MySQL'] },
  { category: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Vercel'] },
];

export default function About() {
  return (
    <section className="page about-page">
      <div className="page-header">
        <h1>About Me</h1>
        <p>Get to know me and my skills</p>
      </div>

      <div className="about-content">
        <div className="about-text">
          <h2>Who I Am</h2>
          <p>
            I'm a passionate full-stack developer with a love for building things that live on
            the internet. My interest in web development started when I decided to create my
            first website — and I've been hooked ever since.
          </p>
          <p>
            I enjoy turning complex problems into simple, beautiful, and intuitive solutions.
            When I'm not coding, you can find me exploring new technologies, contributing to
            open-source projects, or learning something new.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((group) => (
            <div key={group.category} className="skill-card">
              <h3>{group.category}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

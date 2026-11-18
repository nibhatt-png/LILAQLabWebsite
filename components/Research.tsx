const projects = [
  {
    title: "Air filtering device",
    summary: "[One-line summary of the device and what it does.]",
  },
  {
    title: "Air quality behavioral study",
    summary: "[One-line summary of the behavioral study.]",
  },
  {
    title: "Air quality measurement",
    summary: "[One-line summary of the measurement work.]",
  },
  {
    title: "Focus groups on air quality",
    summary: "What HMC students know about air quality, and what would change how they act on it.",
  },
];

export default function Research() {
  return (
    <section id="projects" className="container research">
      <div className="section-head">
        <h2>Research</h2>
        <a href="#projects">All projects</a>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <a key={project.title} href="#projects" className="project">
            <span className="project-body">
              <span className="project-title">{project.title}</span>
              <span className="project-more">
                <span>
                  <span className="project-summary">{project.summary}</span>
                  <span className="project-link">Learn more →</span>
                </span>
              </span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  const projects = [
    { title: "Portfolio Website", desc: "Personal portfolio built with React." },
    { title: "Todo App", desc: "Task manager using React hooks." },
    { title: "E-commerce UI", desc: "Frontend store interface with cart feature." },
  ];

  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="project-list">
        {projects.map((p, i) => (
          <div key={i} className="project-card">
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
export default Projects;

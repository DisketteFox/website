import ProjectList from "../components/project-list";

export default function Projects() {
  return (
    <main>
      <section className="projects projects-page" aria-labelledby="projects-title">
        <h1 id="projects-title">Projects</h1>
        <ProjectList />
      </section>
    </main>
  );
}
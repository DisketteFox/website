import Link from "next/link";
import ProjectList from "./components/project-list";

export default function Home() {
  return (
    <main className="home-page">
      <section className="intro home-intro" aria-labelledby="intro-title">
        <h1 id="intro-title">
          Hi, I’m <Link href="/about">Daniel</Link>
        </h1>
        <p className="about-role">Full-stack developer</p>
        <p className="home-summary">
          I build practical software across the web and other platforms, including an open-source projects like Madrid Transport and a Rust download manager.
        </p>
        <div className="home-actions">
          <Link className="home-action home-action-primary" href="/projects">Explore my projects</Link>
          <Link className="home-action" href="/about">More about me</Link>
        </div>
      </section>

      <section className="projects home-projects" id="projects" aria-labelledby="projects-title">
        <div className="home-section-heading">
          <h2 id="projects-title">Featured Projects</h2>
          <Link href="/projects">All projects <span aria-hidden="true">↗</span></Link>
        </div>
        <ProjectList featuredOnly />
      </section>

      <section className="home-about" aria-labelledby="home-about-title">
        <div>
          <p className="home-eyebrow">A little about me</p>
          <h2 id="home-about-title">Learning, building, and contributing</h2>
        </div>
        <div className="home-about-copy">
          <p>
            I studied Multiplatform Application Development (DAM) and Web Application Development (DAW). I’m also part of a Repair Café group and EDW Radio.
          </p>
          <Link className="home-text-link" href="/about">Read more about me <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="home-contact" aria-labelledby="home-contact-title">
        <div>
          <p className="home-eyebrow">Contact</p>
          <h2 id="home-contact-title">Have a question?</h2>
        </div>
        <a href="mailto:contact@diskettefox.dev">contact@diskettefox.dev</a>
      </section>
    </main>
  );
}

import Image from "next/image";
import { publicAsset } from "../lib/public-asset";

type Project = {
  name: string;
  description?: string;
  href: string;
  image?: string;
};

const featuredProjects: Project[] = [
  {
    name: "Madrid Transport",
    description: "EMT buses open source app",
    href: "https://github.com/DisketteFox/madrid-transport",
    image: "/madrid-transport-logo.png",
  },
  {
    name: "EDW Radio website",
    description: "Electro Dance World Radio website, built with Next.js.",
    href: "https://github.com/ElectroDanceWorld-Radio/edwradio-website",
    image: "/edw-radio-image.jpg",
  },
  {
    name: "Downloads Manager",
    description: "Download and backup manager made with Rust.",
    href: "https://github.com/DisketteFox/downloads-manager",
    image: "/downloads-manager-icon.png",
  },
];

const otherProjects: Project[] = [
  {
    name: "Website",
    description: "This website :P",
    href: "https://github.com/DisketteFox/website",
  },
  {
    name: "No 'Window is ready'",
    description: "A GNOME extension to remove ‘Window is ready’.",
    href: "https://github.com/DisketteFox/no-window-is-ready",
  },
  {
    name: "Biblioteca Digital",
    description: "A digital library website made with FastAPI.",
    href: "https://github.com/DisketteFox/biblioteca-digital",
  },
  {
    name: "Game Store",
    description: "PHP game store template.",
    href: "https://github.com/DisketteFox/game-store",
  },
  {
    name: "PyIM",
    description: "Python instant messaging app.",
    href: "https://github.com/DisketteFox/pyim",
    image: "/pyim-logo.png",
  },
  {
    name: "Movie Frontend Template",
    description: "A PHP movie store frontend template.",
    href: "https://github.com/DisketteFox/movie-frontend-template",
  },
  {
    name: "Task Manager",
    description: "A to-do list API made with Spring Boot and MongoDB.",
    href: "https://github.com/DisketteFox/TaskManager",
  },
  {
    name: "Simple Calc",
    description: "Just a simple Android calculator.",
    href: "https://github.com/DisketteFox/Simple-Calc",
    image: "/simple-calc-logo.png",
  },
  {
    name: "Mortem",
    description: "An inverted pixel-horror game.",
    href: "https://github.com/DisketteFox/mortem",
    image: "/mortem-logo.png",
  },
];

function ProjectEntries({
  projects,
  cardLayout = false,
}: {
  projects: Project[];
  cardLayout?: boolean;
}) {
  return (
    <ul className={cardLayout ? "project-grid" : undefined}>
      {projects.map((project) => (
        <li key={project.name}>
          <a
            className={cardLayout ? "project-card" : "project-feature"}
            href={project.href}
            target="_blank"
            rel="noreferrer"
          >
            {cardLayout ? (
              <>
                <span className="project-card-topline">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </span>
                <span className="project-card-art" aria-hidden="true">
                  {project.image ? (
                    <Image
                      className="project-card-image"
                      src={publicAsset(project.image)}
                      alt=""
                      width={64}
                      height={64}
                    />
                  ) : (
                    <span className="project-card-mark">
                      {project.name.charAt(0)}
                    </span>
                  )}
                </span>
              </>
            ) : (
              <>
                {project.image && (
                  <Image
                    className="project-logo"
                    src={publicAsset(project.image)}
                    alt=""
                    width={56}
                    height={56}
                  />
                )}
                {!project.image && (
                  <span className="project-logo" aria-hidden="true" />
                )}
              </>
            )}
            <span className={cardLayout ? "project-card-copy" : "project-copy"}>
              <span className={cardLayout ? "project-card-title" : "project-title"}>
                {project.name}
              </span>
              {project.description && (
                <span className={cardLayout ? "project-card-description" : "project-description"}>
                  {project.description}
                </span>
              )}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function ProjectList({ featuredOnly = false }: { featuredOnly?: boolean }) {
  if (featuredOnly) {
    return <ProjectEntries projects={featuredProjects} cardLayout />;
  }

  const projectGroups = [
    {
      id: "featured-projects",
      title: "Featured Projects",
      projects: featuredProjects,
    },
    {
      id: "more-projects",
      title: "More Projects",
      projects: otherProjects,
    },
  ];

  return (
    <div className="project-groups">
      {projectGroups.map(({ id, title, projects }) => (
        <section className="project-group about-section" key={id} aria-labelledby={id}>
          <div className="section-heading">
            <h2 id={id}>{title}</h2>
          </div>
          <ProjectEntries projects={projects} cardLayout />
        </section>
      ))}
    </div>
  );
}
import Image from "next/image";
import { publicAsset } from "../lib/public-asset";

const competenceGroups = [
  ["Programming Languages", [
    { name: "Java", icon: "java/java-original" },
    { name: "Kotlin", icon: "kotlin/kotlin-original" },
    { name: "Python", icon: "python/python-original" },
    { name: "Rust", icon: "rust/rust-original" },
  ]],
  ["Web Languages", [
    { name: "HTML", icon: "html5/html5-original" },
    { name: "CSS", icon: "css3/css3-original" },
    { name: "JavaScript", icon: "javascript/javascript-original" },
    { name: "TypeScript", icon: "typescript/typescript-original" },
    { name: "Node.js", icon: "nodejs/nodejs-original" },
    { name: "Markdown", icon: "markdown/markdown-original" },
    { name: "PHP", icon: "php/php-original" },
  ]],
  ["Frameworks", [
    { name: "Angular", icon: "angular/angular-original" },
    { name: "React", icon: "react/react-original" },
    { name: "Spring", icon: "spring/spring-original" },
    { name: "Django", icon: "django/django-plain" },
    { name: "Android Studio", icon: "androidstudio/androidstudio-original" },
    { name: "Next.js", icon: "nextjs/nextjs-original" },
    { name: "FastAPI", icon: "fastapi/fastapi-original" },
  ]],
  ["Databases", [
    { name: "MySQL", icon: "mysql/mysql-original" },
    { name: "SQLite", icon: "sqlite/sqlite-original" },
    { name: "MongoDB", icon: "mongodb/mongodb-original" },
  ]],
  ["Operating Systems", [
    { name: "Linux", icon: "linux/linux-original" },
    { name: "Debian", icon: "debian/debian-original" },
    { name: "Arch", icon: "archlinux/archlinux-original" },
    { name: "Windows", icon: "windows8/windows8-original" },
  ]],
  ["Tools", [
    { name: "Git", icon: "git/git-original" },
    { name: "Figma", icon: "figma/figma-original" },
    { name: "Bash", icon: "bash/bash-original" },
    { name: "PowerShell", icon: "powershell/powershell-original" },
    { name: "Postman", icon: "postman/postman-original" },
  ]],
  ["IDEs", [
    { name: "VSCodium", icon: "vscode/vscode-original" },
    { name: "IntelliJ IDEA", icon: "intellij/intellij-original" },
    { name: "PyCharm", icon: "pycharm/pycharm-original" },
    { name: "PhpStorm", icon: "phpstorm/phpstorm-original" },
    { name: "WebStorm", icon: "webstorm/webstorm-original" },
  ]],
  ["Other", [
    { name: "Bevy", icon: "https://cdn.simpleicons.org/bevy" },
    { name: "libGDX", icon: "libgdx/libgdx-original" },
    { name: "Raspberry Pi", icon: "raspberrypi/raspberrypi-original" },
    { name: "Arduino", icon: "arduino/arduino-original" },
    { name: "Photoshop", icon: "photoshop/photoshop-original" },
  ]],
] as const;

const qualifications = [
  { title: "Spanish Baccalaureate", detail: "Bachillerato" },
  {
    title: "Multiplatform Application Development",
    detail: "Vocational training · DAM",
  },
  {
    title: "Web Application Development",
    detail: "Vocational training · DAW",
  },
] as const;

const courses = [
  "Robotic Arm Creation",
  "3D Printing",
  "Laser Cutting",
  "CNC Machining for Robotics",
] as const;

export default function About() {
  return (
    <main>
      <section className="about about-page" aria-labelledby="about-title">
        <h1 id="about-title">About Me</h1>
        <article className="about-card">
          <div className="about-profile">
            <Image
              className="about-profile-image"
              src={publicAsset("/profile.png")}
              alt="DisketteFox"
              width={1024}
              height={1024}
              priority
            />
            <nav className="about-links" aria-label="Contact and profiles">
              <a className="about-link" href="mailto:diskettefox@outlook.com">
                <svg className="about-link-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3.75 6.75h16.5v10.5H3.75z" />
                  <path d="m4.5 7.5 7.5 6 7.5-6" />
                </svg>
                Email
              </a>
              <a
                className="about-link"
                href="https://codeberg.org/DisketteFox"
                target="_blank"
                rel="noreferrer"
              >
                <svg className="about-link-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.73 2.63 1.23 3.27.94.1-.73.39-1.23.71-1.52-2.5-.28-5.13-1.25-5.13-5.58 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.16a10.8 10.8 0 0 1 5.64 0c2.15-1.46 3.1-1.16 3.1-1.16.62 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.34-2.63 5.3-5.14 5.58.4.35.77 1.04.77 2.1v3.09c0 .3.2.64.78.53A11.25 11.25 0 0 0 12 .75Z" />
                </svg>
                GitHub
              </a>
              <a
                className="about-link"
                href="https://es.wikipedia.org/wiki/Usuario:DisketteFox"
                target="_blank"
                rel="noreferrer"
              >
                <svg className="about-link-icon" viewBox="0 0 128 128" aria-hidden="true">
                  <path d="M 120.85,29.21 C 120.85,29.62 120.72,29.99 120.47,30.33 C 120.21,30.66 119.94,30.83 119.63,30.83 C 117.14,31.07 115.09,31.87 113.51,33.24 C 111.92,34.6 110.29,37.21 108.6,41.05 L 82.8,99.19 C 82.63,99.73 82.16,100 81.38,100 C 80.77,100 80.3,99.73 79.96,99.19 L 65.49,68.93 L 48.85,99.19 C 48.51,99.73 48.04,100 47.43,100 C 46.69,100 46.2,99.73 45.96,99.19 L 20.61,41.05 C 19.03,37.44 17.36,34.92 15.6,33.49 C 13.85,32.06 11.4,31.17 8.27,30.83 C 8,30.83 7.74,30.69 7.51,30.4 C 7.27,30.12 7.15,29.79 7.15,29.42 C 7.15,28.47 7.42,28 7.96,28 C 10.22,28 12.58,28.1 15.05,28.3 C 17.34,28.51 19.5,28.61 21.52,28.61 C 23.58,28.61 26.01,28.51 28.81,28.3 C 31.74,28.1 34.34,28 36.6,28 C 37.14,28 37.41,28.47 37.41,29.42 C 37.41,30.36 37.24,30.83 36.91,30.83 C 34.65,31 32.87,31.58 31.57,32.55 C 30.27,33.53 29.62,34.81 29.62,36.4 C 29.62,37.21 29.89,38.22 30.43,39.43 L 51.38,86.74 L 63.27,64.28 L 52.19,41.05 C 50.2,36.91 48.56,34.23 47.28,33.03 C 46,31.84 44.06,31.1 41.46,30.83 C 41.22,30.83 41,30.69 40.78,30.4 C 40.56,30.12 40.45,29.79 40.45,29.42 C 40.45,28.47 40.68,28 41.16,28 C 43.42,28 45.49,28.1 47.38,28.3 C 49.2,28.51 51.14,28.61 53.2,28.61 C 55.22,28.61 57.36,28.51 59.62,28.3 C 61.95,28.1 64.24,28 66.5,28 C 67.04,28 67.31,28.47 67.31,29.42 C 67.31,30.36 67.15,30.83 66.81,30.83 C 62.29,31.14 60.03,32.42 60.03,34.68 C 60.03,35.69 60.55,37.26 61.6,39.38 L 68.93,54.26 L 76.22,40.65 C 77.23,38.73 77.74,37.11 77.74,35.79 C 77.74,32.69 75.48,31.04 70.96,30.83 C 70.55,30.83 70.35,30.36 70.35,29.42 C 70.35,29.08 70.45,28.76 70.65,28.46 C 70.86,28.15 71.06,28 71.26,28 C 72.88,28 74.87,28.1 77.23,28.3 C 79.49,28.51 81.35,28.61 82.8,28.61 C 83.84,28.61 85.38,28.52 87.4,28.35 C 89.96,28.12 92.11,28 93.83,28 C 94.23,28 94.43,28.4 94.43,29.21 C 94.43,30.29 94.06,30.83 93.32,30.83 C 90.69,31.1 88.57,31.83 86.97,33.01 C 85.37,34.19 83.37,36.87 80.98,41.05 L 71.26,59.02 L 84.42,85.83 L 103.85,40.65 C 104.52,39 104.86,37.48 104.86,36.1 C 104.86,32.79 102.6,31.04 98.08,30.83 C 97.67,30.83 97.47,30.36 97.47,29.42 C 97.47,28.47 97.77,28 98.38,28 C 100.03,28 101.99,28.1 104.25,28.3 C 106.34,28.51 108.1,28.61 109.51,28.61 C 111,28.61 112.72,28.51 114.67,28.3 C 116.7,28.1 118.52,28 120.14,28 C 120.61,28 120.85,28.4 120.85,29.21 z" />
                </svg>
                Wikipedia
              </a>
            </nav>
          </div>
          <div className="about-details">
            <h1 className="about-name">Daniel Martínez</h1>
            <p className="about-role">Full-stack developer</p>
            <p className="about-description">
              I build practical software across the web and other platforms, including an open-source projects like Madrid Transport and a Rust download manager.
            </p>
          </div>
        </article>
        <div className="about-sections">
          <section className="about-section education" aria-labelledby="education-title">
            <div className="section-heading">
              <h2 id="education-title">Professional Education</h2>
            </div>
            <div className="education-grid">
              {qualifications.map(({ title, detail }) => (
                <article className="education-card" key={title}>
                  <div className="education-card-heading">
                    <svg className="education-icon" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="m2.5 9 9.5-5 9.5 5-9.5 5-9.5-5Z" />
                      <path d="M6.5 11.2v4.3c3.4 2.4 7.6 2.4 11 0v-4.3M21.5 9v6" />
                    </svg>
                    <p className="education-detail">{detail}</p>
                  </div>
                  <h3>{title}</h3>
                </article>
              ))}
            </div>
          </section>

          <section className="about-section experience" aria-labelledby="experience-title">
            <div className="section-heading">
              <h2 id="experience-title">Experience &amp; Community</h2>
            </div>
            <div className="experience-grid">
              <article className="experience-card experience-internship">
                <div className="experience-card-heading">
                  <p className="experience-marker">03 <span>months</span></p>
                  <Image
                    className="experience-logo"
                    src={publicAsset("/mpforall.png")}
                    alt=""
                    width={56}
                    height={56}
                  />
                </div>
                <p className="experience-type">Internship</p>
                <h3>
                  <a href="https://www.mpforall.com/en/" target="_blank" rel="noreferrer">
                    Mpforall
                  </a>
                </h3>
                <p>Completed a three-month internship.</p>
              </article>
              <article className="experience-card experience-award">
                <div>
                  <p className="experience-marker">03 <span>years</span></p>
                  <p className="experience-type">Wikipedia contributor</p>
                  <h3>Writing for Wikipedia</h3>
                  <p>Wikipedia contributor for three years.</p>
                </div>
                <div className="award-note">
                  <div className="award-heading">
                    <span className="award-mark" aria-hidden="true">★</span>
                    <p>Contest winner</p>
                  </div>
                  <a
                      href="https://es.wikipedia.org/wiki/Wikipedia:Wikiconcurso/Wiki_por_los_Derechos_Humanos_2023/Premios"
                      target="_blank"
                      rel="noreferrer"
                  >
                    Al mejor artículo sobre biodiversidad <span>#WikiDDHH23</span>
                  </a>
                </div>
              </article>
              <article className="experience-card experience-active">
                <div className="experience-card-heading">
                  <p className="experience-marker experience-marker-word">Since 2026</p>
                  <Image
                    className="experience-logo"
                    src={publicAsset("/repaircafe.png")}
                    alt=""
                    width={56}
                    height={56}
                  />
                </div>
                <p className="experience-type">Community</p>
                <h3>
                  <a href="https://www.repaircafe.org/es/" target="_blank" rel="noreferrer">
                    Repair Café
                  </a>
                </h3>
                <p>Member of a Repair Café group since June 2026.</p>
              </article>
              <article className="experience-card experience-active">
                <div className="experience-card-heading">
                  <p className="experience-marker experience-marker-word">Since 2026</p>
                  <Image
                    className="experience-logo"
                    src={publicAsset("/edw-radio-image.jpg")}
                    alt=""
                    width={56}
                    height={56}
                  />
                </div>
                <p className="experience-type">Community</p>
                <h3>
                  <a href="https://edwradio.com" target="_blank" rel="noreferrer">
                    EDW Radio
                  </a>
                </h3>
                <p>Member of EDW Radio.</p>
              </article>
            </div>
          </section>

          <section className="about-section competences" aria-labelledby="competences-title">
            <div className="section-heading">
              <h2 id="competences-title">Competences</h2>
            </div>
            <div className="competence-grid">
              {competenceGroups.map(([category, technologies]) => (
                <article className="competence-card" key={category}>
                  <div className="competence-card-heading">
                    <h3>{category}</h3>
                  </div>
                  <div className="competence-tags">
                    {technologies.map(({ name, icon }) => (
                      <span className="competence-icon" key={name} title={name}>
                        <Image
                          src={icon.startsWith("https://")
                            ? icon
                            : `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon}.svg`}
                          alt={`${name} icon`}
                          width={30}
                          height={30}
                          unoptimized
                        />
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="about-section courses" aria-labelledby="courses-title">
            <div className="section-heading">
              <h2 id="courses-title">Courses</h2>
            </div>
            <div className="course-grid">
              {courses.map((course) => (
                <article className="course-card" key={course}>
                  <p className="course-hours">40<span>hours</span></p>
                  <h3>{course}</h3>
                  <p className="course-accreditation">
                    Community of Madrid
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
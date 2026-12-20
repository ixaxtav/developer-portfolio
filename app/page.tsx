import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import profile from "@/content/profile.json";
import { projects } from "@/lib/projects";
import { Icon } from "./components/Icon";
import { PaperPlane } from "./components/PaperPlane";
import { ProjectArt } from "./components/ProjectArt";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <main id="main-content">
      <section className="hero page-width" aria-labelledby="intro-title">
        <div className="intro">
          <h1 id="intro-title">
            Hello, world.
            <br />
            I’m <strong>Ixax.</strong>
          </h1>
          <p className="hero-copy">
            As a <b>lead full-stack developer</b> at {profile.jobs[0].company},
            I build the tools that help customers apply for debt relief and find
            a provider.
          </p>
          <p className="hero-meta">
            <Icon name="pin" /> {profile.location} · Open to U.S. relocation
          </p>
          <div className="hero-actions">
            <a className="button" href="#work">
              See my work <Icon name="down" />
            </a>
            <a className="link" href="/resume.pdf">
              Résumé (PDF) <Icon name="external" />
            </a>
          </div>
        </div>
        <div className="portrait">
          <Image
            src="/avatar.jpg"
            alt="Illustration of Ixax Tavarez smiling with a yellow coffee mug"
            width={800}
            height={800}
            preload
            unoptimized
          />
          <svg
            className="annotation"
            viewBox="0 0 460 440"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              className="pointer"
              d="M-83 140C-49 78 8 67 10 97C12 123 -36 119 -17 82C-4 57 23 45 75 53M53 38L77 53L54 65"
            />
            <path
              fill="var(--highlight)"
              d="M393 16Q393 55 429 56Q393 58 393 97Q391 58 357 56Q391 54 393 16Z"
            />
            <path
              fill="currentColor"
              d="M438 5Q438 23 454 24Q438 25 438 43Q437 25 422 24Q437 23 438 5Z"
            />
            <path d="M21 351L-2 360M34 370L9 396M54 386L44 414" />
          </svg>
        </div>
      </section>

      <section
        id="work"
        className="page-width section"
        aria-labelledby="work-title"
      >
        <h2 id="work-title" className="section-title">
          Selected work
        </h2>
        <div className="columns projects">
          {projects.map((project) => (
            <article key={project.slug}>
              <ProjectArt slug={project.slug} />
              <p className="meta">
                {project.company} ({project.period})
              </p>
              <h3>{project.title}</h3>
              <p>{project.intro}</p>
              <ul
                className="tags"
                aria-label={`${project.company} technologies`}
              >
                {project.stack.slice(0, 4).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link
                className="link"
                href={`/work/${project.slug}`}
                aria-label={`Read case study for ${project.company}`}
              >
                Read case study <Icon name="external" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section
        id="experience"
        className="page-width section"
        aria-labelledby="experience-title"
      >
        <div className="section-head">
          <h2 id="experience-title" className="section-title">
            Work experience
          </h2>
          <a className="link" href="/resume.pdf">
            Full résumé (PDF)
          </a>
        </div>
        <div className="columns jobs">
          {profile.jobs.map((job) => (
            <article key={job.company}>
              <h3>{job.company}</h3>
              {job.progression ? (
                <ul className="meta job-progression">
                  {job.progression.split("; ").map((step) => (
                    <li key={step}>
                      {step.split(", ").map((part) => (
                        <span key={part}>{part}</span>
                      ))}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="meta">
                  {job.title}
                  <br />
                  {job.period}
                </p>
              )}
              <p>{job.summary}</p>
              {job.company === "JobCore Talent" && (
                <p className="meta">
                  React employer tools, Django/PostgreSQL APIs, payroll
                  corrections, and React Native worker features.
                </p>
              )}
            </article>
          ))}
        </div>
      </section>

      <section
        className="page-width section approach"
        aria-labelledby="approach-title"
      >
        <h2 id="approach-title">
          The <span className="marked">details</span> are the work.
        </h2>
        <div>
          <p>
            I look for the slow request, the unexpected response, and the
            workflow that takes one click too many.
          </p>
          <p>
            Sometimes the fix is a clearer interface. At AllClear.ai, it meant
            batching qualification checks and cutting repeated writes to
            Firestore. At DataRemote, it meant showing device status as events
            arrived.
          </p>
        </div>
      </section>

      <section className="page-width section" aria-labelledby="skills-title">
        <h2 id="skills-title" className="section-title">
          Skills
        </h2>
        <div className="columns skills">
          {profile.skills.map((group) => (
            <div key={group.label}>
              <h3>{group.label}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="meta education">{profile.education}</p>
      </section>

      <section
        className="page-width section"
        aria-labelledby="side-projects-title"
      >
        <h2 id="side-projects-title" className="section-title">
          Side projects
        </h2>
        <ul className="side-projects">
          <li>
            <a className="link" href="https://jobbier.vercel.app">
              Jobbier <Icon name="external" />
            </a>{" "}
            <span>
              A job tracker I built for friends, from saved listings to offers.
              Next.js, TypeScript, PostgreSQL.
            </span>{" "}
            <a
              className="link"
              href="https://github.com/ixaxtav/jobbier"
              aria-label="Jobbier source code"
            >
              Source
            </a>
          </li>
          <li>
            <a className="link" href="https://link-sprout.web.app">
              Link Sprout <Icon name="external" />
            </a>{" "}
            <span>
              A single home for professional links. SvelteKit, TypeScript,
              Tailwind CSS, Firebase.
            </span>{" "}
            <a
              className="link"
              href="https://github.com/ixaxtav/link-sprout"
              aria-label="Link Sprout source code"
            >
              Source
            </a>
          </li>
        </ul>
      </section>

      <section id="contact" className="contact" aria-labelledby="contact-title">
        <div className="page-width contact-content">
          <div>
            <h2 id="contact-title" className="section-title">
              Contact
            </h2>
            <p className="contact-lead">
              Have a role, a product, or a difficult problem in mind? Let’s
              talk.
            </p>
            <div className="contact-links">
              <a
                className="button button-light"
                href={`mailto:${profile.email}`}
              >
                {profile.email}
              </a>
              <a className="link" href={profile.linkedin}>
                LinkedIn
              </a>
            </div>
          </div>
          <PaperPlane />
        </div>
      </section>
    </main>
  );
}

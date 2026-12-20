import Link from "next/link";
import profile from "@/content/profile.json";
import { Icon } from "./Icon";

export function SiteHeader() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="masthead page-width">
        <Link className="wordmark" href="/" aria-label="Ixax Tavarez, home">
          <svg viewBox="0 0 44 36" aria-hidden="true" width="44" height="36">
            <circle cx="22" cy="18" r="17" fill="var(--highlight)" />
            <path
              d="M12 10 3 18l9 8M32 10l9 8-9 8M26 5l-8 26"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.5"
            />
          </svg>
          {profile.name}
        </Link>
        <nav aria-label="Main navigation">
          <Link className="link" href="/#work">
            Work
          </Link>
          <Link className="link" href="/#experience">
            Experience
          </Link>
          <a className="link" href="/resume.pdf">
            Résumé
          </a>
          <Link className="link" href="/#contact">
            Contact
          </Link>
        </nav>
        <a
          className="link handle"
          href={profile.github}
          aria-label="@ixaxtav on GitHub"
        >
          @ixaxtav <Icon name="external" />
        </a>
      </header>
    </>
  );
}

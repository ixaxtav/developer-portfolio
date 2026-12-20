import Link from "next/link";
import { PaperPlane } from "./components/PaperPlane";

export default function NotFound() {
  return (
    <main id="main-content" className="page-width not-found">
      <div>
        <p className="meta">
          <span className="marked">404</span>
        </p>
        <h1>
          This page didn’t
          <br />
          make the cut.
        </h1>
        <p>
          The link may have changed. There’s still plenty of work to explore.
        </p>
        <Link className="button" href="/">
          Back to the home page
        </Link>
      </div>
      <PaperPlane />
    </main>
  );
}

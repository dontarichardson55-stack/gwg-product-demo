import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { Link } from "react-router";
import { Brand } from "./DesignStudy";

/**
 * Destination for links that point at signed-in or backend-backed surfaces.
 *
 * The demo has no Convex deployment, so instead of routing these CTAs back to
 * the landing page (which made the buttons look broken), each one lands here:
 * a real page that says what the surface is and where the visitor can go
 * instead. The guest walkthrough is the one interactive surface in the demo.
 */
export default function DemoNotice({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body: string;
}) {
  return (
    <div className="fieldwork fw-app">
      <header className="fw-appbar">
        <div className="fw-appbar__left">
          <Link to="/" className="fw-appbar__brand" aria-label="GWG home">
            <Brand size={25} />
          </Link>
          <div className="fw-appbar__context">
            <b>Fracht Group</b>
            <i />
            <span>Guest workspace</span>
          </div>
        </div>
        <div className="fw-appbar__right">
          <span className="fw-appbar__session">Product demo / sample data</span>
          <Link className="fw-appbar__exit" to="/">
            Exit <X />
          </Link>
        </div>
      </header>

      <main className="fw-shell fw-notice">
        <p className="fw-kicker">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="fw-notice__body">{body}</p>

        <div className="fw-notice__actions">
          <Link className="fw-button" to="/guest">
            Take the guest walkthrough <ArrowRight />
          </Link>
          <Link className="fw-textlink" to="/">
            <ArrowLeft /> Back to the landing page
          </Link>
        </div>

        <p className="fw-notice__foot">
          Self-guided demo · no sign-in · no customer records · illustrative preview
        </p>
      </main>
    </div>
  );
}

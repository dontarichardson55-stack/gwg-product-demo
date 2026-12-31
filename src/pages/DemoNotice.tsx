import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { GwgLogo } from "@/components/gwg/bits";
import "../gwg-landing.css";

/**
 * Destination for links that point at signed-in or backend-backed surfaces.
 *
 * The demo has no Convex deployment, so instead of routing these CTAs back to
 * the landing page (which made the buttons look broken), each one lands here:
 * a real page that says what the surface is and where the visitor can go
 * instead. The page uses the public capability-record system rather than the
 * customer-workspace shell, so following a notice CTA does not leave the new design.
 */
export default function DemoNotice({
  eyebrow,
  title,
  body,
  actionHref,
  actionLabel,
}: {
  eyebrow: string;
  title: string;
  body: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="gwg26 gwl-notice">
      <header className="gwl-notice__bar">
        <div className="gwl-shell gwl-notice__inner">
          <Link to="/" className="gwl-brand" aria-label="Pyxis home">
            <GwgLogo size={30} className="gwl-brand__mark" />
            <span className="gwl-brand__type">
              <strong>Pyxis</strong>
              <small>Workforce development infrastructure</small>
            </span>
          </Link>
          <Link to="/" className="gwl-textlink">
            Back to overview
          </Link>
        </div>
      </header>

      <main className="gwl-shell gwl-notice__main">
        <span className="gwl-label">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{body}</p>

        <div className="gwl-notice__actions">
          <Link className="gwl-btn" to={actionHref ?? "/"}>
            {actionHref ? null : <ArrowLeft size={14} strokeWidth={1.8} aria-hidden="true" />}
            {actionHref ? actionLabel ?? "Open the sample workspace" : "Back to the overview"}
          </Link>
          <Link className="gwl-textlink" to={actionHref ? "/" : "/guest"}>
            {actionHref ? "Back to the overview" : "Open the sample classroom"}
            <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </div>

        <p className="gwl-notice__foot">
          Self-guided sample · no sign-in · no customer records · illustrative preview
        </p>
      </main>
    </div>
  );
}

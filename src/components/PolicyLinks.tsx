import { Link } from "@tanstack/react-router";

export const PREPLIRA_SUPPORT_EMAIL = "preplirasat@gmail.com";

export function PolicyLinks() {
  return (
    <nav
      aria-label="Policies and contact"
      className="flex flex-wrap justify-center gap-x-4 gap-y-2"
    >
      <Link to="/about" className="underline">
        About
      </Link>
      <Link to="/pro" className="underline">
        Pro pricing
      </Link>
      <Link to="/terms" className="underline">
        Terms of Service
      </Link>
      <Link to="/privacy" className="underline">
        Privacy Policy
      </Link>
      <Link to="/refund-policy" className="underline">
        Refund Policy
      </Link>
      {PREPLIRA_SUPPORT_EMAIL && (
        <a href={`mailto:${PREPLIRA_SUPPORT_EMAIL}`} className="underline">
          Contact
        </a>
      )}
    </nav>
  );
}

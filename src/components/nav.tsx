import { Link } from "@tanstack/react-router";
import { NAV_LINKS } from "../lib/constants";

export function Nav() {
  return (
    <nav className="fixed top-0 z-50 flex w-full items-center justify-end bg-surface/80 px-6 py-4 backdrop-blur-md">
      <ul className="flex gap-6">
        {NAV_LINKS.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              className="text-sm text-text-secondary transition-colors hover:text-text-primary [&.active]:text-accent"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

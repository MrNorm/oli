import "./Layout.css";
import "./tailwind.css";
import type { MouseEvent, ReactNode } from "react";
import { LogoMark } from "../components/LogoMark";
import { Link } from "../components/Link";
import { ApolloProvider } from "@apollo/client/react";
import { apolloClient } from "../lib/apollo-client";
import { FINISHED_PROJECTS } from "../lib/projects";
import { cn } from "../lib/utils";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <ApolloProvider client={apolloClient}>
      <div className="min-h-screen flex flex-col overflow-x-clip">
        <Header />

        <main className="flex-1 w-full">
          <div id="page-container" className="w-full">
            <div id="page-content">
              {children}
            </div>
          </div>
        </main>

        <Footer />

        {/* Loading overlay during page transitions */}
        <div id="page-loading-overlay">
          <LogoMark className="w-16 text-red motion-safe:animate-pulse" />
        </div>
      </div>
    </ApolloProvider>
  );
}

const NAV_LINKS: { href: string; label: string; className?: string }[] = [
  // The logo goes home too, so phones leave this one out to keep the header on one row
  { href: "/", label: "Home", className: "max-sm:hidden" },
  ...(FINISHED_PROJECTS.length > 0 ? [{ href: "/#projects", label: "Projects" }] : []),
  { href: "/career", label: "Career" },
  { href: "/activity", label: "Activity" },
];

/**
 * The header stays on screen between pages, so a clicked link would keep its focus and show a focus ring
 * at the next key press. Let go of it after a mouse click or tap; keyboard use has a `detail` of 0.
 */
function releaseFocus(event: MouseEvent<HTMLElement>) {
  if (event.detail > 0 && document.activeElement instanceof HTMLElement) document.activeElement.blur();
}

function Header() {
  return (
    <header onClick={releaseFocus} className="page-width flex flex-wrap items-center justify-between gap-x-1 gap-y-2 py-3 sm:gap-x-8 sm:py-5">
      <a href="/" aria-label="Oliver Northam, home" className="focus-ring flex min-h-11 items-center gap-2 sm:gap-3">
        <LogoMark className="w-[clamp(24px,7.4vw,35px)]" />
        <span className="block-type text-[clamp(22px,7.2vw,34px)]">Oliver Northam</span>
      </a>
      <nav aria-label="Main" className="flex flex-wrap">
        {NAV_LINKS.map(({ href, label, className }) => (
          <Link key={href} href={href} className={cn("menu-block", className)}>
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="page-width flex flex-wrap items-center gap-x-7 py-8">
      <a href="https://www.linkedin.com/in/olivernortham/" target="_blank" rel="noopener noreferrer" className="text-link inline-flex min-h-11 items-center">
        LinkedIn
      </a>
      <a href="https://github.com/mrnorm" target="_blank" rel="noopener noreferrer" className="text-link inline-flex min-h-11 items-center">
        GitHub
      </a>
      <a href="/megabytes/welcome#how-this-was-made" className="text-link inline-flex min-h-11 items-center">
        How this site was made
      </a>
      <a href="/rss.xml" target="_blank" className="text-link inline-flex min-h-11 items-center">
        RSS
      </a>
      <p className="text-[15px] text-muted-foreground sm:ml-auto">© {new Date().getFullYear()} Oliver Northam</p>
    </footer>
  );
}

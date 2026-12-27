import "./Layout.css";
import "./tailwind.css";
import { LogoMark } from "../components/LogoMark";
import { Link } from "../components/Link";
import { ApolloProvider } from "@apollo/client/react";
import { apolloClient } from "../lib/apollo-client";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ApolloProvider client={apolloClient}>
      <div className="min-h-screen flex flex-col">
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
          <LogoMark className="w-16 motion-safe:animate-pulse" />
        </div>
      </div>
    </ApolloProvider>
  );
}

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/career", label: "Career" },
  { href: "/activity", label: "Activity" },
  { href: "/olithur", label: "OLI/TH/UR" },
];

function Header() {
  return (
    <header className="page-width flex items-center justify-between gap-4 py-4">
      <a href="/" aria-label="Oliver Northam, home" className="flex min-h-11 items-center gap-3 font-semibold">
        <LogoMark className="w-[27px]" />
        <span className="hidden sm:inline">Oliver Northam</span>
      </a>
      <nav className="flex gap-4 sm:gap-6">
        {NAV_LINKS.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="inline-flex min-h-11 items-center text-muted-foreground underline-offset-4 hover:text-foreground aria-[current]:text-foreground aria-[current]:underline"
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="page-width flex flex-wrap items-center gap-x-7 py-6">
        <a href="https://www.linkedin.com/in/olivernortham/" target="_blank" rel="noopener noreferrer" className="text-link inline-flex min-h-11 items-center">
          LinkedIn
        </a>
        <a href="https://github.com/mrnorm" target="_blank" rel="noopener noreferrer" className="text-link inline-flex min-h-11 items-center">
          GitHub
        </a>
        <p className="text-[15px] text-muted-foreground sm:ml-auto">© {new Date().getFullYear()} Oliver Northam</p>
      </div>
    </footer>
  );
}

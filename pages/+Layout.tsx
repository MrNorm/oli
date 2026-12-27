import "./Layout.css";
import "./tailwind.css";
import { LogoMark } from "../components/LogoMark";
import { Link } from "../components/Link";
import { ApolloProvider } from "@apollo/client/react";
import { usePageContext } from "vike-react/usePageContext";
import { apolloClient } from "../lib/apollo-client";
import { FINISHED_PROJECTS } from "../lib/projects";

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
          <LogoMark className="w-16 text-red motion-safe:animate-pulse" />
        </div>
      </div>
    </ApolloProvider>
  );
}

const NAV_LINKS = [
  { href: "/", label: "Home" },
  ...(FINISHED_PROJECTS.length > 0 ? [{ href: "/#projects", label: "Projects" }] : []),
  { href: "/career", label: "Career" },
  { href: "/activity", label: "Activity" },
];

function Header() {
  const { urlPathname } = usePageContext();

  return (
    <header className="page-width flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-5">
      {/* The homepage opens with the full name, so the small one would repeat it */}
      {urlPathname !== "/" && (
        <a href="/" aria-label="Oliver Northam, home" className="focus-ring flex min-h-11 items-center gap-3">
          <LogoMark className="w-[35px]" />
          <span className="block-type text-[34px]">Oliver Northam</span>
        </a>
      )}
      <nav aria-label="Main" className="-mx-3 flex flex-wrap md:ml-auto">
        {NAV_LINKS.map(({ href, label }) => (
          <Link key={href} href={href} className="menu-block">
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
      <p className="text-[15px] text-muted-foreground sm:ml-auto">© {new Date().getFullYear()} Oliver Northam</p>
    </footer>
  );
}

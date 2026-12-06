
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Code2,
  ExternalLink,
  BookOpen,
  Menu,
  X,
} from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "Introduction", path: "/" },
    { label: "Getting Started", path: "/getting-started" },
    { label: "Architecture", path: "/architecture" },
    { label: "Frontend", path: "/frontend" },
    { label: "Backend", path: "/backend" },
    { label: "Database", path: "/database" },
    { label: "Security", path: "/security" },
    { label: "AI Integration", path: "/ai-integration" },
    { label: "API Reference", path: "/api-reference" },
    { label: "Deployment", path: "/deployment" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="flex h-16 items-center justify-between px-4 sm:px-8">

        <div className="flex items-center gap-2 text-sm text-slate-500">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="mr-2 rounded-lg p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

          <BookOpen size={16} />
          <span className="hidden sm:inline">Documentation</span>
          <span className="hidden sm:inline">/</span>
          <span className="font-semibold text-slate-900">
            Banking AI Analyzer
          </span>
        </div>

        <div className="flex items-center gap-3 sm:gap-5">
          <a
            href="https://github.com/devarajan-a/banking-ai-analyzer"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600"
          >
            <Code2 size={17} />
            <span className="hidden sm:inline">GitHub</span>
          </a>

          <a
            href="https://banking-ai-analyzer.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-blue-700 sm:px-4"
          >
            Live Demo
            <ExternalLink size={15} />
          </a>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-slate-200 bg-white px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;

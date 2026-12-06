
import { NavLink } from "react-router-dom";
import {
  BookOpen,
  Rocket,
  Layers,
  Monitor,
  Server,
  Database,
  ShieldCheck,
  Bot,
  Code2,
  Cloud,
  ChevronRight,
} from "lucide-react";

const sections = [
  {
    title: "GETTING STARTED",
    links: [
      { name: "Introduction", path: "/", icon: BookOpen },
      { name: "Getting Started", path: "/getting-started", icon: Rocket },
    ],
  },
  {
    title: "CORE CONCEPTS",
    links: [
      { name: "Architecture", path: "/architecture", icon: Layers },
      { name: "Frontend", path: "/frontend", icon: Monitor },
      { name: "Backend", path: "/backend", icon: Server },
      { name: "Database", path: "/database", icon: Database },
      { name: "Security", path: "/security", icon: ShieldCheck },
      { name: "AI Integration", path: "/ai-integration", icon: Bot },
    ],
  },
  {
    title: "REFERENCE",
    links: [
      { name: "API Reference", path: "/api-reference", icon: Code2 },
      { name: "Deployment", path: "/deployment", icon: Cloud },
    ],
  },
];

function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-72 flex-col border-r border-slate-200 bg-white">

      <div className="flex h-20 items-center gap-3 border-b border-slate-200 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
          <BookOpen size={22} />
        </div>

        <div>
          <h1 className="text-sm font-bold text-slate-900">
            Banking AI
          </h1>
          <p className="text-xs text-slate-500">
            Project Documentation
          </p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-4 py-6">
        {sections.map((section) => (
          <div key={section.title} className="mb-8">

            <h2 className="mb-3 px-3 text-xs font-semibold tracking-wider text-slate-400">
              {section.title}
            </h2>

            <div className="space-y-1">
              {section.links.map((link) => {
                const Icon = link.icon;

                return (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    end={link.path === "/"}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition ${
                        isActive
                          ? "bg-blue-50 font-semibold text-blue-700"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      }`
                    }
                  >
                    <span className="flex items-center gap-3">
                      <Icon size={17} />
                      {link.name}
                    </span>

                    <ChevronRight size={14} />
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-slate-200 p-4">
        <a
          href="https://github.com/devarajan-a/banking-ai-analyzer"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
        >
          <Code2 size={18} />
          Banking AI Analyzer
        </a>
      </div>

    </aside>
  );
}

export default Sidebar;

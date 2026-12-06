import { Monitor, Code2, MessageSquare, Lock } from "lucide-react";

const sections = [
  {
    icon: Code2,
    title: "React and Vite",
    description:
      "The frontend is built with React and Vite. React manages reusable UI components, while Vite provides the development server and production build process.",
  },
  {
    icon: Lock,
    title: "Authentication",
    description:
      "Users can register and log in through the authentication interface. After successful login, the application uses a JWT token to access protected backend APIs.",
  },
  {
    icon: MessageSquare,
    title: "Chat Interface",
    description:
      "The chatbot interface allows authenticated users to ask natural-language questions about their account and transaction information.",
  },
  {
    icon: Code2,
    title: "API Communication",
    description:
      "Axios sends HTTP requests from the React application to the Spring Boot backend. The API base URL can be configured using the VITE_API_URL environment variable.",
  },
];

function Frontend() {
  return (
    <div className="space-y-10">
      <section>
        <div className="mb-3 flex items-center gap-3 text-blue-600">
          <Monitor size={24} />
          <span className="text-sm font-semibold uppercase tracking-wider">
            Core Concepts
          </span>
        </div>

        <h1 className="text-4xl font-bold text-slate-900">
          Frontend Architecture
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
          The frontend provides the user-facing interface for Banking AI
          Analyzer. It is built with React and communicates with the backend
          through REST APIs.
        </p>
      </section>

      <section>
        <h2 className="mb-5 text-2xl font-bold text-slate-900">
          Main Components
        </h2>

        <div className="grid gap-5 md:grid-cols-2">
          {sections.map((section) => {
            const Icon = section.icon;

            return (
              <div
                key={section.title}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <Icon size={22} />
                </div>

                <h3 className="mb-2 text-lg font-semibold text-slate-900">
                  {section.title}
                </h3>

                <p className="text-sm leading-7 text-slate-600">
                  {section.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold text-slate-900">
          Frontend Technologies
        </h2>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          {[
            ["React", "Builds the user interface"],
            ["Vite", "Development server and build tool"],
            ["React Router", "Client-side navigation"],
            ["Axios", "HTTP communication with backend APIs"],
            ["Tailwind CSS", "Utility-first styling"],
          ].map(([technology, purpose]) => (
            <div
              key={technology}
              className="flex flex-col gap-1 border-b border-slate-100 p-4 last:border-0 sm:flex-row sm:justify-between"
            >
              <span className="font-semibold text-slate-900">
                {technology}
              </span>
              <span className="text-sm text-slate-600">{purpose}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Frontend;
import { Layers, Monitor, Server, Database, Bot } from "lucide-react";

const layers = [
  {
    icon: Monitor,
    title: "Frontend",
    tech: "React 19 + Vite",
    description:
      "Provides the user interface for login, registration, and natural-language banking conversations.",
  },
  {
    icon: Server,
    title: "Backend",
    tech: "Java 17 + Spring Boot",
    description:
      "Handles authentication, REST APIs, account operations, transaction access, and communication with Groq.",
  },
  {
    icon: Database,
    title: "Database",
    tech: "TiDB Cloud",
    description:
      "Stores user accounts, banking accounts, and transaction records.",
  },
  {
    icon: Bot,
    title: "AI Integration",
    tech: "Groq API",
    description:
      "Processes banking questions using the account and transaction context provided by the backend.",
  },
];

function Architecture() {
  return (
    <div className="space-y-10">
      <section>
        <div className="mb-3 flex items-center gap-3 text-blue-600">
          <Layers size={24} />
          <span className="text-sm font-semibold uppercase tracking-wider">
            Core Concepts
          </span>
        </div>

        <h1 className="text-4xl font-bold text-slate-900">
          System Architecture
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
          Banking AI Analyzer follows a full-stack architecture in which the
          React frontend communicates with a Spring Boot backend. The backend
          manages secure data access and integrates with TiDB Cloud and Groq AI.
        </p>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="mb-5 text-xl font-bold text-slate-900">
          Architecture Overview
        </h2>

        <div className="flex flex-col items-center gap-3">
          {layers.map((layer, index) => {
            const Icon = layer.icon;

            return (
              <div key={layer.title} className="w-full max-w-2xl">
                <div className="flex items-start gap-4 rounded-xl border border-slate-200 p-5">
                  <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                    <Icon size={24} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {layer.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-blue-600">
                      {layer.tech}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {layer.description}
                    </p>
                  </div>
                </div>

                {index !== layers.length - 1 && (
                  <div className="py-2 text-center text-xl text-slate-400">
                    ↓
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold text-slate-900">
          Request Flow
        </h2>

        <ol className="list-decimal space-y-3 pl-6 text-sm leading-7 text-slate-600">
          <li>The user enters a question in the React chat interface.</li>
          <li>The frontend sends the request to the Spring Boot API.</li>
          <li>The backend validates the user's JWT authentication.</li>
          <li>
            The backend retrieves the authenticated user's relevant banking
            information.
          </li>
          <li>
            Groq AI receives the question and available context to generate a
            natural-language response.
          </li>
          <li>The backend returns the response to the frontend.</li>
          <li>The chat interface displays the answer to the user.</li>
        </ol>
      </section>
    </div>
  );
}

export default Architecture;
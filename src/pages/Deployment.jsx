import { Cloud, Globe, Database, Server, Monitor } from "lucide-react";

const platforms = [
  {
    icon: Server,
    name: "Render",
    role: "Backend Hosting",
    description:
      "Hosts the Java Spring Boot backend application using Docker deployment.",
    url: "https://banking-ai-analyzer-backend.onrender.com",
  },
  {
    icon: Monitor,
    name: "Vercel",
    role: "Frontend Hosting",
    description:
      "Hosts the React frontend and provides the public application URL.",
    url: "https://banking-ai-analyzer.vercel.app",
  },
  {
    icon: Database,
    name: "TiDB Cloud",
    role: "Database Hosting",
    description:
      "Provides the cloud-hosted MySQL-compatible database used by the backend.",
    url: "https://tidbcloud.com/",
  },
];

function Deployment() {
  return (
    <div className="space-y-10">
      <section>
        <div className="mb-3 flex items-center gap-3 text-blue-600">
          <Cloud size={24} />
          <span className="text-sm font-semibold uppercase tracking-wider">
            Reference
          </span>
        </div>

        <h1 className="text-4xl font-bold text-slate-900">
          Deployment Architecture
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
          Banking AI Analyzer is deployed using separate cloud services for
          the frontend, backend, and database. This separation allows each
          component to be managed independently.
        </p>
      </section>

      <section>
        <h2 className="mb-5 text-2xl font-bold text-slate-900">
          Deployment Platforms
        </h2>

        <div className="space-y-5">
          {platforms.map((platform) => {
            const Icon = platform.icon;

            return (
              <div
                key={platform.name}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                    <Icon size={24} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-bold text-slate-900">
                      {platform.name}
                    </h3>

                    <p className="mt-1 text-sm font-medium text-blue-600">
                      {platform.role}
                    </p>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {platform.description}
                    </p>

                    <a
                      href={platform.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-2 break-all text-sm font-medium text-blue-600 hover:text-blue-700"
                    >
                      <Globe size={15} />
                      {platform.url}
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold text-slate-900">
          Production Configuration
        </h2>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <ul className="list-disc space-y-3 pl-5 text-sm leading-7 text-slate-600">
            <li>
              The frontend uses the VITE_API_URL environment variable to
              communicate with the deployed backend.
            </li>
            <li>
              The backend receives database connection settings through
              environment variables.
            </li>
            <li>
              The Groq API key and JWT secret are configured on the backend
              hosting platform.
            </li>
            <li>
              CORS configuration allows requests from the deployed frontend.
            </li>
            <li>
              HTTPS is used for the production application endpoints.
            </li>
          </ul>
        </div>
      </section>

      <section className="rounded-xl border border-blue-100 bg-blue-50 p-6">
        <h2 className="font-bold text-slate-900">
          Live Application
        </h2>

        <p className="mt-2 text-sm leading-7 text-slate-700">
          Visit the deployed Banking AI Analyzer application to explore
          the project.
        </p>

        <a
          href="https://banking-ai-analyzer.vercel.app"
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Open Live Application
          <Globe size={16} />
        </a>
      </section>
    </div>
  );
}

export default Deployment;
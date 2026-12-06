import { Code2, Lock, MessageSquare } from "lucide-react";

const endpoints = [
  {
    method: "POST",
    path: "/api/auth/signup",
    title: "User Registration",
    description: "Registers a new user account.",
    auth: false,
  },
  {
    method: "POST",
    path: "/api/auth/login",
    title: "User Login",
    description: "Authenticates a user and returns authentication information.",
    auth: false,
  },
  {
    method: "POST",
    path: "/api/chat/ask",
    title: "AI Chat",
    description: "Submits a banking question and returns an AI-generated response.",
    auth: true,
  },
];

function APIReference() {
  return (
    <div className="space-y-10">
      <section>
        <div className="mb-3 flex items-center gap-3 text-blue-600">
          <Code2 size={24} />
          <span className="text-sm font-semibold uppercase tracking-wider">
            Reference
          </span>
        </div>

        <h1 className="text-4xl font-bold text-slate-900">
          API Reference
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
          Banking AI Analyzer exposes REST APIs through its Spring Boot
          backend. The frontend communicates with these endpoints to
          authenticate users and access banking AI functionality.
        </p>
      </section>

      <section>
        <h2 className="mb-5 text-2xl font-bold text-slate-900">
          Base URL
        </h2>

        <div className="rounded-xl bg-slate-950 p-5 font-mono text-sm text-green-300">
          https://banking-ai-analyzer-backend.onrender.com
        </div>
      </section>

      <section>
        <h2 className="mb-5 text-2xl font-bold text-slate-900">
          Available Endpoints
        </h2>

        <div className="space-y-5">
          {endpoints.map((endpoint) => (
            <div
              key={endpoint.path}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <div className="mb-3 flex flex-wrap items-center gap-3">
                <span
                  className={`rounded-md px-3 py-1 font-mono text-xs font-bold ${
                    endpoint.method === "POST"
                      ? "bg-green-100 text-green-700"
                      : "bg-blue-100 text-blue-700"
                  }`}
                >
                  {endpoint.method}
                </span>

                <code className="text-sm font-semibold text-slate-900">
                  {endpoint.path}
                </code>
              </div>

              <h3 className="font-semibold text-slate-900">
                {endpoint.title}
              </h3>

              <p className="mt-2 text-sm leading-7 text-slate-600">
                {endpoint.description}
              </p>

              <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                {endpoint.auth ? (
                  <>
                    <Lock size={14} />
                    JWT authentication required
                  </>
                ) : (
                  <>
                    <MessageSquare size={14} />
                    Public endpoint
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-amber-200 bg-amber-50 p-5">
        <h2 className="font-semibold text-amber-900">
          API Documentation Note
        </h2>
        <p className="mt-2 text-sm leading-7 text-amber-800">
          This page lists the confirmed authentication and chat endpoints.
          Request fields, response examples, and additional account and
          transaction endpoints will be documented after checking the
          actual backend controller code.
        </p>
      </section>
    </div>
  );
}

export default APIReference;
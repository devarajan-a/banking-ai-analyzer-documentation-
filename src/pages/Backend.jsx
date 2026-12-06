import { Server, Layers, ShieldCheck, Bot } from "lucide-react";

const services = [
  {
    icon: ShieldCheck,
    title: "AuthService",
    description:
      "Handles user registration, login, and password-related authentication operations.",
  },
  {
    icon: Layers,
    title: "AccountService",
    description:
      "Manages banking account operations and retrieves account information belonging to authenticated users.",
  },
  {
    icon: Layers,
    title: "TransactionService",
    description:
      "Handles transaction-related operations and retrieves user-specific transaction information.",
  },
  {
    icon: Bot,
    title: "GroqService",
    description:
      "Communicates with the Groq API and processes banking questions using the available account and transaction context.",
  },
];

function Backend() {
  return (
    <div className="space-y-10">
      <section>
        <div className="mb-3 flex items-center gap-3 text-blue-600">
          <Server size={24} />
          <span className="text-sm font-semibold uppercase tracking-wider">
            Core Concepts
          </span>
        </div>

        <h1 className="text-4xl font-bold text-slate-900">
          Backend Architecture
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
          The backend is developed using Java 17 and Spring Boot. It exposes
          REST APIs, handles authentication, manages banking data, and
          communicates with the Groq AI service.
        </p>
      </section>

      <section>
        <h2 className="mb-5 text-2xl font-bold text-slate-900">
          Backend Technologies
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          {[
            ["Java 17", "Programming language"],
            ["Spring Boot", "Backend application framework"],
            ["Spring Security", "Authentication and authorization"],
            ["Spring Data JPA", "Database persistence"],
            ["Maven", "Dependency and build management"],
            ["JWT", "Token-based authentication"],
          ].map(([name, purpose]) => (
            <div
              key={name}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <h3 className="font-semibold text-slate-900">{name}</h3>
              <p className="mt-1 text-sm text-slate-600">{purpose}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-5 text-2xl font-bold text-slate-900">
          Backend Services
        </h2>

        <div className="space-y-4">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="h-fit rounded-lg bg-blue-50 p-3 text-blue-600">
                  <Icon size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold text-slate-900">
          REST API Controllers
        </h2>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <ul className="list-disc space-y-3 pl-5 text-sm leading-7 text-slate-600">
            <li>
              <strong>AuthController:</strong> Handles registration and login.
            </li>
            <li>
              <strong>AccountController:</strong> Handles account-related API requests.
            </li>
            <li>
              <strong>TransactionController:</strong> Handles transaction-related API requests.
            </li>
            <li>
              <strong>ChatController:</strong> Handles AI chat requests.
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}

export default Backend;
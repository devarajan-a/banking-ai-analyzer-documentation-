import { ShieldCheck, Lock, KeyRound, UserCheck, Eye } from "lucide-react";

const securityFeatures = [
  {
    icon: Lock,
    title: "Password Protection",
    description:
      "User passwords are hashed using Spring Security password-encoding functionality rather than being stored as plain text.",
  },
  {
    icon: KeyRound,
    title: "JWT Authentication",
    description:
      "After successful login, the backend issues a JSON Web Token that the frontend uses when accessing protected APIs.",
  },
  {
    icon: UserCheck,
    title: "User Data Isolation",
    description:
      "Authenticated users can access their own banking accounts and transactions. The backend checks ownership before returning data.",
  },
  {
    icon: Eye,
    title: "Protected API Endpoints",
    description:
      "Spring Security protects application endpoints and allows public access to registration and login endpoints.",
  },
];

function Security() {
  return (
    <div className="space-y-10">
      <section>
        <div className="mb-3 flex items-center gap-3 text-blue-600">
          <ShieldCheck size={24} />
          <span className="text-sm font-semibold uppercase tracking-wider">
            Core Concepts
          </span>
        </div>

        <h1 className="text-4xl font-bold text-slate-900">
          Security Architecture
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
          Security is an important part of Banking AI Analyzer. The application
          uses JWT authentication and backend authorization checks to protect
          user-specific banking information.
        </p>
      </section>

      <section>
        <h2 className="mb-5 text-2xl font-bold text-slate-900">
          Security Features
        </h2>

        <div className="grid gap-5 md:grid-cols-2">
          {securityFeatures.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <Icon size={22} />
                </div>

                <h3 className="mb-2 text-lg font-semibold text-slate-900">
                  {feature.title}
                </h3>

                <p className="text-sm leading-7 text-slate-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="mb-5 text-2xl font-bold text-slate-900">
          Authentication Flow
        </h2>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <ol className="list-decimal space-y-4 pl-5 text-sm leading-7 text-slate-600">
            <li>The user submits their login credentials.</li>
            <li>The backend validates the credentials.</li>
            <li>The backend generates a JWT after successful authentication.</li>
            <li>The frontend uses the token for protected API requests.</li>
            <li>Spring Security validates the token on incoming requests.</li>
            <li>The backend checks user ownership before accessing banking data.</li>
          </ol>
        </div>
      </section>

      <section className="rounded-xl border border-red-200 bg-red-50 p-6">
        <h2 className="font-bold text-red-900">
          Security Best Practices
        </h2>

        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-red-800">
          <li>Never expose API keys or database credentials in frontend code.</li>
          <li>Keep JWT secrets in environment variables.</li>
          <li>Never commit sensitive credentials to GitHub.</li>
          <li>Use HTTPS for production communication.</li>
          <li>Validate and authorize access to every user-specific resource.</li>
        </ul>
      </section>
    </div>
  );
}

export default Security;
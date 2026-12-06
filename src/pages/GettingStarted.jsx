import { Rocket, Download, Settings, Play } from "lucide-react";

const steps = [
  {
    icon: Download,
    title: "1. Clone the repository",
    description: "Download the Banking AI Analyzer source code from GitHub.",
    code: "git clone https://github.com/devarajan-a/banking-ai-analyzer.git",
  },
  {
    icon: Settings,
    title: "2. Configure the backend",
    description:
      "Set up the required database connection, Groq API key, and JWT secret as environment variables.",
    code: "DB_URL=your_database_url\nDB_USERNAME=your_username\nDB_PASSWORD=your_password\nGROQ_API_KEY=your_groq_api_key\nJWT_SECRET=your_jwt_secret",
  },
  {
    icon: Play,
    title: "3. Run the backend",
    description: "Start the Spring Boot application using Maven.",
    code: "mvn spring-boot:run",
  },
  {
    icon: Play,
    title: "4. Run the frontend",
    description: "Install dependencies and start the React development server.",
    code: "cd banking-frontend\nnpm install\nnpm run dev",
  },
];

function GettingStarted() {
  return (
    <div className="space-y-10">
      <section>
        <div className="mb-3 flex items-center gap-3 text-blue-600">
          <Rocket size={24} />
          <span className="text-sm font-semibold uppercase tracking-wider">
            Getting Started
          </span>
        </div>

        <h1 className="text-4xl font-bold text-slate-900">
          Installation Guide
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
          Follow these steps to set up and run Banking AI Analyzer locally.
          Make sure you have Java 17, Maven, Node.js, and npm installed.
        </p>
      </section>

      <section className="space-y-6">
        {steps.map((step) => {
          const Icon = step.icon;

          return (
            <div
              key={step.title}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <div className="mb-3 flex items-center gap-3">
                <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                  <Icon size={21} />
                </div>
                <h2 className="text-lg font-bold text-slate-900">
                  {step.title}
                </h2>
              </div>

              <p className="mb-4 text-sm leading-7 text-slate-600">
                {step.description}
              </p>

              <pre className="overflow-x-auto rounded-lg bg-slate-950 p-4 text-sm leading-7 text-green-300">
                <code>{step.code}</code>
              </pre>
            </div>
          );
        })}
      </section>

      <section className="rounded-xl border border-blue-100 bg-blue-50 p-6">
        <h2 className="font-bold text-slate-900">Important</h2>
        <p className="mt-2 text-sm leading-7 text-slate-700">
          Never commit API keys, database passwords, or JWT secrets to GitHub.
          Use environment variables and keep your credentials private.
        </p>
      </section>
    </div>
  );
}

export default GettingStarted;

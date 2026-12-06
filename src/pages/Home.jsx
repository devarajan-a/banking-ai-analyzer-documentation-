
import {
  ArrowRight,
  Code2,
  ShieldCheck,
  Bot,
  Database,
} from "lucide-react";
import { Link } from "react-router-dom";

const technologies = [
  { name: "React", category: "Frontend" },
  { name: "Java 17", category: "Backend" },
  { name: "Spring Boot", category: "Backend" },
  { name: "TiDB Cloud", category: "Database" },
  { name: "Groq AI", category: "AI Integration" },
  { name: "JWT", category: "Authentication" },
];

const features = [
  {
    icon: Bot,
    title: "AI-Powered Banking Assistant",
    description:
      "Interact with banking information using natural-language questions powered by Groq AI.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Authentication",
    description:
      "JWT-based authentication and user-specific data access help protect banking information.",
  },
  {
    icon: Database,
    title: "Transaction Insights",
    description:
      "Retrieve account and transaction information to understand income, expenses, and spending.",
  },
  {
    icon: Code2,
    title: "Full-Stack Architecture",
    description:
      "A React frontend communicates with a Java Spring Boot backend and a cloud database.",
  },
];

function Home() {
  return (
    <div className="space-y-16">

      {/* Hero Section */}
      <section className="rounded-2xl bg-slate-950 px-8 py-16 text-white md:px-12">

        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm text-blue-300">
          <span className="h-2 w-2 rounded-full bg-blue-400" />
          Full-Stack AI Project
        </div>

        <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-5xl">
          Banking AI Analyzer
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          An AI-powered banking assistant that makes financial information
          easier to understand through natural-language conversations.
        </p>

        <div className="mt-9 flex flex-wrap gap-4">

          <Link
            to="/architecture"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Explore Documentation
            <ArrowRight size={17} />
          </Link>

          <a
            href="https://github.com/devarajan-a/banking-ai-analyzer"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
          >
            <Code2 size={17} />
            View Source Code
          </a>

        </div>
      </section>

      {/* Project Overview */}
      <section>
        <div className="mb-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Introduction
          </p>

          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            Project Overview
          </h2>
        </div>

        <p className="max-w-4xl text-base leading-8 text-slate-600">
          Banking AI Analyzer is a full-stack web application that combines
          modern web technologies with artificial intelligence. Users can
          securely access their banking information and ask questions about
          account balances, income, expenses, and transactions.
        </p>
      </section>

      {/* Features */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-slate-900">
          Key Features
        </h2>

        <div className="grid gap-5 md:grid-cols-2">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-xl border border-slate-200 bg-white p-6 transition hover:border-blue-300 hover:shadow-sm"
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

      {/* Technology Stack */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-slate-900">
          Technology Stack
        </h2>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">

          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <h3 className="font-semibold text-slate-900">
                {tech.name}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                {tech.category}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-8 text-center">
        <p className="text-sm text-slate-500">
          Banking AI Analyzer — Project Documentation
        </p>
      </footer>

    </div>
  );
}

export default Home;

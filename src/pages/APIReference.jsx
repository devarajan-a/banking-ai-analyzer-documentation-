
import { Code2, Lock, MessageSquare, Database, ShieldCheck } from "lucide-react";

const endpoints = [
  {
    method: "POST",
    path: "/api/auth/signup",
    title: "User Registration",
    description: "Registers a new user account.",
    auth: false,
    status: "201 Created",
    request: `{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "your-password"
}`,
    response: "String response returned by AuthService.",
  },
  {
    method: "POST",
    path: "/api/auth/login",
    title: "User Login",
    description: "Authenticates a user and returns a JWT token.",
    auth: false,
    status: "200 OK",
    request: `{
  "email": "john@example.com",
  "password": "your-password"
}`,
    response: `{
  "token": "your-jwt-token",
  "message": "Login successful",
  "fullName": "John Doe"
}`,
  },
  {
    method: "GET",
    path: "/api/accounts",
    title: "Get User Accounts",
    description: "Retrieves all accounts belonging to the authenticated user.",
    auth: true,
    status: "200 OK",
    response: `[
  {
    "id": 1,
    "accountNumber": "123456789012",
    "accountType": "SAVINGS",
    "balance": 5000.00
  }
]`,
  },
  {
    method: "POST",
    path: "/api/transactions",
    title: "Create Transaction",
    description: "Creates a new banking transaction for the authenticated user.",
    auth: true,
    status: "201 Created",
    request: `{
  "accountId": 1,
  "transactionType": "DEBIT",
  "amount": 500.00,
  "category": "Groceries",
  "description": "Monthly grocery shopping"
}`,
    response: `{
  "id": 1,
  "accountId": 1,
  "transactionType": "DEBIT",
  "amount": 500.00,
  "category": "Groceries",
  "description": "Monthly grocery shopping",
  "transactionDate": "2026-12-06T14:30:00"
}`,
  },
  {
    method: "GET",
    path: "/api/transactions",
    title: "Get Transactions",
    description: "Retrieves transactions belonging to the authenticated user.",
    auth: true,
    status: "200 OK",
    response: `[
  {
    "id": 1,
    "accountId": 1,
    "transactionType": "DEBIT",
    "amount": 500.00,
    "category": "Groceries",
    "description": "Monthly grocery shopping",
    "transactionDate": "2026-12-06T14:30:00"
  }
]`,
  },
  {
    method: "POST",
    path: "/api/transactions/generate-dummy",
    title: "Generate Dummy Transactions",
    description: "Generates dummy transactions for the authenticated user. Intended for testing.",
    auth: true,
    status: "200 OK",
    response: `{
  "message": "Dummy transactions generated successfully",
  "count": 500
}`,
  },
  {
    method: "POST",
    path: "/api/chat/ask",
    title: "AI Banking Assistant",
    description: "Sends a banking question along with the authenticated user's account and transaction data to Groq AI.",
    auth: true,
    status: "200 OK",
    request: `{
  "question": "How much did I spend on groceries this month?"
}`,
    response: `{
  "reply": "You spent ₹2,500 on groceries this month."
}`,
  },
];

function EndpointCard({ endpoint }) {
  return (
    <article className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="p-5 sm:p-6">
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

          <code className="break-all text-sm font-semibold text-slate-900">
            {endpoint.path}
          </code>
        </div>

        <h3 className="text-lg font-semibold text-slate-900">
          {endpoint.title}
        </h3>

        <p className="mt-2 text-sm leading-7 text-slate-600">
          {endpoint.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs">
          <span className="flex items-center gap-2 text-slate-500">
            {endpoint.auth ? (
              <>
                <Lock size={14} />
                JWT required
              </>
            ) : (
              <>
                <MessageSquare size={14} />
                Public endpoint
              </>
            )}
          </span>

          <span className="rounded-md bg-slate-100 px-2 py-1 font-medium text-slate-600">
            {endpoint.status}
          </span>
        </div>
      </div>

      {(endpoint.request || endpoint.response) && (
        <div className="space-y-5 border-t border-slate-200 bg-slate-50 p-5 sm:p-6">
          {endpoint.request && (
            <div>
              <h4 className="mb-2 text-sm font-semibold text-slate-800">
                Request Body
              </h4>
              <pre className="overflow-x-auto rounded-lg bg-slate-950 p-4 text-xs leading-6 text-green-300">
                <code>{endpoint.request}</code>
              </pre>
            </div>
          )}

          {endpoint.response && (
            <div>
              <h4 className="mb-2 text-sm font-semibold text-slate-800">
                Response Example
              </h4>
              <pre className="overflow-x-auto rounded-lg bg-slate-950 p-4 text-xs leading-6 text-blue-200">
                <code>{endpoint.response}</code>
              </pre>
            </div>
          )}
        </div>
      )}
    </article>
  );
}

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
          Banking AI Analyzer provides REST APIs through its Spring Boot
          backend. These endpoints support user authentication, account
          management, transaction operations, and AI-powered banking
          conversations.
        </p>
      </section>

      <section>
        <h2 className="mb-5 text-2xl font-bold text-slate-900">
          Base URL
        </h2>

        <div className="overflow-x-auto rounded-xl bg-slate-950 p-5 font-mono text-sm text-green-300">
          https://banking-ai-analyzer-backend.onrender.com
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold text-slate-900">
          Authentication
        </h2>

        <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
          <div className="flex items-center gap-2 font-semibold text-blue-900">
            <ShieldCheck size={20} />
            JWT Authentication
          </div>

          <p className="mt-2 text-sm leading-7 text-blue-800">
            Signup and login endpoints are public. All account,
            transaction, and chat endpoints require a valid JWT token.
          </p>

          <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-950 p-4 text-xs text-green-300">
            <code>Authorization: Bearer &lt;your-jwt-token&gt;</code>
          </pre>
        </div>
      </section>

      <section>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold text-slate-900">
            Available Endpoints
          </h2>

          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
            7 Endpoints
          </span>
        </div>

        <div className="space-y-5">
          {endpoints.map((endpoint) => (
            <EndpointCard
              key={`${endpoint.method}-${endpoint.path}`}
              endpoint={endpoint}
            />
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-center gap-2 font-semibold text-slate-900">
          <Database size={19} />
          API Notes
        </div>

        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-600">
          <li>All endpoints use JSON request and response formats where applicable.</li>
          <li>Example values are illustrative and may differ from actual runtime data.</li>
          <li>Account and transaction operations are scoped to the authenticated user.</li>
          <li>The dummy transaction endpoint is intended for testing.</li>
          <li>Actual validation and error responses depend on backend implementation.</li>
        </ul>
      </section>
    </div>
  );
}

export default APIReference;

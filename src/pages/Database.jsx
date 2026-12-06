import { Database, Table, Link2 } from "lucide-react";

const tables = [
  {
    name: "users",
    description:
      "Stores user registration and authentication information.",
    fields: [
      "id",
      "name",
      "email",
      "password",
    ],
  },
  {
    name: "accounts",
    description:
      "Stores banking account information associated with users.",
    fields: [
      "id",
      "account_number",
      "account_type",
      "balance",
      "user_id",
    ],
  },
  {
    name: "transactions",
    description:
      "Stores financial transactions associated with banking accounts.",
    fields: [
      "id",
      "account_id",
      "transaction_type",
      "amount",
      "category",
      "description",
      "transaction_date",
    ],
  },
];

function DatabasePage() {
  return (
    <div className="space-y-10">
      <section>
        <div className="mb-3 flex items-center gap-3 text-blue-600">
          <Database size={24} />
          <span className="text-sm font-semibold uppercase tracking-wider">
            Core Concepts
          </span>
        </div>

        <h1 className="text-4xl font-bold text-slate-900">
          Database Design
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
          Banking AI Analyzer uses TiDB Cloud, a MySQL-compatible cloud
          database, to store user information, banking accounts, and
          transaction records.
        </p>
      </section>

      <section>
        <h2 className="mb-5 text-2xl font-bold text-slate-900">
          Database Tables
        </h2>

        <div className="space-y-5">
          {tables.map((table) => (
            <div
              key={table.name}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <div className="mb-3 flex items-center gap-3">
                <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                  <Table size={20} />
                </div>

                <h3 className="text-lg font-bold text-slate-900">
                  {table.name}
                </h3>
              </div>

              <p className="mb-4 text-sm leading-7 text-slate-600">
                {table.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {table.fields.map((field) => (
                  <span
                    key={field}
                    className="rounded-md bg-slate-100 px-3 py-1.5 font-mono text-xs text-slate-700"
                  >
                    {field}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold text-slate-900">
          Entity Relationships
        </h2>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex flex-col items-center gap-3">
            <div className="w-full max-w-xs rounded-lg border border-blue-200 bg-blue-50 p-4 text-center">
              <h3 className="font-bold text-blue-700">User</h3>
              <p className="mt-1 text-xs text-slate-600">
                Owns banking accounts
              </p>
            </div>

            <Link2 size={20} className="text-slate-400" />

            <div className="w-full max-w-xs rounded-lg border border-slate-200 bg-slate-50 p-4 text-center">
              <h3 className="font-bold text-slate-800">Account</h3>
              <p className="mt-1 text-xs text-slate-600">
                Belongs to a user
              </p>
            </div>

            <Link2 size={20} className="text-slate-400" />

            <div className="w-full max-w-xs rounded-lg border border-slate-200 bg-slate-50 p-4 text-center">
              <h3 className="font-bold text-slate-800">Transaction</h3>
              <p className="mt-1 text-xs text-slate-600">
                Belongs to an account
              </p>
            </div>
          </div>

          <p className="mt-6 text-sm leading-7 text-slate-600">
            A user can own multiple accounts, and each account can contain
            multiple transactions. This relationship helps keep banking
            records associated with their respective owners.
          </p>
        </div>
      </section>

      <section className="rounded-xl border border-amber-200 bg-amber-50 p-5">
        <h2 className="font-semibold text-amber-900">
          Implementation Note
        </h2>
        <p className="mt-2 text-sm leading-7 text-amber-800">
          The field names above are illustrative database documentation.
          Verify the actual entity mappings and column names in the backend
          source code before publishing this page.
        </p>
      </section>
    </div>
  );
}

export default DatabasePage;
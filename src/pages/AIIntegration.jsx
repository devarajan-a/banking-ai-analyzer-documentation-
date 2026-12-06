import { Bot, Brain, MessageSquare, Zap } from "lucide-react";

const features = [
  {
    icon: MessageSquare,
    title: "Natural Language Questions",
    description:
      "Users can ask questions about their banking accounts and transactions using everyday language.",
  },
  {
    icon: Brain,
    title: "Context-Based Responses",
    description:
      "The backend provides relevant account and transaction information as context for the AI request.",
  },
  {
    icon: Zap,
    title: "Groq API Integration",
    description:
      "The application communicates with the Groq API using the OpenAI-compatible chat completions interface.",
  },
];

function AIIntegration() {
  return (
    <div className="space-y-10">
      <section>
        <div className="mb-3 flex items-center gap-3 text-blue-600">
          <Bot size={24} />
          <span className="text-sm font-semibold uppercase tracking-wider">
            Core Concepts
          </span>
        </div>

        <h1 className="text-4xl font-bold text-slate-900">
          AI Integration
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
          Banking AI Analyzer integrates Groq AI to provide a conversational
          interface for banking information. Users can ask questions and
          receive natural-language responses based on the context provided
          by the backend.
        </p>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="mb-4 text-xl font-bold text-slate-900">
          AI Technology
        </h2>

        <div className="space-y-3">
          <div className="flex justify-between gap-4 border-b border-slate-100 py-3">
            <span className="text-sm text-slate-500">AI Provider</span>
            <span className="text-sm font-semibold text-slate-900">Groq</span>
          </div>

          <div className="flex justify-between gap-4 border-b border-slate-100 py-3">
            <span className="text-sm text-slate-500">Model</span>
            <span className="text-sm font-semibold text-slate-900">
              openai/gpt-oss-120b
            </span>
          </div>

          <div className="flex justify-between gap-4 py-3">
            <span className="text-sm text-slate-500">Integration</span>
            <span className="text-sm font-semibold text-slate-900">
              Chat Completions API
            </span>
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-5 text-2xl font-bold text-slate-900">
          How AI Integration Works
        </h2>

        <div className="space-y-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="h-fit rounded-lg bg-blue-50 p-3 text-blue-600">
                  <Icon size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">
                    {index + 1}. {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold text-slate-900">
          Request Processing
        </h2>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <ol className="list-decimal space-y-3 pl-5 text-sm leading-7 text-slate-600">
            <li>The user submits a banking question through the chat interface.</li>
            <li>The backend receives the authenticated request.</li>
            <li>Relevant account and transaction context is retrieved.</li>
            <li>The Groq API receives the question and available context.</li>
            <li>The AI generates a natural-language response.</li>
            <li>The response is returned to the frontend.</li>
          </ol>
        </div>
      </section>

      <section className="rounded-xl border border-amber-200 bg-amber-50 p-6">
        <h2 className="font-bold text-amber-900">
          Context and Token Limits
        </h2>

        <p className="mt-2 text-sm leading-7 text-amber-800">
          Sending too much transaction data can exceed API token limits.
          The current implementation limits the transaction context sent
          to Groq to help keep requests manageable.
        </p>
      </section>
    </div>
  );
}

export default AIIntegration;
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center px-6 py-24 text-center">
        <span className="mb-4 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1 text-sm text-cyan-300">
          🚀 AI Platform
        </span>

        <h1 className="text-6xl font-bold tracking-tight">
          AidKit
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-slate-400">
          Create AI employees for your business in minutes.
          Sales, Support, Lead Generation and much more.
        </p>

        <div className="mt-10 flex gap-4">
          <button className="rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400">
            Get Started
          </button>

          <button className="rounded-xl border border-slate-700 px-6 py-3 transition hover:bg-slate-900">
            Learn More
          </button>
        </div>

        <div className="mt-20 grid w-full gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="text-xl font-semibold">🤖 AI Agents</h3>
            <p className="mt-3 text-slate-400">
              Create powerful AI employees for your business.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="text-xl font-semibold">💬 AI Chat</h3>
            <p className="mt-3 text-slate-400">
              Chat with your agents in real time.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="text-xl font-semibold">📈 Analytics</h3>
            <p className="mt-3 text-slate-400">
              Track conversations and improve your AI team.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
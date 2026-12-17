export default function AssistantPage() {
  return (
    <main className="min-h-screen bg-black text-white p-8">

      <div className="max-w-5xl mx-auto">

        <div className="bg-gradient-to-r from-cyan-600 to-blue-700 rounded-3xl p-6 md:p-10 mb-10">

          <h1 className="text-4xl md:text-6xl font-extrabold mb-5">
            AI Assistant Prototype
          </h1>

          <p className="text-xl text-gray-200">
            A preview of the accessible communication assistant we intend
            to build. Live AI chat is not connected yet.
          </p>

        </div>

        <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-6 md:p-8">

          <p className="mb-6 text-gray-300">
            The conversation below is a fixed example for illustration only.
            It is not a live chat, and no ride provider was contacted.
          </p>

          <div className="rounded-2xl border border-white/10 bg-black/30 p-5 md:p-6 space-y-5">

            <div className="bg-zinc-800 p-5 rounded-2xl max-w-xl">
              Hello 👋 How can I help you today?
            </div>

            <div className="bg-cyan-500 text-black p-5 rounded-2xl max-w-xl ml-auto">
              Find nearby accessible transport.
            </div>

            <div className="bg-zinc-800 p-5 rounded-2xl max-w-xl">
              Example response: this is where useful transport guidance
              could appear once a verified service is connected.
            </div>

          </div>

          <div className="mt-6 rounded-2xl border border-amber-400/30 bg-amber-500/10 p-5 text-amber-100">
            Messaging is not available in this prototype yet. The secure
            Study Planner is our first live account feature.
          </div>

        </div>

      </div>

    </main>
  );
}

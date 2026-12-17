export default function EmergencyPage() {
  return (
    <main className="min-h-screen bg-black text-white p-8">

      <div className="max-w-7xl mx-auto">

        <div className="bg-gradient-to-r from-red-700 to-red-900 rounded-3xl p-6 md:p-10 mb-10">

          <h1 className="text-4xl md:text-6xl font-extrabold mb-5">
            Emergency Information
          </h1>

          <p className="text-xl text-red-50">
            A prototype information screen for the emergency module
            we intend to build. It is not an emergency service.
          </p>

        </div>

        <div
          role="note"
          className="mb-8 rounded-3xl border border-red-400/40 bg-red-500/10 p-6"
        >
          <p className="text-lg font-semibold text-red-100">
            No SOS request is sent from this page, and no emergency
            responders are contacted.
          </p>
          <p className="mt-2 text-gray-300">
            If you need urgent help now, use an official local emergency
            contact or your phone&apos;s emergency calling function.
            Verify the correct number for your location independently.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-8">

            <h2 className="text-3xl font-bold mb-6">
              SOS Prototype
            </h2>

            <div
              aria-disabled="true"
              className="w-full min-h-48 rounded-3xl border border-red-500/40 bg-zinc-800 p-8 flex flex-col items-center justify-center text-center"
            >
              <span className="text-4xl font-extrabold text-red-300">
                SOS
              </span>
              <span className="mt-3 text-gray-300">
                Not active in this prototype
              </span>
            </div>

          </div>

          <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-8">

            <h2 className="text-3xl font-bold mb-3">
              Service categories
            </h2>

            <p className="mb-6 text-gray-400">
              Future information may include the categories below.
              This is not a verified directory or referral service.
            </p>

            <div className="space-y-4">

              <div className="bg-zinc-800 p-4 rounded-2xl">
                🚑 Emergency medical services
              </div>

              <div className="bg-zinc-800 p-4 rounded-2xl">
                🚓 Police services
              </div>

              <div className="bg-zinc-800 p-4 rounded-2xl">
                🚒 Fire and rescue services
              </div>

            </div>

          </div>

          <div className="bg-zinc-900 rounded-3xl border border-zinc-800 overflow-hidden">

            <div className="h-full min-h-[400px] bg-zinc-800 flex items-center justify-center p-8 text-center text-2xl text-gray-300">
              🗺️ Emergency map and location sharing are not available
              in this prototype.
            </div>

          </div>

        </div>

      </div>

    </main>
  );
}

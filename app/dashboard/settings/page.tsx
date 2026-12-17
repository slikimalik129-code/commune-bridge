export default function SettingsPage() {
  return (
    <main className="min-h-screen text-white p-6 md:p-10">

      <div className="max-w-5xl mx-auto">

        <div className="bg-gradient-to-r from-cyan-600 to-blue-700 rounded-[40px] p-6 md:p-10 mb-10">

          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            Settings Preview
          </h1>

          <p className="text-xl text-gray-100">
            Account preferences are being planned. Settings on this
            screen are not active yet and changes are not saved.
          </p>

        </div>

        <div className="space-y-6">

          {[
            ["Theme options", "Planned appearance settings for comfortable reading."],
            ["Accessibility preferences", "Planned communication and accessibility options."],
            ["Language and navigation", "Planned language and navigation support, not yet connected."],
          ].map(([title, description]) => (
            <div
              key={title}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4"
            >
              <div>
                <h2 className="text-2xl font-bold mb-2">{title}</h2>
                <p className="text-gray-400">{description}</p>
              </div>
              <span className="self-start rounded-full border border-white/20 px-4 py-2 text-sm text-gray-300">
                Not available yet
              </span>
            </div>
          ))}

        </div>

      </div>

    </main>
  );
}

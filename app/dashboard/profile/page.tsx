export default function ProfilePage() {
  return (
    <main className="min-h-screen p-8 text-white">
      <div className="max-w-4xl">
        <h1 className="text-5xl font-black mb-3">Profile</h1>
        <p className="text-gray-400 text-lg mb-8">
          A preview of the profile area planned for Commune Bridge.
        </p>

        <div className="bg-white/10 backdrop-blur-xl border border-cyan-400/20 rounded-3xl p-8">
          <h2 className="text-2xl font-bold mb-4">
            Profile features are coming later
          </h2>
          <p className="text-gray-300 leading-relaxed">
            Public profiles are not active yet. Your secure Study Planner
            account currently stores only your sign-in email and the private
            study tasks you create.
          </p>
          <a
            href="/dashboard/study-planner"
            className="mt-6 inline-block rounded-2xl bg-cyan-500 px-6 py-3 font-bold text-black hover:bg-cyan-400"
          >
            Open Study Planner
          </a>
        </div>
      </div>
    </main>
  );
}

const features = [
  {
    title: "Practice tests",
    description: "Test your knowledge with test-like question bank.",
  },
  {
    title: "Flashcards",
    description: "Master important terms and concepts.",
  },
  {
    title: "Study guides",
    description: "Review the material that matters for your event.",
  },
  {
    title: "Track Progress",
    description: "Find your weak spots and see your improvement.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f9fc] text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <h1 className="text-2xl font-bold tracking-tight">
            Hosa<span className="text-indigo-600">Huzz</span>
          </h1>

          <a
            href="#features"
            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
            >

              Get started
            </a>
        </nav>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <p className="mb-4 font-medium text-indigo-600">
          Made for HOSA competitors
        </p>

        <h2 className="max-w-3xl text-5xl font-bold tracking-tight md:text-7xl">
          Your next medal
          <br />
          starts here.
        </h2>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
          Practice, review, and build confidence for your next Hosa Leadership Conference. Everything you need to study all in one place.
        </p>

        <a
          href="#features"
          className="mt-6 inline-block rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white hover:bg-indigo-700"
          >
            Explore HosaHuzz
          </a>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="mb-8 text-3xl font-bold">
          Everything you need to succeed
        </h2>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>
              </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500">
        HosaHuzz is an independent study platform.
      </footer>
    </main>
  );
}
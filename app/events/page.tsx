import Link from "next/link";

const events = [
    {
        id: "medical-law",
        name: "Medical Law and Ethics",
        description: "Healthcare law, patient rights, and ethical decision making.",
        available: true,
    },
    {
        id: "medical-terminology",
        name: "Medical Terminology",
        description: "Medical vocabulary, abbreviations, and word roots.",
        available: false,
    },
    {
        id: "health-informatics",
        name: "Health Informatics",
        description: "Health information systems, technology, and data management.",
        available: false,
    },
];

export default function Events() {
    return (
        <main className="min-h-screen bg-[#F7F5F0] text-[#172B49]">
            <header className="bg-[#172B49] text-white">
                <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
                    <Link href="/" className="text-2xl font-bold tracking-tight">
                        Hosa<span className="text-[#FF5252]">Huzz</span>
                    </Link>

                    <Link href="/" className="text-sm text-white hover:text-[#FF5252]">
                        Back to Home
                    </Link>
                </nav>
            </header>

            <section className="mx-auto max-w-6xl px-6 py-16">
                <h1 className="text-4xl font-bold tracking-tight text-[#800020]">
                    Choose your event
                </h1>

                <p className="mt-3 text-slate-600">
                    Select your competition to access study materials and practice tests.
                </p>

                <div className="mt-10 grid gap-6 md:grid-cols-3">
                    {events.map((event) => (
                        <article
                            key={event.id}
                            className="flex flex-col rounded-xl border border-[#DDD8D0] bg-white p-6"
                        >
                            <span className="text-sm font-medium text-[#800020]">
                                {event.available ? "In development" : "Coming soon"}
                            </span>

                            <h2 className="mt-4 text-xl font-bold text-[#800020]">
                                {event.name}
                            </h2>

                            <p className="mb-6 mt-3 text-sm leading-relaxed text-slate-600">
                                {event.description}
                            </p>

                            <button
                                disabled
                                className="mt-auto rounded-lg bg-[#F0EAE4] px-4 py-3 text-sm font-medium text-slate-500"
                            >
                                {event.available ? "Opening soon" : "Coming soon"}
                            </button>
                        </article>
                    ))}
                </div>
            </section>
        </main>
    );
}
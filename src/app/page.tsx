export default function Home() {
  const tenets = [
    'No hopium. No cheap salvation.',
    'Attention is rented. Conviction is earned.',
    'Anything worth surviving for demands repetition.',
  ];

  const road = [
    {
      phase: 'I',
      title: 'The Wound',
      text: 'A brutal beginning. No illusions, no fake euphoria, only the first cut that separates noise from resolve.',
    },
    {
      phase: 'II',
      title: 'The Carry',
      text: 'You keep moving when nobody claps. The discipline becomes the story.',
    },
    {
      phase: 'III',
      title: 'The Return',
      text: 'What survives pressure earns memory. What earns memory earns myth.',
    },
  ];

  return (
    <main className="min-h-screen bg-[#f4eee2] text-[#17120d]">
      <section className="relative overflow-hidden border-b border-black/10 bg-[radial-gradient(circle_at_top,#d9c3a0_0%,transparent_35%),linear-gradient(180deg,#f6efe5_0%,#efe3d0_100%)]">
        <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] [background-size:32px_32px]" />
        <div className="mx-auto max-w-6xl px-6 py-10 sm:px-10 lg:px-12 lg:py-16">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.35em] text-black/55">
            <span>You Must Suffer</span>
            <span>Endurance over optimism</span>
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="mb-4 text-sm uppercase tracking-[0.35em] text-black/55">Vagabond-inspired manga mood</p>
              <h1 className="max-w-4xl text-5xl font-semibold leading-[0.92] tracking-tight sm:text-7xl lg:text-8xl">
                You Must
                <br />
                Suffer
              </h1>
              <p className="mt-8 max-w-2xl text-base leading-8 text-black/70 sm:text-lg">
                Most meme coins are built on optimism theater. But that is not reality. Reality is repetition, resistance,
                carrying dead weight when nobody is watching, and pushing the card until it means something.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#manifesto"
                  className="inline-flex items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-black/85"
                >
                  Read the manifesto
                </a>
                <a
                  href="#newsletter"
                  className="inline-flex items-center justify-center rounded-full border border-black/15 bg-white/70 px-6 py-3 text-sm font-medium text-black transition hover:bg-white"
                >
                  Enter the dojo
                </a>
              </div>
            </div>

            <div className="rounded-[2rem] border border-black/10 bg-[#1a1511] p-6 text-[#f0e7da] shadow-2xl shadow-black/10">
              <p className="text-xs uppercase tracking-[0.35em] text-[#c8b28d]">Symbolism</p>
              <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-[linear-gradient(180deg,#2b221b_0%,#130f0c_100%)] p-6">
                <p className="text-6xl font-semibold leading-none">痛</p>
                <p className="mt-6 text-lg leading-8 text-[#dfd3c3]">
                  Not a promise. Not salvation. A mark for people who understand that long-term conviction is always paid for in discomfort.
                </p>
              </div>
              <div className="mt-6 grid gap-3">
                {tenets.map((item) => (
                  <div key={item} className="rounded-2xl border border-white/8 bg-white/5 px-4 py-3 text-sm text-[#eadfce]">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="manifesto" className="mx-auto max-w-6xl px-6 py-12 sm:px-10 lg:px-12 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] border border-black/10 bg-white/60 p-6 shadow-sm backdrop-blur">
            <p className="text-sm uppercase tracking-[0.35em] text-black/50">Manifesto</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">No fake light. No cheap destiny.</h2>
          </div>
          <div className="rounded-[2rem] border border-black/10 bg-white/70 p-6 text-base leading-8 text-black/75 shadow-sm">
            <p>
              The culture around attention has made everything sound easy: launch, post, laugh, moon. But nothing that lasts is built like that.
              Real staying power comes from patience, repetition, memory, pain tolerance, and the willingness to keep showing up after the room goes cold.
            </p>
            <p className="mt-5">
              <strong>You Must Suffer</strong> is an anti-hopium symbol. A fictional banner for those who know that long-term work is ugly before it is beautiful.
              The path is not optimism. The path is endurance.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-4 sm:px-10 lg:px-12 lg:py-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {road.map((item) => (
            <article key={item.phase} className="rounded-[2rem] border border-black/10 bg-[#fbf7f1] p-6 shadow-sm">
              <p className="text-sm uppercase tracking-[0.35em] text-black/45">Phase {item.phase}</p>
              <h3 className="mt-3 text-2xl font-semibold">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-black/70">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="newsletter" className="mx-auto max-w-6xl px-6 py-12 sm:px-10 lg:px-12 lg:py-16">
        <div className="rounded-[2rem] border border-black/10 bg-black px-6 py-8 text-white shadow-2xl shadow-black/10 sm:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-[#c8b28d]">Join the newsletter</p>
              <h3 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">For those who stay when the fantasy fades.</h3>
              <p className="mt-4 max-w-2xl text-base leading-8 text-white/70">
                Notes, updates, moodboards, philosophy, and future drops from the world of <strong>You Must Suffer</strong>.
              </p>
            </div>
            <form className="rounded-[1.5rem] bg-white p-4 sm:p-5" action="#" method="post">
              <label htmlFor="email" className="mb-3 block text-sm font-medium text-stone-700">
                Your email
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@email.com"
                  className="h-12 flex-1 rounded-full border border-stone-300 px-4 text-stone-900 outline-none placeholder:text-stone-400"
                />
                <button
                  type="submit"
                  className="h-12 rounded-full bg-[#8c5c36] px-6 text-sm font-medium text-white transition hover:bg-[#754a29]"
                >
                  Join
                </button>
              </div>
              <p className="mt-3 text-xs text-stone-500">Prototype visual form only. Not connected yet.</p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

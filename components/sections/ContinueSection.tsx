export default function ContinueSection() {
  return (
    <section className="flex min-h-screen w-full flex-col items-center justify-center gap-8 bg-[#0B0B0B] px-6 py-24 text-center text-[#F5F5F2]">
      <p className="text-xs uppercase tracking-[0.35em] opacity-50 md:text-sm">
        06 — Continue
      </p>

      <h2 className="max-w-3xl text-4xl font-light leading-tight tracking-tight md:text-6xl">
        The journey continues.
      </h2>

      <p className="max-w-xl text-base font-light leading-relaxed opacity-70 md:text-lg">
        Explore the watch in full, read the journal, or begin a conversation.
      </p>

      <div className="mt-6 grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="flex items-center justify-center border border-[#F5F5F2]/15 px-6 py-10 text-sm uppercase tracking-[0.25em] opacity-80 transition-colors hover:border-[#F5F5F2]/40">
          The Watch
        </div>
        <div className="flex items-center justify-center border border-[#F5F5F2]/15 px-6 py-10 text-sm uppercase tracking-[0.25em] opacity-80 transition-colors hover:border-[#F5F5F2]/40">
          Journal
        </div>
        <div className="flex items-center justify-center border border-[#F5F5F2]/15 px-6 py-10 text-sm uppercase tracking-[0.25em] opacity-80 transition-colors hover:border-[#F5F5F2]/40">
          Contact
        </div>
      </div>
    </section>
  );
}

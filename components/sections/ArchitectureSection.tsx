export default function ArchitectureSection() {
  return (
    <section className="flex min-h-screen w-full flex-col items-center justify-center gap-8 bg-[#0B0B0B] px-6 py-24 text-center text-[#F5F5F2]">
      <p className="text-xs uppercase tracking-[0.35em] opacity-50 md:text-sm">
        04 — Architecture
      </p>

      <h2 className="max-w-3xl text-4xl font-light leading-tight tracking-tight md:text-6xl">
        Discipline made visible.
      </h2>

      <p className="max-w-xl text-base font-light leading-relaxed opacity-70 md:text-lg">
        Proportion, ratio, and geometry — the quiet mathematics beneath every
        considered object.
      </p>

      <div className="relative mt-6 h-64 w-64">
        <div className="absolute inset-0 border border-[#F5F5F2]/20" />
        <div className="absolute inset-6 rotate-45 border border-[#F5F5F2]/25" />
        <div className="absolute inset-12 border border-[#F5F5F2]/30" />
        <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[#F5F5F2]/15" />
        <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-[#F5F5F2]/15" />
      </div>
    </section>
  );
}

export default function MovementSection() {
  return (
    <section className="flex min-h-screen w-full flex-col items-center justify-center gap-8 bg-[#050505] px-6 py-24 text-center text-[#F5F5F2]">
      <p className="text-xs uppercase tracking-[0.35em] opacity-50 md:text-sm">
        03 — Movement
      </p>

      <h2 className="max-w-3xl text-4xl font-light leading-tight tracking-tight md:text-6xl">
        A quiet mechanical pulse.
      </h2>

      <p className="max-w-xl text-base font-light leading-relaxed opacity-70 md:text-lg">
        Something is alive at the centre — disciplined, deliberate, barely
        perceptible.
      </p>

      <div className="relative mt-6 h-64 w-64">
        <div className="absolute inset-0 rounded-full border border-[#F5F5F2]/15" />
        <div className="absolute inset-8 rounded-full border border-[#F5F5F2]/20" />
        <div className="absolute inset-16 rounded-full border border-[#F5F5F2]/25" />

        <div className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 animate-[heart-pulse_2.6s_ease-in-out_infinite] rounded-full bg-[#F5F5F2]" />

        <div className="absolute inset-0 animate-[orbit-spin_22s_linear_infinite]">
          <div className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#F5F5F2] shadow-[0_0_6px_1px_rgba(245,245,242,0.5)]" />
        </div>
      </div>
    </section>
  );
}

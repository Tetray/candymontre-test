export default function MaterialsSection() {
  return (
    <section className="flex min-h-screen w-full flex-col items-center justify-center gap-8 bg-[#0B0B0B] px-6 py-24 text-center text-[#F5F5F2]">
      <p className="text-xs uppercase tracking-[0.35em] opacity-50 md:text-sm">
        01 — Materials
      </p>

      <h2 className="max-w-3xl text-4xl font-light leading-tight tracking-tight md:text-6xl">
        Six studies in restraint.
      </h2>

      <p className="max-w-xl text-base font-light leading-relaxed opacity-70 md:text-lg">
        Ceramic, rubber, gold — each surface considered on its own terms
        before it becomes part of a whole.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-6">
        <span className="h-10 w-10 animate-[float-soft_6s_ease-in-out_infinite] rounded-full border border-[#F5F5F2]/20 [animation-delay:0s]" />
        <span className="h-16 w-16 animate-[float-soft_6s_ease-in-out_infinite] rounded-full border border-[#F5F5F2]/25 [animation-delay:0.3s]" />
        <span className="h-8 w-8 animate-[float-soft_6s_ease-in-out_infinite] rounded-full border border-[#F5F5F2]/15 [animation-delay:0.6s]" />
        <span className="h-14 w-14 animate-[float-soft_6s_ease-in-out_infinite] rounded-full border border-[#F5F5F2]/30 [animation-delay:0.9s]" />
        <span className="h-9 w-9 animate-[float-soft_6s_ease-in-out_infinite] rounded-full border border-[#F5F5F2]/20 [animation-delay:1.2s]" />
        <span className="h-12 w-12 animate-[float-soft_6s_ease-in-out_infinite] rounded-full border border-[#F5F5F2]/25 [animation-delay:1.5s]" />
      </div>
    </section>
  );
}

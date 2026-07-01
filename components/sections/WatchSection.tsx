export default function WatchSection() {
  return (
    <section className="flex min-h-screen w-full flex-col items-center justify-center gap-8 bg-[#050505] px-6 py-24 text-center text-[#F5F5F2]">
      <p className="text-xs uppercase tracking-[0.35em] opacity-50 md:text-sm">
        05 — The Watch
      </p>

      <h2 className="max-w-3xl text-4xl font-light leading-tight tracking-tight md:text-6xl">
        Object 001.
      </h2>

      <p className="max-w-xl text-base font-light leading-relaxed opacity-70 md:text-lg">
        The consequence of everything that came before it — precision, worn
        quietly.
      </p>

      <div className="relative mt-6 h-56 w-56 rounded-full border border-[#F5F5F2]/30">
        <div className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5F5F2]/60" />
        <div className="absolute left-1/2 top-1/2 h-16 w-px origin-bottom -translate-x-1/2 -translate-y-full bg-[#F5F5F2]/40" />
        <div className="absolute left-1/2 top-1/2 h-10 w-px origin-bottom -translate-x-1/2 -translate-y-full rotate-45 bg-[#F5F5F2]/30" />
        <div className="absolute -top-3 left-1/2 h-3 w-6 -translate-x-1/2 border border-[#F5F5F2]/20" />
        <div className="absolute -bottom-3 left-1/2 h-3 w-6 -translate-x-1/2 border border-[#F5F5F2]/20" />
      </div>
    </section>
  );
}

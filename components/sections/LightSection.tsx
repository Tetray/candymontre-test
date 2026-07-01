export default function LightSection() {
  return (
    <section className="flex min-h-screen w-full flex-col items-center justify-center gap-8 bg-[#050505] px-6 py-24 text-center text-[#F5F5F2]">
      <p className="text-xs uppercase tracking-[0.35em] opacity-50 md:text-sm">
        02 — Light
      </p>

      <h2 className="max-w-3xl text-4xl font-light leading-tight tracking-tight md:text-6xl">
        The watch is not introduced. It appears.
      </h2>

      <p className="max-w-xl text-base font-light leading-relaxed opacity-70 md:text-lg">
        Form emerges from the difference between surface and light, not from
        an outline.
      </p>

      <div
        className="mt-6 h-56 w-56 rounded-full opacity-90 blur-[2px] md:h-72 md:w-72"
        style={{
          background:
            "radial-gradient(circle at 40% 35%, #ffffff 0%, #8c7a64 12%, #1a1714 34%, #050505 68%)",
        }}
      />
    </section>
  );
}

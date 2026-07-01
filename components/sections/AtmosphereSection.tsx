export default function AtmosphereSection() {
  return (
    <section className="min-h-screen bg-[#f4f0e8] text-[#171411] flex items-center justify-center px-6">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-sm uppercase tracking-[0.35em] mb-10 opacity-60">
          Atmosphere
        </p>

        <h2 className="text-4xl md:text-6xl font-light tracking-tight mb-10">
          The watch is not introduced.
          <br />
          It appears.
        </h2>

        <p className="text-lg md:text-2xl leading-relaxed font-light max-w-2xl mx-auto opacity-80">
          A quiet object. A precise machine. A small architectural body made to
          live on the hand.
        </p>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-6 gap-4 text-sm uppercase tracking-[0.22em] opacity-60">
          <span>ceramic</span>
          <span>rubber</span>
          <span>gold</span>
          <span>tourbillon</span>
          <span>silence</span>
          <span>tension</span>
        </div>
      </div>
    </section>
  );
}
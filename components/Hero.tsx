export default function Hero() {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center items-center text-center px-4 bg-white text-zinc-900">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-zinc-900">
          Creative Developer & <br />
          Digital Craftsman
        </h1>

        <p className="text-lg md:text-xl text-zinc-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          Building digital experiences that blend aesthetic excellence with technical precision.
          Specializing in modern web technologies and intuitive user interfaces.
        </p>

        <div className="flex gap-4 justify-center">
          <a
            href="#portfolio"
            className="px-8 py-3 rounded-md bg-zinc-900 text-white font-medium hover:bg-zinc-800 transition-colors"
          >
            View Work
          </a>
          <a
            href="#contact"
            className="px-8 py-3 rounded-md border border-zinc-300 text-zinc-900 font-medium hover:bg-zinc-50 transition-colors"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
